// Module ID: 16609
// Function ID: 16610
// Name: UserSettingSearchStore
// Dependencies: [5777, 2]

// Module 16609 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5777 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
