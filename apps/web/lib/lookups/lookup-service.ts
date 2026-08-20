import { db } from '../db/database';
import { DefaultLookupDataset } from './fixtures';
import type { LookupDatasetResponse, ArtCentreLookupItem } from '@aff/contracts';

export class LookupService {
  private static cachedDataset: LookupDatasetResponse | null = null;

  /**
   * Initialize lookup dataset in IndexedDB if not already present.
   */
  static async initialize(): Promise<void> {
    try {
      const recordKey = `${DefaultLookupDataset.datasetId}:${DefaultLookupDataset.version}`;
      const existing = await db.lookupDatasets.get(recordKey);

      if (!existing) {
        await db.lookupDatasets.put({
          id: recordKey,
          datasetId: DefaultLookupDataset.datasetId,
          version: DefaultLookupDataset.version,
          publishedAt: DefaultLookupDataset.publishedAt,
          data: DefaultLookupDataset,
          downloadedAt: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.warn('[LookupService] IndexedDB init warning, using memory fallback:', err);
    }
  }

  /**
   * Get active lookup dataset.
   */
  static async getDataset(datasetId = 'art-centres-national', version?: string): Promise<LookupDatasetResponse> {
    if (this.cachedDataset && (!version || this.cachedDataset.version === version)) {
      return this.cachedDataset;
    }

    try {
      if (version) {
        const record = await db.lookupDatasets.get(`${datasetId}:${version}`);
        if (record) {
          this.cachedDataset = record.data;
          return record.data;
        }
      } else {
        const latest = await db.lookupDatasets
          .where('datasetId')
          .equals(datasetId)
          .first();
        if (latest) {
          this.cachedDataset = latest.data;
          return latest.data;
        }
      }
    } catch (err) {
      console.warn('[LookupService] Error reading from DB, using default fixture:', err);
    }

    this.cachedDataset = DefaultLookupDataset;
    return DefaultLookupDataset;
  }

  /**
   * Get all States.
   */
  static async getStates(): Promise<Array<{ id: string; name: string }>> {
    const dataset = await this.getDataset();
    return dataset.states;
  }

  /**
   * Get Districts filtered by selected State.
   */
  static async getDistricts(stateId?: string): Promise<Array<{ id: string; name: string; stateId: string }>> {
    if (!stateId) return [];
    const dataset = await this.getDataset();
    return dataset.districts.filter((d) => d.stateId === stateId);
  }

  /**
   * Get ART Centres filtered by selected District.
   */
  static async getArtCentres(districtId?: string): Promise<ArtCentreLookupItem[]> {
    if (!districtId) return [];
    const dataset = await this.getDataset();
    return dataset.artCentres.filter((c) => c.districtId === districtId && c.active !== false);
  }
}
