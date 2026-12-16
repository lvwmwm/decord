// Module ID: 16433
// Function ID: 16434
// Name: SettingBlocklistStore
// Dependencies: [5779, 2]

// Module 16433 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5779 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
