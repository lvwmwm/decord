// Module ID: 18637
// Function ID: 18638
// Name: ParentalControlsUseDataForQuestsSetting
// Dependencies: [8518, 8660, 17336, 17340, 1114, 2935, 12313, 2]

// Module 18637 (ParentalControlsUseDataForQuestsSetting)
import intl2 from "intl" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import SettingsConstants from "SettingsConstants" /* 8660 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17336 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17340 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8518 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle: function useDataForQuestsSettingTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef2935.ZhaNu8);
  },
  parent: MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  useValue: function useDataToSupportQuestsSettingValue() {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    const ParentalControlledDropsOptedOut = ParentalControlledUserSettings.ParentalControlledDropsOptedOut;
    const useControlledSetting = ParentalControlledDropsOptedOut.useControlledSetting;
    return !useControlledSetting(selectedTeenId);
  },
  onValueChange: function onDataToSupportQuestsSettingValueChange(arg0) {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    const showToastIfSaveFails = FamilyCenterSaveErrorUtils.showToastIfSaveFails;
    FamilyCenterSaveErrorUtils;
    const ParentalControlledDropsOptedOut = ParentalControlledUserSettings.ParentalControlledDropsOptedOut;
    const updateControlledSetting = ParentalControlledDropsOptedOut.updateControlledSetting;
    showToastIfSaveFails(updateControlledSetting(selectedTeenId, !arg0));
  },
  unsearchable: true
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ParentalControlsUseDataForQuestsSetting.tsx");

export default toggle;
