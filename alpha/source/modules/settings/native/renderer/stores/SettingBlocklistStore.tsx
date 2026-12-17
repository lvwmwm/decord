// Module ID: 16692
// Function ID: 16693
// Name: SettingBlocklistStore
// Dependencies: [5916, 2]

// Module 16692 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5916 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
