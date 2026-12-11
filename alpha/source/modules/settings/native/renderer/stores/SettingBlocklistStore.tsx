// Module ID: 16514
// Function ID: 16515
// Name: SettingBlocklistStore
// Dependencies: [5828, 2]

// Module 16514 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5828 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
