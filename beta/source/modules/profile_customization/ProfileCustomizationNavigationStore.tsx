// Module ID: 9438
// Function ID: 9439
// Name: ProfileCustomizationNavigationStore
// Dependencies: [5233, 6138, 1081, 2]

// Module 9438 (ProfileCustomizationNavigationStore)
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import ZustandStore from "ZustandStore" /* 5233 */;
import Constants from "Constants" /* 6138 */;
import size from "module_2" /* 2 */;

const createZustandStore = ZustandStore.createZustandStore;
const UserProfileSections = Constants.UserProfileSections;
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
const zustandStore = createZustandStore(() => ({ subsection: constants.USER_PROFILE, scrollPosition: null, pendingCustomizeBadgesSheet: false, editingTab: UserProfileSections.MAIN }));
const result = size.fileFinishedImporting("modules/profile_customization/ProfileCustomizationNavigationStore.tsx");

export default zustandStore;
