// Module ID: 16867
// Function ID: 16868
// Name: ThemedStatusBar
// Dependencies: [19, 1194, 502, 21, 1505, 504, 5444, 5306, 14624, 10017, 2]
// Exports: default

// Module 16867 (ThemedStatusBar)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import AppEntryKeyContext from "AppEntryKeyContext" /* 1505 */;
import shared from "shared" /* 5306 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import StatusBarDefault from "StatusBar" /* 10017 */;
import useGlobalStatusIndicatorState from "useGlobalStatusIndicatorState" /* 14624 */;
import react from "react" /* 19 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/status_bar/native/components/ThemedStatusBar.tsx");

export default function ThemedStatusBar() {
  let authenticated;
  let theme;
  let obj = AppEntryKeyContext;
  const appEntryKey = obj.useAppEntryKey();
  const items = [AuthenticationStore];
  const obj2 = get_initialized;
  const stateFromStores = obj2.useStateFromStores(items, () => authenticated.isAuthenticated());
  const obj3 = NavigationRouteUtils;
  const isModalOpen = obj3.useIsModalOpen();
  const items1 = [ThemeStore];
  const obj4 = get_initialized;
  const stateFromStores1 = obj4.useStateFromStores(items1, () => {
    const obj = shared;
    return obj.isThemeDark(theme.theme);
  });
  const obj5 = useGlobalStatusIndicatorState;
  const globalStatusIndicatorState = obj5.useGlobalStatusIndicatorState();
  let str = "dark-content";
  if (stateFromStores1) {
    str = "light-content";
  }
  let barStyle = str;
  if ("share" !== appEntryKey) {
    let str2 = "light-content";
    let str3 = "light-content";
    if (stateFromStores) {
      let tmp8 = str;
      if (!isModalOpen) {
        if (!globalStatusIndicatorState.isVisible) {
          str2 = str;
        }
        tmp8 = str2;
      }
      str3 = tmp8;
    }
    barStyle = str3;
  }
  return jsx(StatusBarDefault, { barStyle });
};
