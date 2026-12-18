// Module ID: 17004
// Function ID: 17005
// Name: UserSettingSearchStore
// Dependencies: [5925, 2]

// Module 17004 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5925 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
