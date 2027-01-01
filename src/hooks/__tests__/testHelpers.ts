import type { Mock } from 'vitest';
import { vi } from 'vitest';
import type { SyncResult } from '../../types/sync';
import type { SetListLibrary } from '../../types/setList';
import type { ChordLibrary } from '../../types/chord';

interface MockSetListManagement {
  setLists: SetListLibrary;
  currentSetListId: string | null;
  setCurrentSetList: Mock;
  getCurrentSetList: Mock;
  getSetListById: Mock;
  getSetListsArray: Mock;
  hasSetLists: Mock;
  getSetListsCount: Mock;
  isLoading: boolean;
  error: string | null;
  addSetList: Mock;
  updateSetList: Mock;
  updateSetListOrder: Mock;
  deleteSetList: Mock;
  deleteMultipleSetLists: Mock;
  createNewSetList: Mock;
  loadInitialData: Mock;
  loadFromStorage: Mock;
  clearError: Mock;
  applySyncedSetLists: Mock;
  hasDataChanges: Mock;
  subscribeSyncNotification: Mock;
  notifySync: Mock;
}

/**
 * useSetListManagementフックのモック返り値を作成
 */
export const createMockSetListManagement = (overrides: Partial<MockSetListManagement> = {}): MockSetListManagement => ({
  setLists: {},
  currentSetListId: null,
  setCurrentSetList: vi.fn(),
  getCurrentSetList: vi.fn(),
  getSetListById: vi.fn(),
  getSetListsArray: vi.fn(),
  hasSetLists: vi.fn(),
  getSetListsCount: vi.fn(),
  isLoading: false,
  error: null,
  addSetList: vi.fn(),
  updateSetList: vi.fn(),
  updateSetListOrder: vi.fn(),
  deleteSetList: vi.fn(),
  deleteMultipleSetLists: vi.fn(),
  createNewSetList: vi.fn(),
  loadInitialData: vi.fn(),
  loadFromStorage: vi.fn(),
  clearError: vi.fn(),
  applySyncedSetLists: vi.fn(),
  hasDataChanges: vi.fn(),
  subscribeSyncNotification: vi.fn(),
  notifySync: vi.fn(),
  ...overrides
});

interface MockChartSync {
  syncCharts: Mock;
  isSyncing: boolean;
  lastSyncTime: Date | null;
  syncError: string | null;
  syncConfig: { autoSync: boolean; showConflictWarning: boolean };
  isAuthenticated: boolean;
  authenticate: Mock;
  signOut: Mock;
  updateSyncConfig: Mock;
  clearSyncError: Mock;
  charts: ChordLibrary;
  currentChartId: string | null;
  setLists: SetListLibrary;
  currentSetListId: string | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * useChartSyncフックのモック返り値を作成
 */
export const createMockChartSync = (overrides: Partial<MockChartSync> = {}): MockChartSync => ({
  syncCharts: vi.fn(),
  isSyncing: false,
  lastSyncTime: null,
  syncError: null,
  syncConfig: { autoSync: false, showConflictWarning: true },
  isAuthenticated: false,
  authenticate: vi.fn(),
  signOut: vi.fn(),
  updateSyncConfig: vi.fn(),
  clearSyncError: vi.fn(),
  charts: {},
  currentChartId: null,
  setLists: {},
  currentSetListId: null,
  isLoading: false,
  error: null,
  ...overrides
});

/**
 * SyncResultのモック値を作成
 */
export const createMockSyncResult = (overrides: Partial<SyncResult> = {}): SyncResult => ({
  success: true,
  conflicts: [],
  setListConflicts: [],
  syncedCharts: [],
  syncedSetLists: [],
  errors: [],
  ...overrides
});