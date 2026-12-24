// Module ID: 10645
// Function ID: 10646
// Name: ProfileCustomizationNavigationStore
// Dependencies: [5995, 8981, 1081, 2]

// Module 10645 (ProfileCustomizationNavigationStore)
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import ZustandStore from "ZustandStore" /* 5995 */;
import Constants from "Constants" /* 8981 */;
import size from "module_2" /* 2 */;

const createZustandStore = ZustandStore.createZustandStore;
const UserProfileSections = Constants.UserProfileSections;
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
const zustandStore = createZustandStore(() => ({ subsection: constants.USER_PROFILE, scrollPosition: null, pendingCustomizeBadgesSheet: false, editingTab: UserProfileSections.MAIN }));
const result = size.fileFinishedImporting("modules/profile_customization/ProfileCustomizationNavigationStore.tsx");

export default zustandStore;
