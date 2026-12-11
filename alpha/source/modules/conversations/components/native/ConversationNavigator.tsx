// Module ID: 11979
// Function ID: 11980
// Name: ConversationNavigator
// Dependencies: [32, 19, 11893, 21, 10686, 7368, 11892, 11980, 11982, 11983, 575, 11989, 11995, 5418, 11973, 2]
// Exports: default, openConversationNavigator

// Module 11979 (ConversationNavigator)
import nativeDefault from "native" /* 575 */;
import RootNavigationRef from "RootNavigationRef" /* 5418 */;
import useSelectedConversationDefault from "useSelectedConversation" /* 11892 */;
import AppFrameContainerDefault from "AppFrameContainer" /* 11980 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11893 */;
import Fragment from "Fragment" /* 21 */;
import NativeStackView from "NativeStackView" /* 10686 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let metroImportDefault;
let metroRequire;
let tmp;
const ConversationsActionCreators = tmp(11973);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let Navigator = NativeStackView.createNativeStackNavigator();
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigator.tsx");

export default function ConversationNavigator(route) {
  let LIST;
  let channelId;
  let closure_0;
  let guildId;
  let items;
  let tmp9;
  ({ channelId, guildId } = route.route.params);
  _require = undefined;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("Navigator");
  const accessibilityNativeStackOptions = obj.useAccessibilityNativeStackOptions();
  _require = useSelectedConversationDefault(channelId);
  const first = _slicedToArray(react.useState(() => {
    let tmp = null;
    if (null != SelectedConversationStore.consumeFocusRequest()) {
      tmp = null;
      const tmp2 = closure_0;
      if (null != closure_0) {
        const obj = { conversationId: null, title: null };
        ({ id: obj.conversationId, title: obj.title } = tmp2);
        tmp = obj;
      }
    }
    return tmp;
  }), 1)[0];
  let obj2 = { id: "conversation-navigator", screenOptions: accessibilityNativeStackOptions, initialRouteName: LIST, children: items };
  Navigator = Navigator.Navigator;
  const tmp6 = AppFrameContainerDefault;
  const tmp7 = closure_7;
  if (null != first) {
    LIST = tmp(11982).ConversationNavigatorScreens.FOCUS;
  } else {
    LIST = tmp(11982).ConversationNavigatorScreens.LIST;
  }
  items = [, ];
  const obj3 = {
    initialParams: { channelId, guildId },
    name: tmp(11982).ConversationNavigatorScreens.LIST,
    options(arg0) {
      let route;
      ({ route, navigation } = arg0);
      const obj = closure_0(dependencyMap[9]);
      const obj2 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
      return obj.conversationNavigatorListHeaderOptions(route, navigation, obj2);
    },
    getComponent() {
      return closure_0(dependencyMap[11]).default;
    }
  };
  items[0] = closure_6(Navigator.Screen, obj3);
  const Screen = tmp8.Screen;
  const obj4 = {
    name: tmp(11982).ConversationNavigatorScreens.FOCUS,
    initialParams: tmp9,
    options(arg0) {
      let route;
      ({ route, navigation } = arg0);
      const obj = closure_0(dependencyMap[9]);
      const obj2 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
      return obj.conversationNavigatorFocusHeaderOptions(route, navigation, obj2);
    },
    getComponent() {
      return closure_0(dependencyMap[12]).default;
    }
  };
  tmp9 = undefined;
  if (null != first) {
    const obj5 = { channelId, guildId };
    const merged = Object.assign(first);
    tmp9 = obj5;
  }
  const obj6 = { children: tmp7(Navigator, obj2) };
  items[1] = closure_6(Screen, obj4);
  return closure_6(tmp6, obj6);
};
export function openConversationNavigator(focusSelectedConversation) {
  let channelId;
  let guildId;
  let flag = focusSelectedConversation.focusSelectedConversation;
  ({ channelId, guildId } = focusSelectedConversation);
  if (flag === undefined) {
    flag = false;
  }
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  const tmp3 = null != rootNavigationRef && rootNavigationRef.isReady();
  if (tmp3) {
    if (flag) {
      const tmpResult = ConversationsActionCreators;
      const conversationFocus = tmpResult.requestConversationFocus();
    }
    const obj2 = { channelId, guildId };
    rootNavigationRef.navigate("conversations", obj2);
  }
}
