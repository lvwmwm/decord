// Module ID: 17331
// Function ID: 17332
// Name: SelectWebBrowserSetting
// Dependencies: [8379, 5890, 1112, 1091, 11619, 2]
// Exports: useWebBrowserSettingOptions

// Module 17331 (SelectWebBrowserSetting)
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import intl3 from "intl" /* 1112 */;
import BrowserManager from "BrowserManager" /* 5890 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

function useWebBrowserSettingOptions() {
  let intl;
  let intl2;
  const items = [];
  const obj = BrowserManager;
  if (obj.useBrowserManagerSupportsInAppBrowser()) {
    const push = items.push;
    const obj2 = { label: intl.string(intl3.t.YayR6P), value: ConstantsIOS.WebBrowserType.IN_APP };
    intl = tmp(1112).intl;
    push(obj2);
  }
  const push2 = items.push;
  const obj3 = { label: intl2.string(intl3.t.kEfv89), value: ConstantsIOS.WebBrowserType.EXTERNAL };
  intl2 = tmp(1112).intl;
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
