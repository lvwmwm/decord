// Module ID: 16037
// Function ID: 16038
// Name: ProfileCustomizationSettingScreenExperimentWrapper
// Dependencies: [19, 21, 16038, 16039, 16083, 2]
// Exports: default

// Module 16037 (ProfileCustomizationSettingScreenExperimentWrapper)
import Fragment from "Fragment" /* 21 */;
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 16038 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenExperimentWrapper.tsx");

export default function ProfileCustomizationSettingScreenExperimentWrapper() {
  const obj = UserProfileMobileEditingRefreshExperiment;
  return jsx(importDefault(obj.useIsUserProfileEditingRefreshEnabled("ProfileCustomizationSettingScreenExperimentWrapper") ? 16039 : 16083), {});
};
