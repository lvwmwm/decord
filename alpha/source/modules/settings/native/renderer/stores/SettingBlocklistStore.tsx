// Module ID: 16875
// Function ID: 16876
// Name: SettingBlocklistStore
// Dependencies: [5897, 2]

// Module 16875 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
