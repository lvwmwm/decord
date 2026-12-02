// Module ID: 16091
// Function ID: 16092
// Name: SettingBlocklistStore
// Dependencies: [5290, 2]

// Module 16091 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5290 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
