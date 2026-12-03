// Module ID: 16419
// Function ID: 16420
// Name: UserSettingSearchStore
// Dependencies: [5741, 2]

// Module 16419 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5741 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
