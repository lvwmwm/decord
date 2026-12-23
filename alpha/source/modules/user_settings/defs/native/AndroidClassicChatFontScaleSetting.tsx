// Module ID: 17932
// Function ID: 17933
// Name: AndroidClassicChatFontScaleSetting
// Dependencies: [17876, 8658, 5314, 1266, 1114, 12307, 1383, 2]

// Module 17932 (AndroidClassicChatFontScaleSetting)
import intl2 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _slicedToArray from "_slicedToArray" /* 5314 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import FontScaleStore from "FontScaleStore" /* 17876 */;
import SettingBuilders from "SettingBuilders" /* 12307 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const useFontScaleStore = FontScaleStore.useFontScaleStore;
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.gFob3e);
  },
  parent: MobileUserSettings.APPEARANCE,
  useValue: function useClassicChatFontScaleValue() {
    return useFontScaleStore((isClassicChatFontScaleEnabled) => isClassicChatFontScaleEnabled.isClassicChatFontScaleEnabled, _slicedToArray.shallow);
  },
  onValueChange: function onClassicChatFontScaleChange(isClassicChatFontScaleEnabled) {
    _require = isClassicChatFontScaleEnabled;
    let obj = require("react-native");
    return obj.batchUpdates(() => {
      const obj = { isClassicChatFontScaleEnabled };
      return useFontScaleStore.setState(obj);
    });
  },
  useDescription: function useClassicChatFontScaleDescription() {
    const intl = intl2.intl;
    return intl.string(intl2.t.OU3q8a);
  },
  usePredicate: PlatformUtils.isAndroid
};
const toggle = SettingBuilders.createToggle(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/AndroidClassicChatFontScaleSetting.tsx");

export default toggle;
