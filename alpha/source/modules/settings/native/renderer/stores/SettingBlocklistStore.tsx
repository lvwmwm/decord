// Module ID: 16872
// Function ID: 16873
// Name: SettingBlocklistStore
// Dependencies: [5897, 2]

// Module 16872 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
