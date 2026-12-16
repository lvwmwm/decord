// Module ID: 16659
// Function ID: 16660
// Name: ProfileCustomizationSettingScreenExperimentWrapper
// Dependencies: [19, 21, 16660, 16661, 16790, 2]
// Exports: default

// Module 16659 (ProfileCustomizationSettingScreenExperimentWrapper)
import Fragment from "Fragment" /* 21 */;
import UserProfileMobileEditingRefreshExperiment from "UserProfileMobileEditingRefreshExperiment" /* 16660 */;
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
    tmp4Result = tmp4(tmp5(16661), obj2);
  } else {
    tmp4Result = tmp4(tmp5(16790), {});
  }
  return tmp4Result;
};
