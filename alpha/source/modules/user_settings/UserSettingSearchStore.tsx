// Module ID: 16882
// Function ID: 16883
// Name: UserSettingSearchStore
// Dependencies: [5916, 2]

// Module 16882 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5916 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
