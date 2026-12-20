// Module ID: 17063
// Function ID: 17064
// Name: UserSettingSearchStore
// Dependencies: [5897, 2]

// Module 17063 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
