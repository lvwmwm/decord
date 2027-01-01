// Module ID: 17160
// Function ID: 17161
// Name: SettingBlocklistStore
// Dependencies: [5996, 2]

// Module 17160 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5996 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
