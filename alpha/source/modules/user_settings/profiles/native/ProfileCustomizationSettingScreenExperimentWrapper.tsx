// Module ID: 16878
// Function ID: 16879
// Name: ProfileCustomizationSettingScreenExperimentWrapper
// Dependencies: [19, 21, 16879, 16880, 17007, 2]
// Exports: default

// Module 16878 (ProfileCustomizationSettingScreenExperimentWrapper)
import Fragment from "Fragment" /* 21 */;
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 16879 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenExperimentWrapper.tsx");

export default function ProfileCustomizationSettingScreenExperimentWrapper() {
  let tmp4Result;
  const obj = UserProfileMobileEditingRefreshExperiment;
  const userProfileEditingRefreshConfig = obj.useUserProfileEditingRefreshConfig("ProfileCustomizationSettingScreenExperimentWrapper");
  if (userProfileEditingRefreshConfig.enabled) {
    const obj2 = { defaultSection: tmp3 };
    tmp4Result = tmp4(tmp5(16880), obj2);
  } else {
    tmp4Result = tmp4(tmp5(17007), {});
  }
  return tmp4Result;
};
