// Module ID: 17198
// Function ID: 17199
// Name: UserSettingSearchStore
// Dependencies: [5995, 2]

// Module 17198 (UserSettingSearchStore)
import ZustandStore from "ZustandStore" /* 5995 */;
import size from "module_2" /* 2 */;

const zustandStore = ZustandStore.createZustandStore(() => ({ query: "", isActive: false, isFocused: false, selected: null }));
const result = size.fileFinishedImporting("modules/user_settings/UserSettingSearchStore.tsx");

export default zustandStore;
