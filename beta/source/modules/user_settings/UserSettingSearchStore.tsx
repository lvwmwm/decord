// Module ID: 16753
// Function ID: 16754
// Name: UserSettingSearchStore
// Dependencies: [5831, 2]

// Module 16753 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
