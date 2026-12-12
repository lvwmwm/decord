// Module ID: 16748
// Function ID: 16749
// Name: UserSettingSearchStore
// Dependencies: [5831, 2]

// Module 16748 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
