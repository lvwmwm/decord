// Module ID: 10554
// Function ID: 10555
// Name: ProfileCustomizationNavigationStore
// Dependencies: [5925, 8891, 1081, 2]

// Module 10554 (ProfileCustomizationNavigationStore)
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import ZustandStore from "ZustandStore" /* 5925 */;
import Constants from "Constants" /* 8891 */;
import size from "module_2" /* 2 */;

const createZustandStore = ZustandStore.createZustandStore;
const UserProfileSections = Constants.UserProfileSections;
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
const zustandStore = createZustandStore(() => ({ subsection: constants.USER_PROFILE, scrollPosition: null, pendingCustomizeBadgesSheet: false, editingTab: UserProfileSections.MAIN }));
const result = size.fileFinishedImporting("modules/profile_customization/ProfileCustomizationNavigationStore.tsx");

export default zustandStore;
