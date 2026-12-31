// Module ID: 20280
// Function ID: 20281
// Name: ChannelSecondaryViewChatNavigator
// Dependencies: [19, 17, 21, 10891, 5398, 575, 1637, 1383, 5355, 7824, 5926, 1114, 8273, 11372, 11574, 12239, 19695, 5539, 7535, 5431, 12702, 2]
// Exports: default

// Module 20280 (ChannelSecondaryViewChatNavigator)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import DeviceUtils from "DeviceUtils" /* 5355 */;
import ActionSheetHeaderBar from "ActionSheetHeaderBar" /* 7824 */;
import ChevronSmallDownIcon from "ChevronSmallDownIcon" /* 11372 */;
import ChannelContainer2 from "ChannelContainer" /* 11574 */;
import ChatViewDefault from "ChatView" /* 12239 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19695 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import NativeStackView from "NativeStackView" /* 10891 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
function SimpleSecondaryChatHeader(onClose) {
  let intl;
  let intl2;
  let items1;
  let items2;
  onClose = onClose.onClose;
  const tmp = closure_8();
  const top = useSafeAreaInsetsDefault().top;
  const obj = PlatformUtils;
  let isAndroidResult = obj.isAndroid();
  if (!isAndroidResult) {
    const tmp3Result = DeviceUtils;
    isAndroidResult = tmp3Result.isIpadOS();
  }
  const items = [tmp.headerContainer, ];
  let tmp7;
  if (isAndroidResult) {
    tmp7 = { paddingTop: top };
    const obj2 = { paddingTop: top };
  }
  const obj3 = { style: items, children: items1 };
  items[1] = tmp7;
  let tmp8 = null;
  if (!isAndroidResult) {
    const obj4 = { style: tmp.grabberOverlay, pointerEvents: "none", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: hasOwnProperty(ActionSheetHeaderBar.ActionSheetHeaderBar, {}) };
    tmp8 = hasOwnProperty(tmp6, obj4);
  }
  items1 = [tmp8, ];
  const obj5 = { style: tmp.header, children: items2 };
  const obj6 = { variant: "body-md/semibold", color: "text-default", accessibilityRole: "header", style: tmp.title, children: intl.string(intl3.t["/VQax8"]) };
  const Text = tmp3(5926).Text;
  intl = tmp3(1114).intl;
  items2 = [hasOwnProperty(Text, obj6), ];
  const obj7 = { variant: "icon-only", icon: hasOwnProperty(ChevronSmallDownIcon.ChevronSmallDownIcon, {}), onPress: onClose, accessibilityLabel: intl2.string(intl3.t.cpT0Cq) };
  const IconButton = tmp3(8273).IconButton;
  intl2 = tmp3(1114).intl;
  items2[1] = hasOwnProperty(IconButton, obj7);
  items1[1] = metroRequire(View, obj5);
  return metroRequire(View, obj3);
}
function ChannelSecondaryViewChatScreen(arg0) {
  let channelId;
  let guildId;
  let items;
  ({ channelId, guildId } = arg0);
  const obj = { guildId, channelId, children: items };
  const ref = react.useRef(null);
  const ChannelContainer = ChannelContainer2.ChannelContainer;
  items = [hasOwnProperty(ChatViewDefault, { guildId, channelId, chatInputRef: ref, HACK_fixModalInteraction: true, screenIndex: "channel-secondary-view-chat" }), ];
  const obj2 = PlatformUtils;
  items[1] = obj2.isIOS() && hasOwnProperty(PortalKeyboardRenderer.PortalKeyboardRenderer, { portal: false });
  obj2.isIOS() && hasOwnProperty(PortalKeyboardRenderer.PortalKeyboardRenderer, { portal: false });
  return metroRequire(ChannelContainer, obj);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = NativeStackView.createNativeStackNavigator();
let createStyles = createStyles_mod;
let obj = { headerContainer: obj2, grabberOverlay: { position: "absolute", top: 0, left: 0, right: 0 }, header: obj3, title: { flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_MUTED };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, minHeight: nativeDefault.space.PX_48 + nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_20, paddingEnd: nativeDefault.space.PX_8 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/app_channels/native/ChannelSecondaryViewChatNavigator.tsx");

export default function ChannelSecondaryViewChatNavigator(navigation) {
  let Navigator;
  let obj3;
  let obj4;
  navigation = navigation.navigation;
  const params = navigation.route.params;
  let accessibilityNativeStackOptions;
  let callback;
  const tmp3 = params(accessibilityNativeStackOptions[17])();
  let obj = navigation(accessibilityNativeStackOptions[18]);
  const tmp2 = accessibilityNativeStackOptions;
  accessibilityNativeStackOptions = obj.useAccessibilityNativeStackOptions();
  const items = [navigation];
  callback = callback.useCallback(() => navigation.goBack(), items);
  const items1 = [callback, accessibilityNativeStackOptions];
  const memo = callback.useMemo(() => {
    let onClose;
    let obj = {
      header() {
        const obj = { onClose };
        return closure_2_5(SimpleSecondaryChatHeader, obj);
      }
    };
    const merged = Object.assign(accessibilityNativeStackOptions);
    return obj;
  }, items1);
  const obj2 = { gradient: tmp3, children: closure_5(Navigator, obj3) };
  obj3 = { screenOptions: memo, children: closure_5(closure_7.Screen, obj4) };
  obj4 = {
    name: "chat",
    children() {
      const obj = { channelId: params.channelId, guildId: params.guildId };
      return hasOwnProperty(ChannelSecondaryViewChatScreen, obj);
    }
  };
  const ThemeContextProvider = navigation(accessibilityNativeStackOptions[19]).ThemeContextProvider;
  Navigator = closure_7.Navigator;
  const tmp8 = closure_5(ThemeContextProvider, obj2);
  let tmp7Result = tmp8;
  const obj5 = navigation(accessibilityNativeStackOptions[8]);
  const tmp = params;
  const tmp7 = closure_5;
  if (obj5.isDuo()) {
    const obj6 = { children: tmp8 };
    tmp7Result = tmp7(tmp(tmp2[20]), obj6);
  }
  return tmp7Result;
};
