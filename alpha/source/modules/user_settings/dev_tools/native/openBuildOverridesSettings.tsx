// Module ID: 17512
// Function ID: 17513
// Name: openBuildOverridesSettings
// Dependencies: [8445, 5645, 5783, 8234, 2]
// Exports: openBuildOverridesSettings

// Module 17512 (openBuildOverridesSettings)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import openUserSettings from "openUserSettings" /* 8234 */;
import SettingsConstants from "SettingsConstants" /* 8445 */;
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
