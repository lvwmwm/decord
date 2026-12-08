// Module ID: 16445
// Function ID: 16446
// Name: SettingBlocklistStore
// Dependencies: [5780, 2]

// Module 16445 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5780 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
