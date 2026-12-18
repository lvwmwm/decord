// Module ID: 16815
// Function ID: 16816
// Name: SettingBlocklistStore
// Dependencies: [5925, 2]

// Module 16815 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5925 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
