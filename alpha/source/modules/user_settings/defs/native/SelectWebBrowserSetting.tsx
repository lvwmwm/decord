// Module ID: 18111
// Function ID: 18112
// Name: SelectWebBrowserSetting
// Dependencies: [8660, 6145, 1114, 1091, 12313, 2]
// Exports: useWebBrowserSettingOptions

// Module 18111 (SelectWebBrowserSetting)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl3 from "intl" /* 1114 */;
import BrowserManager from "BrowserManager" /* 6145 */;
import SettingsConstants from "SettingsConstants" /* 8660 */;
import SettingBuilders from "SettingBuilders" /* 12313 */;
import size from "module_2" /* 2 */;

function useWebBrowserSettingOptions() {
  let intl;
  let intl2;
  const items = [];
  const obj = BrowserManager;
  if (obj.useBrowserManagerSupportsInAppBrowser()) {
    const push = items.push;
    const obj2 = { label: intl.string(intl3.t.YayR6P), value: ConstantsIOS.WebBrowserType.IN_APP };
    intl = tmp(1114).intl;
    push(obj2);
  }
  const push2 = items.push;
  const obj3 = { label: intl2.string(intl3.t.kEfv89), value: ConstantsIOS.WebBrowserType.EXTERNAL };
  intl2 = tmp(1114).intl;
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
