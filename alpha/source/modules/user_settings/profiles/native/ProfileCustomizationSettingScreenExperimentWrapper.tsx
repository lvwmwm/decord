// Module ID: 17010
// Function ID: 17011
// Name: ProfileCustomizationSettingScreenExperimentWrapper
// Dependencies: [19, 21, 17011, 17012, 17141, 2]
// Exports: default

// Module 17010 (ProfileCustomizationSettingScreenExperimentWrapper)
import Fragment from "Fragment" /* 21 */;
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 17011 */;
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
    tmp4Result = tmp4(tmp5(17012), obj2);
  } else {
    tmp4Result = tmp4(tmp5(17141), {});
  }
  return tmp4Result;
};
