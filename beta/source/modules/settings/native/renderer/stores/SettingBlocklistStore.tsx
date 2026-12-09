// Module ID: 16431
// Function ID: 16432
// Name: SettingBlocklistStore
// Dependencies: [5777, 2]

// Module 16431 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5777 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
