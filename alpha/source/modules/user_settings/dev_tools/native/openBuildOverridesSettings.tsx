// Module ID: 17878
// Function ID: 17879
// Name: openBuildOverridesSettings
// Dependencies: [8561, 5740, 5878, 8346, 2]
// Exports: openBuildOverridesSettings

// Module 17878 (openBuildOverridesSettings)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import openUserSettings from "openUserSettings" /* 8346 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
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
