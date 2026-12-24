// Module ID: 16995
// Function ID: 16996
// Name: SettingBlocklistStore
// Dependencies: [5993, 2]

// Module 16995 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5993 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
