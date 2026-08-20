import { describe, it, expect } from 'bun:test';
import { LookupService } from '../lookups/lookup-service';

describe('All-India Cascading Lookups & Other Option Suite', () => {
  it('1. Returns all 36 Indian States and Union Territories + Other State option', async () => {
    const states = await LookupService.getStates();
    expect(states.length).toBeGreaterThanOrEqual(36);

    const stateIds = states.map((s) => s.id);
    expect(stateIds).toContain('state_mh'); // Maharashtra
    expect(stateIds).toContain('state_dl'); // Delhi
    expect(stateIds).toContain('state_ka'); // Karnataka
    expect(stateIds).toContain('state_up'); // Uttar Pradesh
    expect(stateIds).toContain('state_tn'); // Tamil Nadu
    expect(stateIds).toContain('state_wb'); // West Bengal
    expect(stateIds).toContain('state_ap'); // Andhra Pradesh
    expect(stateIds).toContain('state_gj'); // Gujarat
    expect(stateIds).toContain('state_other'); // Other State / UT
  });

  it('2. Cascading: Returns all districts for selected state + Other District option', async () => {
    // Maharashtra
    const mhDistricts = await LookupService.getDistricts('state_mh');
    expect(mhDistricts.length).toBeGreaterThanOrEqual(30);
    expect(mhDistricts.some((d) => d.name.includes('Mumbai'))).toBe(true);
    expect(mhDistricts.some((d) => d.name.includes('Pune'))).toBe(true);
    expect(mhDistricts.some((d) => d.id.includes('other'))).toBe(true);

    // Delhi
    const dlDistricts = await LookupService.getDistricts('state_dl');
    expect(dlDistricts.length).toBeGreaterThanOrEqual(5);
    expect(dlDistricts.some((d) => d.name.includes('South Delhi') || d.name.includes('South') || d.name.includes('Central'))).toBe(true);
    expect(dlDistricts.some((d) => d.id.includes('other'))).toBe(true);

    // Uttar Pradesh
    const upDistricts = await LookupService.getDistricts('state_up');
    expect(upDistricts.length).toBeGreaterThanOrEqual(30);
    expect(upDistricts.some((d) => d.name.includes('Lucknow'))).toBe(true);
    expect(upDistricts.some((d) => d.id.includes('other'))).toBe(true);
  });

  it('3. Cascading: Returns ART centres for selected district + Other ART Centre option', async () => {
    // Mumbai City
    const mumbaiCentres = await LookupService.getArtCentres('dist_state_mh_mumbai');
    expect(mumbaiCentres.length).toBeGreaterThanOrEqual(2);
    expect(mumbaiCentres.some((c) => c.name.includes('KEM') || c.name.includes('Sir. J.J.'))).toBe(true);
    expect(mumbaiCentres.some((c) => c.id.includes('other'))).toBe(true);

    // Pune
    const puneCentres = await LookupService.getArtCentres('dist_state_mh_pune');
    expect(puneCentres.length).toBeGreaterThanOrEqual(1);
    expect(puneCentres.some((c) => c.name.includes('Sasoon') || c.name.includes('BJMC') || c.name.includes('Pune'))).toBe(true);
    expect(puneCentres.some((c) => c.id.includes('other'))).toBe(true);

    // Generic district fallback
    const nagpurCentres = await LookupService.getArtCentres('dist_nagpur');
    expect(nagpurCentres.length).toBeGreaterThanOrEqual(1);
    expect(nagpurCentres.some((c) => c.id.includes('other'))).toBe(true);
  });

  it('4. Handles "Other State" and "Other District" selection smoothly', async () => {
    const otherDistricts = await LookupService.getDistricts('state_other');
    expect(otherDistricts.length).toBeGreaterThanOrEqual(1);
    expect(otherDistricts[0].id).toBe('dist_other');

    const otherCentres = await LookupService.getArtCentres('dist_other');
    expect(otherCentres.length).toBeGreaterThanOrEqual(1);
    expect(otherCentres[0].id).toBe('artc_other');
  });
});
