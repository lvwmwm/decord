// Module ID: 17836
// Function ID: 17837
// Name: ParentalControlsMessageRequests
// Dependencies: [8239, 8379, 8302, 16552, 17822, 7939, 5808, 16556, 16551, 11619, 1112, 2903, 2]

// Module 17836 (ParentalControlsMessageRequests)
import intl2 from "intl" /* 1112 */;
import _modDef2903 from "module_2903" /* 2903 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7939 */;
import useSelectedTeen from "useSelectedTeen" /* 8302 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import useParentalControlSettings from "useParentalControlSettings" /* 16551 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16552 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 16556 */;
import DefaultDMSettingsExperiment from "DefaultDMSettingsExperiment" /* 17822 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8239 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["3o2ojh"]);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(_modDef2903["7aYkh1"]);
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
          const obj2 = { entryPoint: tmp2(5808).AgeVerificationModalEntryPoint.MESSAGE_REQUESTS_SETTINGS };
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
