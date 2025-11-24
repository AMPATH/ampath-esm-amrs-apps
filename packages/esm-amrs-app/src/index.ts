import { defineConfigSchema, getSyncLifecycle } from '@openmrs/esm-framework';
import { moduleName } from './constants';
import rootComponent from './root.component';

export const importTranslation = require.context('../translations', false, /.json$/, 'lazy');

export function startupApp() {
  defineConfigSchema(moduleName, {});
}

export const root = getSyncLifecycle(rootComponent, {
  featureName: 'amrs-app',
  moduleName,
});

