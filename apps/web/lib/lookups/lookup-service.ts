import { db } from '../db/database';
import { DefaultLookupDataset } from './fixtures';
import type { LookupDatasetResponse, ArtCentreLookupItem } from '@aff/contracts';

export class LookupService {
  private static cachedDataset: LookupDatasetResponse | null = null;

  /**
   * Initialize lookup dataset in IndexedDB if not already present or outdated.
   */
  static async initialize(): Promise<void> {
    try {
      const recordKey = `${DefaultLookupDataset.datasetId}:${DefaultLookupDataset.version}`;
      const existing = await db.lookupDatasets.get(recordKey);

      if (!existing || existing.data.version !== DefaultLookupDataset.version) {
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
        if (latest && latest.data?.version === DefaultLookupDataset.version) {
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
   * Get all States and Union Territories.
   */
  static async getStates(): Promise<Array<{ id: string; name: string }>> {
    const dataset = await this.getDataset();
    return dataset.states;
  }

  /**
   * Get Districts filtered by selected State.
   * Matches by state ID or state name.
   */
  static async getDistricts(stateId?: string): Promise<Array<{ id: string; name: string; stateId: string }>> {
    if (!stateId) return [];
    const dataset = await this.getDataset();
    const query = stateId.trim().toLowerCase();

    // Match state by id or name
    const matchedState = dataset.states.find(
      (s) => s.id.toLowerCase() === query || s.name.toLowerCase() === query,
    );
    const targetStateId = matchedState ? matchedState.id : stateId;

    if (targetStateId === 'state_other') {
      return [
        {
          id: 'dist_other',
          name: 'Other District (Please specify)',
          stateId: 'state_other',
        },
      ];
    }

    let dists = dataset.districts.filter(
      (d) => d.stateId.toLowerCase() === targetStateId.toLowerCase(),
    );

    // Fallback: if no districts matched direct stateId, match case-insensitively
    if (dists.length === 0) {
      dists = dataset.districts.filter(
        (d) =>
          d.stateId.toLowerCase().includes(query) ||
          (matchedState && d.stateId.toLowerCase() === matchedState.id.toLowerCase()),
      );
    }

    // Always ensure an "Other District" option exists
    const hasOther = dists.some((d) => d.id.includes('other'));
    if (!hasOther) {
      const stateName = matchedState ? matchedState.name : 'State';
      dists = [
        ...dists,
        {
          id: `dist_other_${targetStateId}`,
          name: `Other District in ${stateName} (Please specify)`,
          stateId: targetStateId,
        },
      ];
    }

    return dists;
  }

  /**
   * Get ART Centres filtered by selected District.
   * Matches by district ID or district name.
   */
  static async getArtCentres(districtId?: string): Promise<ArtCentreLookupItem[]> {
    if (!districtId) return [];
    const dataset = await this.getDataset();
    const query = districtId.trim().toLowerCase();

    // Match district by id, name, or suffix
    const matchedDistrict = dataset.districts.find(
      (d) =>
        d.id.toLowerCase() === query ||
        d.name.toLowerCase() === query ||
        d.id.toLowerCase().endsWith(`_${query}`) ||
        query.endsWith(`_${d.id.toLowerCase()}`),
    );
    const targetDistrictId = matchedDistrict ? matchedDistrict.id : districtId;

    if (targetDistrictId === 'dist_other' || targetDistrictId.startsWith('dist_other_')) {
      return [
        {
          id: 'artc_other',
          name: 'Other / Not Listed ART Centre (Please specify)',
          stateId: matchedDistrict?.stateId || '',
          stateName: '',
          districtId: targetDistrictId,
          districtName: matchedDistrict?.name || 'Other District',
          facilityType: 'Other',
          active: true,
        },
      ];
    }

    let centres = dataset.artCentres.filter(
      (c) =>
        (c.districtId.toLowerCase() === targetDistrictId.toLowerCase() ||
          (matchedDistrict && c.districtId.toLowerCase() === matchedDistrict.id.toLowerCase()) ||
          c.districtName.toLowerCase().includes(query) ||
          query.includes(c.districtName.toLowerCase())) &&
        c.active !== false,
    );

    // Always ensure an "Other / Not Listed ART Centre" option exists
    const hasOther = centres.some((c) => c.id.includes('other') || c.id.includes('not_listed'));
    if (!hasOther) {
      const distName = matchedDistrict ? matchedDistrict.name : 'District';
      centres = [
        ...centres,
        {
          id: `artc_other_${targetDistrictId}`,
          name: `Other / Not Listed ART Centre in ${distName} (Please specify)`,
          stateId: matchedDistrict?.stateId || '',
          stateName: '',
          districtId: targetDistrictId,
          districtName: distName,
          facilityType: 'Other / Private / NGO',
          active: true,
        },
      ];
    }

    return centres;
  }
}
