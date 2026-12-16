// Module ID: 16610
// Function ID: 16611
// Name: UserSettingSearchStore
// Dependencies: [5779, 2]

// Module 16610 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5779 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
