// Module ID: 18455
// Function ID: 18456
// Name: UseDataForQuestsSetting
// Dependencies: [8558, 18456, 17205, 5127, 12191, 1114, 18457, 2]

// Module 18455 (UseDataForQuestsSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5127 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17205 */;
import useAdPersonalizationTogglesDisabled from "useAdPersonalizationTogglesDisabled" /* 18456 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18457 */;
import SettingBuilders_mod from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

function useIsDisabled() {
  const obj = useAdPersonalizationTogglesDisabled;
  let adPersonalizationFirstPartyLocked = obj.useAdPersonalizationFirstPartyLocked();
  const obj2 = useParentalControlSettings;
  if (!adPersonalizationFirstPartyLocked) {
    adPersonalizationFirstPartyLocked = obj2.useIsParentallyControlled();
  }
  return adPersonalizationFirstPartyLocked;
}
function useDataToSupportQuestsSettingValue() {
  const DropsOptedOut = UserSettings.DropsOptedOut;
  return !DropsOptedOut.useSetting();
}
function onDataToSupportQuestsSettingValueChange(arg0) {
  const DropsOptedOut = UserSettings.DropsOptedOut;
  DropsOptedOut.updateSetting(!arg0);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let SettingBuilders = SettingBuilders_mod;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.sJYh5t);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  usePredicate() {
    const obj = AdTopicOptOutClientExperiment;
    return !obj.useIsAdTopicOptOutClientEnabled();
  },
  useValue: useDataToSupportQuestsSettingValue,
  onValueChange: onDataToSupportQuestsSettingValueChange,
  useIsDisabled
};
const toggle = SettingBuilders.createToggle(obj);
SettingBuilders = SettingBuilders_mod;
let obj2 = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.sJYh5t);
  },
  parent: MobileUserSettings.SPONSORED_CONTENT_PREFERENCES,
  usePredicate: AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled,
  useValue: useDataToSupportQuestsSettingValue,
  onValueChange: onDataToSupportQuestsSettingValueChange,
  useIsDisabled
};
const toggle1 = SettingBuilders.createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/UseDataForQuestsSetting.tsx");

export default toggle;
export const UseDataForQuestsSponsoredContentSetting = toggle1;
