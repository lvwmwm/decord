// Module ID: 17280
// Function ID: 17281
// Name: openBuildOverridesSettings
// Dependencies: [9614, 5315, 6188, 8167, 2]
// Exports: openBuildOverridesSettings

// Module 17280 (openBuildOverridesSettings)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import openUserSettings from "openUserSettings" /* 8167 */;
import SettingsConstants from "SettingsConstants" /* 9614 */;
import size from "module_2" /* 2 */;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const result = size.fileFinishedImporting("modules/user_settings/dev_tools/native/openBuildOverridesSettings.tsx");

export function openBuildOverridesSettings() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.popWithKey("DevToolsNavigator");
  const obj3 = openUserSettings;
  const obj4 = { screen: MobileUserSettings.BUILD_OVERRIDES };
  obj3.openUserSettings(obj4);
}
