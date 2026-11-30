// Module ID: 16033
// Function ID: 16034
// Name: SettingBlocklistStore
// Dependencies: [5233, 2]

// Module 16033 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5233 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
