// Module ID: 17888
// Function ID: 17889
// Name: DeviceInfoSetting
// Dependencies: [17887, 5272, 11972, 1114, 17889, 5143, 2]

// Module 17888 (DeviceInfoSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5143 */;
import DeviceUtils from "DeviceUtils" /* 5272 */;
import CopyClientInfoSetting from "CopyClientInfoSetting" /* 17887 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 17889 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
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
