// Module ID: 17000
// Function ID: 17001
// Name: ProfileCustomizationSettingScreenExperimentWrapper
// Dependencies: [19, 21, 17001, 17002, 17129, 2]
// Exports: default

// Module 17000 (ProfileCustomizationSettingScreenExperimentWrapper)
import Fragment from "Fragment" /* 21 */;
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 17001 */;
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
    tmp4Result = tmp4(tmp5(17002), obj2);
  } else {
    tmp4Result = tmp4(tmp5(17129), {});
  }
  return tmp4Result;
};
