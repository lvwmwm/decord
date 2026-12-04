// Module ID: 18039
// Function ID: 18040
// Name: YouBarStackNavigator
// Dependencies: [19, 17, 5121, 5251, 10278, 21, 10531, 5218, 18040, 18885, 18933, 504, 19006, 8954, 11790, 7336, 7628, 2]

// Module 18039 (YouBarStackNavigator)
import MainTabsConstants from "MainTabsConstants" /* 10278 */;
import Notifications from "Notifications" /* 18885 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5121 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;
import Fragment from "Fragment" /* 21 */;
import NativeStackView from "NativeStackView" /* 10531 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let unpackModuleId;
function getGuildsComponent() {
  return require("guilds/Guilds").default;
}
function getNotificationsComponent() {
  return Notifications.ThemedNotifications;
}
function getICYMIComponent() {
  return require("ICYMINavigator").default;
}
({ StyleSheet: closure_4, View: hasOwnProperty } = react_native);
const YouBarNavigatorScreens = MainTabsConstants.YouBarNavigatorScreens;
({ jsx: c9, Fragment: c10, jsxs: unpackModuleId } = Fragment);
let Navigator = NativeStackView.createNativeStackNavigator();
let closure_13 = createStyles.createStyles((marginTop) => {
  let obj2;
  const obj = { container: obj2, screen: { marginTop } };
  obj2 = { top: -marginTop };
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  return obj;
});
const memoResult = react.memo(function YouBarStackNavigator() {
  let LayerScope;
  let Screen;
  let accessibilityNativeStackOptions;
  let channelId;
  let current;
  let guildId;
  let iCYMIEnabled;
  let items2;
  let obj5;
  let obj6;
  let screen;
  let obj = accessibilityNativeStackOptions;
  const ref = accessibilityNativeStackOptions.useRef(undefined);
  let tmp2 = current;
  const tmp3 = dependencyMap;
  let obj2 = current(504);
  let items = [SelectedGuildStore];
  const stateFromStores = obj2.useStateFromStores(items, () => guildId.getGuildId());
  const tmp5 = null == ref.current && null != stateFromStores;
  if (tmp5) {
    let obj3 = { guildId: stateFromStores, channelId };
    channelId = SelectedChannelStore.getChannelId(stateFromStores);
    ref.current = obj3;
  }
  current = ref.current;
  iCYMIEnabled(19006)();
  const tmp2Result = tmp2(8954);
  iCYMIEnabled = tmp2Result.useICYMIEnabled("TabsNavigator");
  const tmp10 = closure_13(iCYMIEnabled(11790)().topGap);
  dependencyMap = tmp10;
  const tmp2Result2 = tmp2(7336);
  accessibilityNativeStackOptions = tmp2Result2.useAccessibilityNativeStackOptions();
  const items1 = [accessibilityNativeStackOptions, tmp10];
  let obj4 = { style: tmp10.container, children: closure_9(LayerScope, obj5) };
  const memo = obj.useMemo(() => {
    const obj = { headerShown: false, gestureEnabled: true, fullScreenGestureEnabled: true, contentStyle: screen.screen };
    const merged = Object.assign(accessibilityNativeStackOptions);
    return obj;
  }, items1);
  obj5 = { children: closure_9(Navigator, obj6) };
  obj6 = {
    id: "tabs",
    screenOptions: memo,
    children: obj.useMemo(() => {
      let obj = {
        name: YouBarNavigatorScreens.GUILDS,
        initialParams: current,
        getComponent: getGuildsComponent,
        options() {
          const obj = {};
          const merged = Object.assign(accessibilityNativeStackOptions);
          return obj;
        }
      };
      const items = [React4(Screen.Screen, obj), , ];
      let tmp3Result = null;
      const tmp = unpackModuleId;
      const tmp2 = authStore;
      if (iCYMIEnabled) {
        const obj2 = {
          name: YouBarNavigatorScreens.ICYMI,
          getComponent: getICYMIComponent,
          options() {
              const obj = {};
              const merged = Object.assign(accessibilityNativeStackOptions);
              return obj;
            }
        };
        tmp3Result = tmp3(tmp4.Screen, obj2);
      }
      const obj3 = { children: items };
      items[1] = tmp3Result;
      const obj4 = {
        name: YouBarNavigatorScreens.NOTIFICATIONS,
        getComponent: getNotificationsComponent,
        options() {
          const obj = {};
          const merged = Object.assign(accessibilityNativeStackOptions);
          return obj;
        }
      };
      items[2] = React4(Screen.Screen, obj4);
      return tmp(tmp2, obj3);
    }, items2)
  };
  items2 = [current, iCYMIEnabled, accessibilityNativeStackOptions];
  LayerScope = tmp2(7628).LayerScope;
  Navigator = Navigator.Navigator;
  return closure_9(closure_5, obj4);
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/YouBarStackNavigator.tsx");

export default memoResult;
