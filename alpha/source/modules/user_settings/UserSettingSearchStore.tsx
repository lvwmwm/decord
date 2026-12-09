// Module ID: 16657
// Function ID: 16658
// Name: UserSettingSearchStore
// Dependencies: [5794, 2]

// Module 16657 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5794 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
