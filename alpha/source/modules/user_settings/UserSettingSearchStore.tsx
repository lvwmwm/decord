// Module ID: 16846
// Function ID: 16847
// Name: UserSettingSearchStore
// Dependencies: [5900, 2]

// Module 16846 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5900 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
