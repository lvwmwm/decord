// Module ID: 18496
// Function ID: 18497
// Name: ParentalControlsDirectMessages
// Dependencies: [8416, 8558, 17205, 17210, 17206, 12191, 1114, 2]

// Module 18496 (ParentalControlsDirectMessages)
import intl2 from "intl" /* 1114 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import useParentalControlSettings from "useParentalControlSettings" /* 17205 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17206 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17210 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8416 */;
import SettingBuilders from "SettingBuilders" /* 12191 */;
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
