// Module ID: 8046
// Function ID: 8047
// Name: ConjureModelSettingsStore
// Dependencies: [504, 572, 2]

// Module 8046 (ConjureModelSettingsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const map = new Map();
let c1 = null;
const Store = get_initializedDefault.Store;
class ConjureModelSettingsStore extends Store {
  getModelSettings(projectId) {
    let value = map.get(projectId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getLandingCatalog() {
    return c1;
  }
}
const prototype = ConjureModelSettingsStore.prototype;
let obj = {
  CONJURE_MODEL_SETTINGS_SET: function handleModelSettingsSet(tierSettings) {
    const obj = { tierSettings: tierSettings.tierSettings, tiers: tierSettings.tiers, choices: tierSettings.choices };
    const result = map.set(tierSettings.projectId, obj);
  },
  CONJURE_MODEL_CATALOG_SET: function handleModelCatalogSet(catalog) {
    catalog = catalog.catalog;
  },
  LOGOUT: function handleLogout() {
    map.clear();
    c1 = null;
  }
};
const conjureModelSettingsStore = new ConjureModelSettingsStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureModelSettingsStore.tsx");

export default conjureModelSettingsStore;
