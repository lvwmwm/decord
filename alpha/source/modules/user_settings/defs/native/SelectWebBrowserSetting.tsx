// Module ID: 17604
// Function ID: 17605
// Name: SelectWebBrowserSetting
// Dependencies: [8475, 5979, 1113, 1091, 11856, 2]
// Exports: useWebBrowserSettingOptions

// Module 17604 (SelectWebBrowserSetting)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl3 from "intl" /* 1113 */;
import BrowserManager from "BrowserManager" /* 5979 */;
import SettingsConstants from "SettingsConstants" /* 8475 */;
import SettingBuilders from "SettingBuilders" /* 11856 */;
import size from "module_2" /* 2 */;

function useWebBrowserSettingOptions() {
  let intl;
  let intl2;
  const items = [];
  const obj = BrowserManager;
  if (obj.useBrowserManagerSupportsInAppBrowser()) {
    const push = items.push;
    const obj2 = { label: intl.string(intl3.t.YayR6P), value: ConstantsIOS.WebBrowserType.IN_APP };
    intl = tmp(1113).intl;
    push(obj2);
  }
  const push2 = items.push;
  const obj3 = { label: intl2.string(intl3.t.kEfv89), value: ConstantsIOS.WebBrowserType.EXTERNAL };
  intl2 = tmp(1113).intl;
  push2(obj3);
  return items;
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  hideTitle: true,
  useTitle() {
    const intl = intl3.intl;
    return intl.string(intl3.t["C+DkPu"]);
  },
  parent: MobileUserSettings.WEB_BROWSER,
  useValue: function useWebBrowserSettingValue() {
    const obj = BrowserManager;
    return obj.useBrowserManagerSelectedBrowser();
  },
  onValueChange: function onWebBrowserSettingValueChange(arg0) {
    const obj = BrowserManager;
    const result = obj.browserManagerSelectBrowser(Number(arg0));
  },
  useOptions: useWebBrowserSettingOptions
};
const radio = SettingBuilders.createRadio(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/SelectWebBrowserSetting.tsx");

export default radio;
export { useWebBrowserSettingOptions };
