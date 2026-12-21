// Module ID: 18478
// Function ID: 18479
// Name: SafetyPrivacyPolicySetting
// Dependencies: [8558, 1071, 6015, 12191, 1114, 2]

// Module 18478 (SafetyPrivacyPolicySetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import LinkingDefault from "Linking" /* 6015 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const MarketingURLs = Constants.MarketingURLs;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.KGFTww);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  onPress: function onPrivacyPolicyPress() {
    const obj = LinkingDefault;
    obj.openURL(MarketingURLs.PRIVACY);
  },
  withArrow: true
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SafetyPrivacyPolicySetting.tsx");

export default pressable;
