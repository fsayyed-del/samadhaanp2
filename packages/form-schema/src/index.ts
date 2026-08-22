export * from './types';
export * from './evaluator';
export * from './validator';
export * from './definitions/art-centre-mental-health-v1';
export * from './definitions/art-centre-mental-health-v1-1';
export * from './definitions/tb-screening-v12';
export * from './permissions';
export * from './export-manifest';

import { ArtCentreSurveyV1 } from './definitions/art-centre-mental-health-v1';
import { ArtCentreSurveyV1_1 } from './definitions/art-centre-mental-health-v1-1';
import { TBScreeningSurveyV12 } from './definitions/tb-screening-v12';
import type { FormDefinition } from './types';

export const PUBLISHED_FORM_VERSIONS: Record<string, any> = {
  '1.0.0': ArtCentreSurveyV1,
  '1.1.0': ArtCentreSurveyV1_1,
  '12': TBScreeningSurveyV12,
  '12.0.0': TBScreeningSurveyV12,
};

export const LATEST_TB_FORM_VERSION = TBScreeningSurveyV12;
export const LATEST_FORM_VERSION: FormDefinition = ArtCentreSurveyV1_1;

export function getFormDefinition(
  formId = 'tb_screening_phase2',
  version = '12',
): any {
  if (formId === 'tb_screening_phase2' || formId === 'tb-screening') {
    return TBScreeningSurveyV12;
  }
  if (PUBLISHED_FORM_VERSIONS[version]) {
    return PUBLISHED_FORM_VERSIONS[version];
  }
  return ArtCentreSurveyV1_1;
}
