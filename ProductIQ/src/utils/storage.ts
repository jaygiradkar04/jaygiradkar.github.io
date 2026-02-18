/**
 * Local storage persistence layer for Product IQ Assessment
 * Handles saving/loading assessment data with versioning and error handling
 */

import { StorageSchema, AssessmentPhase, Response, AssessmentResults, UserInfo } from '../types';

const STORAGE_KEY = 'product-iq-assessment';
const CURRENT_VERSION = '1.0.0';

/**
 * Error types for storage operations
 */
export class StorageError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'StorageError';
  }
}

export class StorageQuotaError extends StorageError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = 'StorageQuotaError';
  }
}

export class StorageUnavailableError extends StorageError {
  constructor(message: string, cause?: unknown) {
    super(message, cause);
    this.name = 'StorageUnavailableError';
  }
}

/**
 * Check if localStorage is available and functional
 * @returns true if localStorage is available, false otherwise
 */
export function isStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

/**
 * Save assessment data to localStorage
 * @param data - Assessment data to save
 * @throws StorageQuotaError if storage quota is exceeded
 * @throws StorageUnavailableError if localStorage is not available
 * @throws StorageError for other storage errors
 */
export function saveAssessmentData(data: {
  currentPhase: AssessmentPhase;
  currentQuestionIndex: number;
  responses: Response[];
  results?: AssessmentResults;
  userInfo?: UserInfo;
}): void {
  if (!isStorageAvailable()) {
    throw new StorageUnavailableError('localStorage is not available in this browser');
  }

  const schema: StorageSchema = {
    version: CURRENT_VERSION,
    data: {
      ...data,
      lastUpdated: Date.now(),
    },
  };

  try {
    const serialized = JSON.stringify(schema);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    // Check if it's a quota exceeded error
    if (
      error instanceof DOMException &&
      (error.name === 'QuotaExceededError' ||
        error.name === 'NS_ERROR_DOM_QUOTA_REACHED')
    ) {
      throw new StorageQuotaError('Storage quota exceeded', error);
    }
    throw new StorageError('Failed to save assessment data', error);
  }
}

/**
 * Load assessment data from localStorage
 * @returns Loaded assessment data or null if no data exists
 * @throws StorageUnavailableError if localStorage is not available
 * @throws StorageError if data is corrupted or cannot be parsed
 */
export function loadAssessmentData(): StorageSchema['data'] | null {
  if (!isStorageAvailable()) {
    throw new StorageUnavailableError('localStorage is not available in this browser');
  }

  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    
    if (!serialized) {
      return null;
    }

    const schema = JSON.parse(serialized) as StorageSchema;
    
    // Validate schema structure
    if (!schema.version || !schema.data) {
      throw new StorageError('Invalid storage schema');
    }

    // Handle version migrations if needed
    const migratedData = migrateData(schema);
    
    return migratedData.data;
  } catch (error) {
    if (error instanceof StorageError) {
      throw error;
    }
    throw new StorageError('Failed to load assessment data', error);
  }
}

/**
 * Clear assessment data from localStorage
 * @throws StorageUnavailableError if localStorage is not available
 */
export function clearAssessmentData(): void {
  if (!isStorageAvailable()) {
    throw new StorageUnavailableError('localStorage is not available in this browser');
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    throw new StorageError('Failed to clear assessment data', error);
  }
}

/**
 * Migrate data from older versions to current version
 * @param schema - Storage schema to migrate
 * @returns Migrated storage schema
 */
function migrateData(schema: StorageSchema): StorageSchema {
  // Currently only version 1.0.0 exists, but this function
  // provides a structure for future migrations
  
  if (schema.version === CURRENT_VERSION) {
    return schema;
  }

  // Future version migrations would go here
  // Example:
  // if (schema.version === '0.9.0') {
  //   return migrateFrom_0_9_0_to_1_0_0(schema);
  // }

  // If version is unknown, return as-is and let validation catch issues
  return schema;
}

/**
 * Get storage usage information
 * @returns Object with used and available storage info, or null if unavailable
 */
export async function getStorageInfo(): Promise<{
  used: number;
  available: number;
  percentage: number;
} | null> {
  if (!isStorageAvailable()) {
    return null;
  }

  try {
    // Try to use StorageManager API if available
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      const used = estimate.usage || 0;
      const available = estimate.quota || 0;
      const percentage = available > 0 ? (used / available) * 100 : 0;
      
      return { used, available, percentage };
    }

    // Fallback: estimate based on stored data size
    const serialized = localStorage.getItem(STORAGE_KEY);
    const used = serialized ? new Blob([serialized]).size : 0;
    
    // Most browsers provide 5-10MB for localStorage
    // Use conservative estimate of 5MB
    const available = 5 * 1024 * 1024;
    const percentage = (used / available) * 100;
    
    return { used, available, percentage };
  } catch {
    return null;
  }
}
