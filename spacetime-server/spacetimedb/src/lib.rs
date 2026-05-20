// SpacetimeDB imports must be at the top
use spacetimedb::{table, reducer, ReducerContext, Identity, Table, Timestamp, SpacetimeType};

/// Domain types

#[derive(SpacetimeType, Clone, Debug, PartialEq)]
pub enum ActivityLevel {
    Sedentary,
    Light,
    Moderate,
    Active,
    VeryActive,
}

/// Tables

#[table(name = user_profile, public)]
#[derive(Clone)]
pub struct UserProfile {
    #[primary_key]
    identity: Identity,
    city: String,
    age: u32,
    weight_kg: f32,
    activity_level: ActivityLevel,
    daily_water_goal_ml: u32,
    created_at: Timestamp,
}

#[table(name = water_intake_log, public)]
#[derive(Clone)]
pub struct WaterIntakeLog {
    #[primary_key]
    #[auto_inc]
    log_id: u64,
    #[index(btree)]
    user: Identity,
    amount_ml: u32,
    temperature_c: f32,
    timestamp: Timestamp,
    notes: Option<String>,
}

#[table(
    name = achievement,
    public,
    index(name = user_achievement_idx, btree(columns = [user, achievement_id]))
)]
#[derive(Clone)]
pub struct Achievement {
    #[primary_key]
    #[auto_inc]
    id: u64,
    #[index(btree)]
    user: Identity,
    achievement_id: String,
    title: String,
    description: String,
    emoji: String,
    unlocked_at: Timestamp,
}

#[table(name = streak_data, public)]
#[derive(Clone)]
pub struct StreakData {
    #[primary_key]
    user: Identity,
    current_streak_days: u32,
    longest_streak_days: u32,
    // Days since Unix epoch (UTC) for simplicity
    last_drink_day: i64,
    last_goal_completion_day: i64,
}

#[table(
    name = daily_stats,
    public,
    index(name = user_day_idx, btree(columns = [user, day]))
)]
#[derive(Clone)]
pub struct DailyStats {
    #[primary_key]
    #[auto_inc]
    id: u64,
    #[index(btree)]
    user: Identity,
    // Day key as days since Unix epoch (UTC)
    day: i64,
    total_intake_ml: u32,
    goal_achieved: bool,
    drink_logs: u32,
    avg_temperature_c: f32,
    active_day: bool,
}

#[table(name = user_stats_cache, public)]
#[derive(Clone)]
pub struct UserStatsCache {
    #[primary_key]
    #[auto_inc]
    id: u64,
    requested_by: Identity,
    user: Identity,
    generated_at: Timestamp,
    total_water_ml: u64,
    total_days: u32,
    avg_daily_intake_ml: f32,
    goals_achieved_days: u32,
    current_streak_days: u32,
    longest_streak_days: u32,
}

#[table(name = global_summary_cache, public)]
#[derive(Clone)]
pub struct GlobalSummaryCache {
    #[primary_key]
    #[auto_inc]
    id: u64,
    requested_by: Identity,
    generated_at: Timestamp,
    total_users: u32,
    total_water_ml: u64,
    avg_daily_intake_ml: f32,
}

/// Reducers

#[reducer]
pub fn register_user(
    ctx: &ReducerContext,
    city: String,
    age: u32,
    weight_kg: f32,
    activity_level: ActivityLevel,
) -> Result<(), String> {
    let user_id = ctx.sender;

    if ctx.db.user_profile().identity().find(&user_id).is_some() {
        return Err("User profile already exists".into());
    }

    let goal = recommended_goal_ml(weight_kg, &activity_level);

    let profile = UserProfile {
        identity: user_id,
        city,
        age,
        weight_kg,
        activity_level,
        daily_water_goal_ml: goal,
        created_at: ctx.timestamp,
    };

    ctx.db.user_profile().insert(profile);

    // Initialize streak tracking
    let streak = StreakData {
        user: user_id,
        current_streak_days: 0,
        longest_streak_days: 0,
        last_drink_day: -1,
        last_goal_completion_day: -1,
    };
    ctx.db.streak_data().insert(streak);

    Ok(())
}

#[reducer]
pub fn log_water_intake(
    ctx: &ReducerContext,
    amount_ml: u32,
    temperature_c: f32,
    notes: Option<String>,
) -> Result<(), String> {
    let user_id = ctx.sender;

    let profile = match ctx.db.user_profile().identity().find(&user_id) {
        Some(p) => p,
        None => return Err("User profile not found. Register first.".into()),
    };

    let log_row = WaterIntakeLog {
        log_id: 0,
        user: user_id,
        amount_ml,
        temperature_c,
        timestamp: ctx.timestamp,
        notes,
    };
    ctx.db.water_intake_log().insert(log_row);

    let today = day_from_timestamp(ctx.timestamp);

    // Upsert DailyStats for today
    let mut todays_stats = find_daily_stats_for_user_day(ctx, &user_id, today);
    if let Some(mut stats) = todays_stats {
        let prev_logs = stats.drink_logs;
        let prev_total = stats.total_intake_ml;
        let new_logs = prev_logs.saturating_add(1);
        let new_total = prev_total.saturating_add(amount_ml);
        let new_avg = if new_logs > 0 {
            ((stats.avg_temperature_c * prev_logs as f32) + temperature_c) / (new_logs as f32)
        } else {
            temperature_c
        };
        let new_goal_achieved = new_total >= profile.daily_water_goal_ml;
        stats.drink_logs = new_logs;
        stats.total_intake_ml = new_total;
        stats.avg_temperature_c = new_avg;
        stats.goal_achieved = new_goal_achieved;
        stats.active_day = true;

        ctx.db.daily_stats().id().update(stats);
    } else {
        let goal_achieved = amount_ml >= profile.daily_water_goal_ml;
        let new_stats = DailyStats {
            id: 0,
            user: user_id,
            day: today,
            total_intake_ml: amount_ml,
            goal_achieved,
            drink_logs: 1,
            avg_temperature_c: temperature_c,
            active_day: true,
        };
        ctx.db.daily_stats().insert(new_stats);
    }

    // Update streak data based on today's activity
    let todays_stats_after = find_daily_stats_for_user_day(ctx, &user_id, today);
    let goal_achieved_today = todays_stats_after
        .as_ref()
        .map(|s| s.goal_achieved)
        .unwrap_or(false);
    update_streak_internal(ctx, &user_id, today, goal_achieved_today);

    Ok(())
}

#[reducer]
pub fn update_user_profile(
    ctx: &ReducerContext,
    city: String,
    weight_kg: f32,
    activity_level: ActivityLevel,
    daily_water_goal_ml: u32,
) -> Result<(), String> {
    let user_id = ctx.sender;

    if let Some(mut profile) = ctx.db.user_profile().identity().find(&user_id) {
        profile.city = city;
        profile.weight_kg = weight_kg;
        profile.activity_level = activity_level;
        profile.daily_water_goal_ml = daily_water_goal_ml;

        ctx.db.user_profile().identity().update(profile);
        Ok(())
    } else {
        Err("User profile not found".into())
    }
}

#[reducer]
pub fn unlock_achievement(
    ctx: &ReducerContext,
    achievement_id: String,
    title: String,
    description: String,
    emoji: String,
) -> Result<(), String> {
    let user_id = ctx.sender;

    // Ensure not duplicated for the same (user, achievement_id)
    let mut already_unlocked = false;
    for a in ctx.db.achievement().iter() {
        if a.user == user_id && a.achievement_id == achievement_id {
            already_unlocked = true;
            break;
        }
    }
    if already_unlocked {
        return Ok(());
    }

    let row = Achievement {
        id: 0,
        user: user_id,
        achievement_id,
        title,
        description,
        emoji,
        unlocked_at: ctx.timestamp,
    };
    ctx.db.achievement().insert(row);
    Ok(())
}

#[reducer]
pub fn update_streak(ctx: &ReducerContext) -> Result<(), String> {
    let user_id = ctx.sender;
    let today = day_from_timestamp(ctx.timestamp);

    // Determine if today is active and if goal achieved
    let todays_stats = find_daily_stats_for_user_day(ctx, &user_id, today);
    let is_active_today = todays_stats.as_ref().map(|s| s.active_day).unwrap_or(false);
    let goal_achieved_today = todays_stats.as_ref().map(|s| s.goal_achieved).unwrap_or(false);

    if is_active_today {
        update_streak_internal(ctx, &user_id, today, goal_achieved_today);
    }
    Ok(())
}

#[reducer]
pub fn get_user_stats(ctx: &ReducerContext, user: Identity) -> Result<(), String> {
    // Aggregate across DailyStats
    let mut total_water_ml: u64 = 0;
    let mut total_days: u32 = 0;
    let mut goals_achieved_days: u32 = 0;

    for s in ctx.db.daily_stats().iter() {
        if s.user == user {
            total_water_ml = total_water_ml.saturating_add(s.total_intake_ml as u64);
            total_days = total_days.saturating_add(1);
            if s.goal_achieved {
                goals_achieved_days = goals_achieved_days.saturating_add(1);
            }
        }
    }

    let avg_daily_intake_ml = if total_days > 0 {
        (total_water_ml as f32) / (total_days as f32)
    } else {
        0.0
    };

    let (current_streak_days, longest_streak_days) = match ctx.db.streak_data().user().find(&user) {
        Some(st) => (st.current_streak_days, st.longest_streak_days),
        None => (0, 0),
    };

    let cache_row = UserStatsCache {
        id: 0,
        requested_by: ctx.sender,
        user,
        generated_at: ctx.timestamp,
        total_water_ml,
        total_days,
        avg_daily_intake_ml,
        goals_achieved_days,
        current_streak_days,
        longest_streak_days,
    };
    ctx.db.user_stats_cache().insert(cache_row);

    Ok(())
}

#[reducer]
pub fn get_all_users_summary(ctx: &ReducerContext) -> Result<(), String> {
    let total_users = ctx.db.user_profile().count() as u32;

    // Aggregate across all daily_stats rows
    let mut total_water_ml: u64 = 0;
    let mut day_records: u64 = 0;
    for s in ctx.db.daily_stats().iter() {
        total_water_ml = total_water_ml.saturating_add(s.total_intake_ml as u64);
        day_records = day_records.saturating_add(1);
    }

    let avg_daily_intake_ml = if day_records > 0 {
        (total_water_ml as f32) / (day_records as f32)
    } else {
        0.0
    };

    let summary = GlobalSummaryCache {
        id: 0,
        requested_by: ctx.sender,
        generated_at: ctx.timestamp,
        total_users,
        total_water_ml,
        avg_daily_intake_ml,
    };
    ctx.db.global_summary_cache().insert(summary);

    Ok(())
}

#[reducer]
pub fn delete_user_data(ctx: &ReducerContext) -> Result<(), String> {
    let user_id = ctx.sender;

    // Delete water logs
    let mut to_delete_logs: Vec<u64> = Vec::new();
    for l in ctx.db.water_intake_log().iter() {
        if l.user == user_id {
            to_delete_logs.push(l.log_id);
        }
    }
    for id in &to_delete_logs {
        ctx.db.water_intake_log().log_id().delete(id);
    }

    // Delete achievements
    let mut to_delete_ach: Vec<u64> = Vec::new();
    for a in ctx.db.achievement().iter() {
        if a.user == user_id {
            to_delete_ach.push(a.id);
        }
    }
    for id in &to_delete_ach {
        ctx.db.achievement().id().delete(id);
    }

    // Delete daily stats
    let mut to_delete_stats: Vec<u64> = Vec::new();
    for s in ctx.db.daily_stats().iter() {
        if s.user == user_id {
            to_delete_stats.push(s.id);
        }
    }
    for id in &to_delete_stats {
        ctx.db.daily_stats().id().delete(id);
    }

    // Delete streak data
    if ctx.db.streak_data().user().find(&user_id).is_some() {
        ctx.db.streak_data().user().delete(&user_id);
    }

    // Delete cache rows (user stats cache and global cache requested by this user)
    let mut to_delete_user_cache: Vec<u64> = Vec::new();
    for row in ctx.db.user_stats_cache().iter() {
        if row.user == user_id || row.requested_by == user_id {
            to_delete_user_cache.push(row.id);
        }
    }
    for id in &to_delete_user_cache {
        ctx.db.user_stats_cache().id().delete(id);
    }

    let mut to_delete_global_cache: Vec<u64> = Vec::new();
    for row in ctx.db.global_summary_cache().iter() {
        if row.requested_by == user_id {
            to_delete_global_cache.push(row.id);
        }
    }
    for id in &to_delete_global_cache {
        ctx.db.global_summary_cache().id().delete(id);
    }

    // Finally, delete profile
    if ctx.db.user_profile().identity().find(&user_id).is_some() {
        ctx.db.user_profile().identity().delete(&user_id);
    }

    Ok(())
}

/// Helpers (non-reducer)

fn day_from_timestamp(ts: Timestamp) -> i64 {
    // Convert to whole days since Unix epoch (UTC)
    let micros = ts.to_micros_since_unix_epoch();
    let secs = micros / 1_000_000;
    secs / 86_400
}

fn recommended_goal_ml(weight_kg: f32, level: &ActivityLevel) -> u32 {
    let base_per_kg: f32 = 35.0; // 35 ml / kg as a simple base recommendation
    let mult = match level {
        ActivityLevel::Sedentary => 1.00,
        ActivityLevel::Light => 1.10,
        ActivityLevel::Moderate => 1.20,
        ActivityLevel::Active => 1.30,
        ActivityLevel::VeryActive => 1.40,
    };
    let goal = (weight_kg.max(1.0) * base_per_kg * mult).round();
    if goal < 1000.0 {
        1000
    } else {
        goal as u32
    }
}

fn find_daily_stats_for_user_day(
    ctx: &ReducerContext,
    user: &Identity,
    day: i64,
) -> Option<DailyStats> {
    // Since primary key isn't (user, day), scan and match
    for s in ctx.db.daily_stats().iter() {
        if s.user == *user && s.day == day {
            return Some(s);
        }
    }
    None
}

fn update_streak_internal(
    ctx: &ReducerContext,
    user: &Identity,
    today_day: i64,
    goal_achieved_today: bool,
) {
    if let Some(mut streak) = ctx.db.streak_data().user().find(user) {
        let prev_current = streak.current_streak_days;
        let prev_longest = streak.longest_streak_days;

        // Only advance current streak if today has activity and last_drink_day != today
        let new_current = if streak.last_drink_day == today_day {
            prev_current
        } else if streak.last_drink_day == today_day - 1 {
            prev_current.saturating_add(1)
        } else {
            1
        };

        let new_longest = if new_current > prev_longest {
            new_current
        } else {
            prev_longest
        };

        streak.current_streak_days = new_current;
        streak.longest_streak_days = new_longest;
        streak.last_drink_day = today_day;

        if goal_achieved_today {
            streak.last_goal_completion_day = today_day;
        }

        ctx.db.streak_data().user().update(streak);
    } else {
        // Initialize if somehow missing
        let row = StreakData {
            user: *user,
            current_streak_days: 1,
            longest_streak_days: 1,
            last_drink_day: today_day,
            last_goal_completion_day: if goal_achieved_today { today_day } else { -1 },
        };
        ctx.db.streak_data().insert(row);
    }
}