// Module ID: 18649
// Function ID: 18650
// Name: ParentalControlsMessageRequests
// Dependencies: [8519, 8661, 8585, 17392, 18635, 8210, 6063, 17396, 17391, 12393, 1114, 2935, 2]

// Module 18649 (ParentalControlsMessageRequests)
import intl2 from "intl" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8210 */;
import useSelectedTeen from "useSelectedTeen" /* 8585 */;
import SettingsConstants from "SettingsConstants" /* 8661 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17391 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17392 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17396 */;
import DefaultDMSettingsExperiment from "DefaultDMSettingsExperiment" /* 18635 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8519 */;
import SettingBuilders from "SettingBuilders" /* 12393 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["3o2ojh"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef2935["7aYkh1"]);
  },
  parent: MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  useValue() {
    const obj = useParentalControlSettings;
    const defaultGuildsRestricted = obj.useDefaultGuildsRestricted();
    const obj2 = useSelectedTeen;
    const selectedTeenId = obj2.useSelectedTeenId();
    const ParentalControlledDefaultMessageRequestRestricted = ParentalControlledUserSettings.ParentalControlledDefaultMessageRequestRestricted;
    const useControlledSetting = ParentalControlledDefaultMessageRequestRestricted.useControlledSetting;
    const tmp3 = !defaultGuildsRestricted && !useControlledSetting(selectedTeenId);
    return tmp3;
  },
  useIsDisabled() {
    const obj = useParentalControlSettings;
    return obj.useDefaultGuildsRestricted();
  },
  onValueChange: function onAllowMessageRequestsFromServerMembersValueChange(arg0) {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    if (null != selectedTeenId) {
      const tmp11 = arg0;
      if (!tmp11) {
        const obj = DefaultDMSettingsExperiment;
        const tmp2 = require;
        if (obj.shouldAgeVerifyForDMDefaultOff()) {
          const obj2 = { entryPoint: tmp2(6063).AgeVerificationModalEntryPoint.MESSAGE_REQUESTS_SETTINGS };
          const showAgeVerificationGetStartedModal = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal;
          AgeVerificationActionCreatorsDefault;
          const result = showAgeVerificationGetStartedModal(obj2);
        }
      }
      const showToastIfSaveFails = FamilyCenterSaveErrorUtils.showToastIfSaveFails;
      FamilyCenterSaveErrorUtils;
      const ParentalControlledDefaultMessageRequestRestricted = ParentalControlledUserSettings.ParentalControlledDefaultMessageRequestRestricted;
      showToastIfSaveFails(ParentalControlledDefaultMessageRequestRestricted.updateControlledSetting(selectedTeenId, !arg0));
    }
  },
  unsearchable: true
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/ParentalControlsMessageRequests.tsx");

export default toggle;
