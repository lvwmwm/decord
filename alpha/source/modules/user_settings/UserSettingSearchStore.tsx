// Module ID: 16488
// Function ID: 16489
// Name: UserSettingSearchStore
// Dependencies: [5805, 2]

// Module 16488 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5805 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
