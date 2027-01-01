// Module ID: 17350
// Function ID: 17351
// Name: UserSettingSearchStore
// Dependencies: [5996, 2]

// Module 17350 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5996 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
