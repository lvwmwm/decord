// Module ID: 16375
// Function ID: 16376
// Name: SettingBlocklistStore
// Dependencies: [5776, 2]

// Module 16375 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5776 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
