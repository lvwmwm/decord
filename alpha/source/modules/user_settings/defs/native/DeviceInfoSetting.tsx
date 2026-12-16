// Module ID: 17852
// Function ID: 17853
// Name: DeviceInfoSetting
// Dependencies: [17851, 5267, 11962, 1114, 17853, 5138, 2]

// Module 17852 (DeviceInfoSetting)
import intl2 from "intl" /* 1114 */;
import UserSettings from "UserSettings" /* 5138 */;
import DeviceUtils from "DeviceUtils" /* 5267 */;
import CopyClientInfoSetting from "CopyClientInfoSetting" /* 17851 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 17853 */;
import SettingBuilders from "SettingBuilders" /* 11962 */;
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
