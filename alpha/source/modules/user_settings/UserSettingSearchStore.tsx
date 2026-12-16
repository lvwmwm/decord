// Module ID: 16843
// Function ID: 16844
// Name: UserSettingSearchStore
// Dependencies: [5900, 2]

// Module 16843 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5900 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
