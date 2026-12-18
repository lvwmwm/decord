// Module ID: 21291
// Function ID: 21292
// Name: UserSettingsNativeBridgeManager
// Dependencies: [1234, 7715, 1382, 9943, 2]

// Module 21291 (UserSettingsNativeBridgeManager)
import PlatformUtils from "PlatformUtils" /* 1382 */;
import react_nativeDefault from "react-native" /* 9943 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7715 */;
import size from "module_2" /* 2 */;

let settings;

class UserSettingsNativeBridgeManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    const obj = PlatformUtils;
    applyArgumentsResult.saveExplicitContentSettingsToDisk = obj.isIOS() ? (() => {
      let explicitContentSettings;
      settings = settings.settings;
      if (settings != null) {
        const textAndImages = settings.textAndImages;
        if (textAndImages != null) {
          explicitContentSettings = textAndImages.explicitContentSettings;
        }
      }
      const tmp = react_nativeDefault;
      if (tmp != null) {
        const _JSON = JSON;
        const setExplicitContentSettingsJSONString = tmp.setExplicitContentSettingsJSONString;
        let json = JSON.stringify(explicitContentSettings);
        if (json == null) {
          json = null;
        }
        const result = setExplicitContentSettingsJSONString(json);
      }
    }) : (() => {

    });
    applyArgumentsResult.actions = { POST_CONNECTION_OPEN: applyArgumentsResult.saveExplicitContentSettingsToDisk, USER_SETTINGS_PROTO_UPDATE: applyArgumentsResult.saveExplicitContentSettingsToDisk };
    return applyArgumentsResult;
  }
}
const userSettingsNativeBridgeManager = new UserSettingsNativeBridgeManager();
let result = size.fileFinishedImporting("modules/user_settings/privacy_and_safety/native/UserSettingsNativeBridgeManager.tsx");

export default userSettingsNativeBridgeManager;
