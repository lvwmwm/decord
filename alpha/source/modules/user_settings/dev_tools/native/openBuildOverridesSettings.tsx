// Module ID: 18308
// Function ID: 18309
// Name: openBuildOverridesSettings
// Dependencies: [8658, 5835, 5974, 8441, 2]
// Exports: openBuildOverridesSettings

// Module 18308 (openBuildOverridesSettings)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import openUserSettings from "openUserSettings" /* 8441 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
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
