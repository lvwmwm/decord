// Module ID: 18431
// Function ID: 18432
// Name: ParentalControlsDirectMessages
// Dependencies: [8444, 8586, 17141, 17146, 17142, 11993, 1114, 2]

// Module 18431 (ParentalControlsDirectMessages)
import intl2 from "intl" /* 1114 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17141 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17142 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17146 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8444 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.RAQUSN);
  },
  useDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t.wbYDfT);
  },
  parent: MobileUserSettings.FAMILY_CENTER_PARENTAL_CONTROLS_SETTINGS,
  useValue() {
    const obj = useParentalControlSettings;
    return !obj.useDefaultGuildsRestricted();
  },
  onValueChange: function onAllowDirectMessagesFromServerMembersValueChange(arg0) {
    const selectedTeenId = FamilyCenterStore.getSelectedTeenId();
    if (null != selectedTeenId) {
      const showToastIfSaveFails = FamilyCenterSaveErrorUtils.showToastIfSaveFails;
      FamilyCenterSaveErrorUtils;
      const ParentalControlledDefaultGuildsRestrictedV2 = ParentalControlledUserSettings.ParentalControlledDefaultGuildsRestrictedV2;
      showToastIfSaveFails(ParentalControlledDefaultGuildsRestrictedV2.updateControlledSetting(selectedTeenId, !arg0));
    }
  },
  unsearchable: true
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/ParentalControlsDirectMessages.tsx");

export default toggle;
export const ParentalControlsDirectMessages = toggle;
