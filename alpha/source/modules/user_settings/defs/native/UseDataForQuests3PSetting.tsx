// Module ID: 18458
// Function ID: 18459
// Name: UseDataForQuests3PSetting
// Dependencies: [8558, 5127, 18456, 17205, 12191, 1114, 18457, 2]

// Module 18458 (UseDataForQuests3PSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5127 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17205 */;
import useAdPersonalizationTogglesDisabled from "useAdPersonalizationTogglesDisabled" /* 18456 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18457 */;
import SettingBuilders_mod from "SettingBuilders" /* 12191 */;
import size from "module_2" /* 2 */;

function useDataToSupportQuests3PSettingValue() {
  const Quests3PDataOptedOut = UserSettings.Quests3PDataOptedOut;
  return !Quests3PDataOptedOut.useSetting();
}
function useDataToSupportQuests3PSettingIsDisabled() {
  const obj = useAdPersonalizationTogglesDisabled;
  let adPersonalizationThirdPartyLocked = obj.useAdPersonalizationThirdPartyLocked();
  const DropsOptedOut = UserSettings.DropsOptedOut;
  const setting = DropsOptedOut.useSetting();
  const obj2 = useParentalControlSettings;
  const isParentallyControlled = obj2.useIsParentallyControlled();
  if (!adPersonalizationThirdPartyLocked) {
    adPersonalizationThirdPartyLocked = setting;
  }
  if (!adPersonalizationThirdPartyLocked) {
    adPersonalizationThirdPartyLocked = isParentallyControlled;
  }
  return adPersonalizationThirdPartyLocked;
}
function onDataToSupportQuests3PSettingValueChange(arg0) {
  const Quests3PDataOptedOut = UserSettings.Quests3PDataOptedOut;
  Quests3PDataOptedOut.updateSetting(!arg0);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let SettingBuilders = SettingBuilders_mod;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.CyLYKZ);
  },
  parent: MobileUserSettings.DATA_AND_PRIVACY,
  usePredicate() {
    const obj = AdTopicOptOutClientExperiment;
    return !obj.useIsAdTopicOptOutClientEnabled();
  },
  useValue: useDataToSupportQuests3PSettingValue,
  onValueChange: onDataToSupportQuests3PSettingValueChange,
  useIsDisabled: useDataToSupportQuests3PSettingIsDisabled
};
const toggle = SettingBuilders.createToggle(obj);
SettingBuilders = SettingBuilders_mod;
let obj2 = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.CyLYKZ);
  },
  parent: MobileUserSettings.SPONSORED_CONTENT_PREFERENCES,
  usePredicate: AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled,
  useValue: useDataToSupportQuests3PSettingValue,
  onValueChange: onDataToSupportQuests3PSettingValueChange,
  useIsDisabled: useDataToSupportQuests3PSettingIsDisabled
};
const toggle1 = SettingBuilders.createToggle(obj2);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/UseDataForQuests3PSetting.tsx");

export default toggle;
export const UseDataForQuests3PSponsoredContentSetting = toggle1;
