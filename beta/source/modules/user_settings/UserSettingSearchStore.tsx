// Module ID: 16258
// Function ID: 16259
// Name: UserSettingSearchStore
// Dependencies: [5290, 2]

// Module 16258 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5290 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
