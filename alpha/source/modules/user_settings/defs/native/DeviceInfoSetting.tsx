// Module ID: 18186
// Function ID: 18187
// Name: DeviceInfoSetting
// Dependencies: [18185, 5353, 12305, 1114, 18187, 5224, 2]

// Module 18186 (DeviceInfoSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5224 */;
import DeviceUtils from "DeviceUtils" /* 5353 */;
import CopyClientInfoSetting from "CopyClientInfoSetting" /* 18185 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 18187 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
import size from "module_2" /* 2 */;

let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["+ynK0W"]);
  },
  parent: null,
  IconComponent: MobilePhoneSettingsIcon.MobilePhoneSettingsIcon,
  useTrailing: function useDeviceInfo() {
    const getClientInfoString = CopyClientInfoSetting.getClientInfoString;
    CopyClientInfoSetting;
    const obj = DeviceUtils;
    const clientInfoString = getClientInfoString(obj.getDeviceInfo());
    const getClientInfoString2 = CopyClientInfoSetting.getClientInfoString;
    CopyClientInfoSetting;
    const obj2 = DeviceUtils;
    return "" + clientInfoString + " (" + getClientInfoString2(obj2.getSystemVersion()) + ")";
  },
  usePredicate: UserSettings.DeveloperMode.useSetting
};
const createStaticResult = SettingBuilders.createStatic(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/DeviceInfoSetting.tsx");

export default createStaticResult;
