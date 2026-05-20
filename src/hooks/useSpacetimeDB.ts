'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Identity } from 'spacetimedb';
import type * as moduleBindings from '../spacetime_module_bindings';

type DbConnection = moduleBindings.DbConnection;
type GlobalSummaryCache = moduleBindings.GlobalSummaryCache;
type UserStatsCache = moduleBindings.UserStatsCache;

export interface SpacetimeDBState {
  connected: boolean;
  identity: Identity | null;
  statusMessage: string;
  connection: DbConnection | null;
  globalSummary: GlobalSummaryCache | null;
  userStatsMap: Map<string, UserStatsCache>;
}

export function useSpacetimeDB(): SpacetimeDBState {
  const [connected, setConnected] = useState(false);
  const [identity, setIdentity] = useState<Identity | null>(null);
  const [statusMessage, setStatusMessage] = useState('Menghubungkan...');
  const [globalSummary, setGlobalSummary] = useState<GlobalSummaryCache | null>(null);
  const [userStatsMap, setUserStatsMap] = useState<Map<string, UserStatsCache>>(new Map());
  
  const connectionRef = useRef<DbConnection | null>(null);

  useEffect(() => {
    if (connectionRef.current) {
      console.log('Koneksi sudah ada, skip setup.');
      return;
    }

    const dbHost = 'wss://maincloud.spacetimedb.com';
    const dbName = process.env.NEXT_PUBLIC_SPACETIME_MODULE_NAME || 'windu-hydration-tracker';

    const onConnect = async (connection: DbConnection, id: Identity, _token: string) => {
      console.log('Terhubung ke SpacetimeDB!');
      connectionRef.current = connection;
      setIdentity(id);
      setConnected(true);
      setStatusMessage(`Terhubung sebagai ${id.toHexString().substring(0, 8)}...`);
      
      // Subscribe to global summary and user stats cache
      subscribeToTables(connection);
      registerTableCallbacks(connection, id);
    };

    const onDisconnect = (_ctx: moduleBindings.ErrorContext, reason?: Error | null) => {
      const reasonStr = reason ? reason.message : 'Tidak ada alasan';
      console.log('Terputus:', reasonStr);
      setStatusMessage(`Terputus: ${reasonStr}`);
      connectionRef.current = null;
      setIdentity(null);
      setConnected(false);
    };

    const subscribeToTables = (connection: DbConnection) => {
      console.log('Berlangganan tabel...');
      
      const queries = [
        'SELECT * FROM global_summary_cache',
        'SELECT * FROM user_stats_cache'
      ];
      
      connection
        .subscriptionBuilder()
        .onApplied(() => {
          console.log('Langganan diterapkan');
        })
        .onError((error: Error) => {
          console.error('Kesalahan langganan:', error);
        })
        .subscribe(queries);
    };

    const registerTableCallbacks = (connection: DbConnection, currentIdentity: Identity) => {
      console.log('Mendaftarkan callback tabel...');

      // Global summary cache callbacks
      connection.db.globalSummaryCache.onInsert((_ctx, summary) => {
        console.log('Ringkasan global baru:', summary);
        setGlobalSummary(summary);
      });

      connection.db.globalSummaryCache.onUpdate((_ctx, _old, newSummary) => {
        console.log('Ringkasan global diperbarui:', newSummary);
        setGlobalSummary(newSummary);
      });

      // User stats cache callbacks
      connection.db.userStatsCache.onInsert((_ctx, stats) => {
        console.log('Statistik pengguna baru:', stats);
        setUserStatsMap(prev => {
          const newMap = new Map(prev);
          newMap.set(stats.user.toHexString(), stats);
          return newMap;
        });
      });

      connection.db.userStatsCache.onUpdate((_ctx, _old, newStats) => {
        console.log('Statistik pengguna diperbarui:', newStats);
        setUserStatsMap(prev => {
          const newMap = new Map(prev);
          newMap.set(newStats.user.toHexString(), newStats);
          return newMap;
        });
      });
    };

    // Import and build connection
    import('../spacetime_module_bindings').then((bindings) => {
      bindings.DbConnection.builder()
        .withUri(dbHost)
        .withModuleName(dbName)
        .onConnect(onConnect)
        .onDisconnect(onDisconnect)
        .build();
    }).catch((err) => {
      console.error('Gagal memuat binding SpacetimeDB:', err);
      setStatusMessage('Gagal memuat database');
    });

  }, []);

  return {
    connected,
    identity,
    statusMessage,
    connection: connectionRef.current,
    globalSummary,
    userStatsMap,
  };
}
