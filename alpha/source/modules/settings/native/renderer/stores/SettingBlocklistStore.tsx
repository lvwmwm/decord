// Module ID: 16997
// Function ID: 16998
// Name: SettingBlocklistStore
// Dependencies: [5995, 2]

// Module 16997 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5995 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
