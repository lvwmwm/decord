// Module ID: 16303
// Function ID: 16304
// Name: SettingBlocklistStore
// Dependencies: [5805, 2]

// Module 16303 (SettingBlocklistStore)
import ZustandStore from "ZustandStore" /* 5805 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { blocklist: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/stores/SettingBlocklistStore.tsx");

export default zustandStore;
