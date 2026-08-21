export * from './types';
export * from './evaluator';
export * from './validator';
export * from './definitions/art-centre-mental-health-v1';
export * from './definitions/art-centre-mental-health-v1-1';
export * from './export-manifest';

import { ArtCentreSurveyV1 } from './definitions/art-centre-mental-health-v1';
import { ArtCentreSurveyV1_1 } from './definitions/art-centre-mental-health-v1-1';
import type { FormDefinition } from './types';

export const PUBLISHED_FORM_VERSIONS: Record<string, FormDefinition> = {
  '1.0.0': ArtCentreSurveyV1,
  '1.1.0': ArtCentreSurveyV1_1,
};

export const LATEST_FORM_VERSION: FormDefinition = ArtCentreSurveyV1_1;

export function getFormDefinition(
  _formId = 'art-centre-mental-health',
  version = '1.1.0',
): FormDefinition {
  if (PUBLISHED_FORM_VERSIONS[version]) {
    return PUBLISHED_FORM_VERSIONS[version];
  }
  // Default fallback
  return ArtCentreSurveyV1_1;
}
