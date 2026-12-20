// Module ID: 16566
// Function ID: 16567
// Name: SettingBlocklistStore
// Dependencies: [5831, 2]

// Module 16566 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
