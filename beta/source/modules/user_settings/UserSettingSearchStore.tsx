// Module ID: 17183
// Function ID: 17184
// Name: UserSettingSearchStore
// Dependencies: [5993, 2]

// Module 17183 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5993 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
