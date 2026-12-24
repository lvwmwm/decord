// Module ID: 12489
// Function ID: 12490
// Name: ConversationNavigator
// Dependencies: [32, 19, 12485, 12345, 21, 10892, 7534, 12344, 504, 1510, 12490, 12492, 12493, 575, 12499, 12505, 5544, 12484, 2]
// Exports: default, openConversationNavigator

// Module 12489 (ConversationNavigator)
import Link from "Link" /* 1510 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelConversationsStore from "ChannelConversationsStore" /* 12485 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12345 */;
import Fragment from "Fragment" /* 21 */;
import NativeStackView from "NativeStackView" /* 10892 */;
import size from "module_2" /* 2 */;

let navigation;

let metroImportAll;
let metroImportDefault;
let tmp;
const ConversationsActionCreators = tmp(12484);
let _slicedToArray = _slicedToArray_mod;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let Navigator = NativeStackView.createNativeStackNavigator();
const result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigator.tsx");

export default function ConversationNavigator(route) {
  let LIST;
  let closure_3;
  let items4;
  let tmp12;
  route = route.route;
  navigation = route.navigation;
  let ref;
  let stateFromStores1;
  const params = route.params;
  const channelId = params.channelId;
  const guildId = params.guildId;
  let tmp = route;
  let tmp2 = channelId;
  let obj = route(channelId[6]);
  const accessibilityNativeStackOptions = obj.useAccessibilityNativeStackOptions();
  _slicedToArray = navigation(channelId[7])(channelId);
  let obj2 = route(channelId[8]);
  const items = [ref];
  const stateFromStores = obj2.useStateFromStores(items, () => ref.getCacheVersion());
  ref = stateFromStores.useRef(stateFromStores);
  const items1 = [stateFromStores1];
  const items2 = [channelId];
  const obj3 = route(channelId[8]);
  stateFromStores1 = obj3.useStateFromStores(items1, () => SelectedConversationStore.getSelectedConversationId(channelId), items2);
  const ref2 = stateFromStores.useRef(stateFromStores1);
  const items3 = [stateFromStores, stateFromStores1, navigation, route.key];
  const effect = stateFromStores.useEffect(() => {
    let tmp3 = stateFromStores !== ref.current;
    const tmp = stateFromStores;
    const tmp2 = ref;
    if (!tmp3) {
      tmp3 = null != ref2.current && null == stateFromStores1;
      const tmp6 = null != ref2.current && null == stateFromStores1;
    }
    if (tmp3) {
      const dispatch = navigation.dispatch;
      const obj = { source: route.key };
      const CommonActions = Link.CommonActions;
      const merged = Object.assign(CommonActions.goBack());
      dispatch(obj);
    }
    tmp2.current = tmp;
    ref2.current = stateFromStores1;
  }, items3);
  const first = _slicedToArray(stateFromStores.useState(() => {
    let tmp = null;
    if (null != SelectedConversationStore.consumeFocusRequest()) {
      tmp = null;
      const tmp2 = closure_3;
      if (null != closure_3) {
        const obj = { conversationId: null, title: null };
        ({ id: obj.conversationId, title: obj.title } = tmp2);
        tmp = obj;
      }
    }
    return tmp;
  }), 1)[0];
  const obj4 = { id: "conversation-navigator", screenOptions: accessibilityNativeStackOptions, initialRouteName: LIST, children: items4 };
  Navigator = Navigator.Navigator;
  const tmp10 = closure_8;
  const tmp9 = navigation(channelId[10]);
  if (null != first) {
    LIST = tmp(tmp2[11]).ConversationNavigatorScreens.FOCUS;
  } else {
    LIST = tmp(tmp2[11]).ConversationNavigatorScreens.LIST;
  }
  items4 = [, ];
  const obj5 = {
    initialParams: { channelId, guildId },
    name: tmp(tmp2[11]).ConversationNavigatorScreens.LIST,
    options(arg0) {
      ({ route, navigation } = arg0);
      const obj = route(channelId[12]);
      const obj2 = { backgroundColor: navigation(channelId[13]).colors.MOBILE_ACTIONSHEET_BACKGROUND };
      return obj.conversationNavigatorListHeaderOptions(route, navigation, obj2);
    },
    getComponent() {
      return route(channelId[14]).default;
    }
  };
  items4[0] = ref2(Navigator.Screen, obj5);
  const Screen = tmp11.Screen;
  const obj6 = {
    name: tmp(tmp2[11]).ConversationNavigatorScreens.FOCUS,
    initialParams: tmp12,
    options(arg0) {
      ({ route, navigation } = arg0);
      const obj = route(channelId[12]);
      const obj2 = { backgroundColor: navigation(channelId[13]).colors.MOBILE_ACTIONSHEET_BACKGROUND };
      return obj.conversationNavigatorFocusHeaderOptions(route, navigation, obj2);
    },
    getComponent() {
      return route(channelId[15]).default;
    }
  };
  tmp12 = undefined;
  if (null != first) {
    const obj7 = { channelId, guildId };
    let merged = Object.assign(first);
    tmp12 = obj7;
  }
  const obj8 = { children: tmp10(Navigator, obj4) };
  items4[1] = ref2(Screen, obj6);
  return ref2(tmp9, obj8);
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
