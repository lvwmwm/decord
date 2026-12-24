// Module ID: 18200
// Function ID: 18201
// Name: DeviceInfoSetting
// Dependencies: [18199, 5355, 12313, 1114, 18201, 5226, 2]

// Module 18200 (DeviceInfoSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5226 */;
import DeviceUtils from "DeviceUtils" /* 5355 */;
import CopyClientInfoSetting from "CopyClientInfoSetting" /* 18199 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 18201 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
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
