// Module ID: 19427
// Function ID: 19428
// Name: StandaloneChannelScreen
// Dependencies: [19, 17, 5248, 9281, 1071, 5254, 21, 5396, 575, 1637, 9296, 504, 5599, 10993, 1114, 5541, 10245, 9282, 7824, 12220, 15132, 9299, 19428, 1510, 12303, 6901, 7932, 6212, 5545, 12246, 11372, 9305, 1189, 10814, 19433, 14245, 19450, 19469, 19487, 19890, 19894, 12099, 19913, 19914, 13441, 2]

// Module 19427 (StandaloneChannelScreen)
import nativeDefault from "native" /* 575 */;
import ChannelConstants from "ChannelConstants" /* 5254 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import FavoritesUtils from "FavoritesUtils" /* 5599 */;
import PressableNavigatorBackIcon2 from "PressableNavigatorBackIcon" /* 9282 */;
import react_mod from "react" /* 19 */;
import react_native_mod from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import react_native_mod2 from "react-native" /* 9281 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let constants, navigation;

let ONYX_BORDER_WIDTH;
let StyleSheet;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_4;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
function Header(channelId) {
  let guildId;
  let hideBottomBorder;
  let intl;
  let isBackEnabled;
  let isNavigationScreen;
  let items7;
  let measureNavigationTTI;
  let onBackPress;
  let screenIndex;
  let showCreateThread;
  let tmp11;
  let tmp11Result3;
  let tmp11Result5;
  channelId = channelId.channelId;
  ({ screenIndex, guildId } = channelId);
  const frame = channelId.frame;
  ({ showCreateThread, onBackPress } = channelId);
  ({ isNavigationScreen, isBackEnabled, measureNavigationTTI, hideBottomBorder } = channelId);
  let tmp = closure_15();
  const headerWrapper = tmp;
  const tmp2 = guildId;
  const top = guildId(frame[9])().top;
  let obj = channelId(frame[10]);
  const gradientTop = obj.useGradientTop();
  let items = [, , , , , ];
  ({ headerWrapper: arr[0], headerWithFadingFrame: arr[1], splitDividerTop: arr[2] } = tmp);
  items[3] = gradientTop;
  items[4] = frame;
  items[5] = top;
  const memo = onBackPress.useMemo(() => {
    let obj;
    const items = [headerWrapper.headerWrapper, gradientTop, , , ];
    let prop;
    if (null != frame) {
      prop = tmp.headerWithFadingFrame;
    }
    items[2] = prop;
    let splitDividerTop;
    if (null != frame) {
      splitDividerTop = tmp.splitDividerTop;
    }
    items[3] = splitDividerTop;
    if (null != frame) {
      obj = { marginTop: top, minHeight: metroRequire };
      const obj2 = { marginTop: top, minHeight: metroRequire };
    } else {
      obj = { paddingTop: top, minHeight: top + metroRequire };
    }
    items[4] = obj;
    return items;
  }, items);
  let obj2 = channelId(frame[11]);
  const items1 = [top];
  const items2 = [guildId, channelId];
  const stateFromStores = obj2.useStateFromStores(items1, () => {
    let tmp = guildId;
    const obj = FavoritesUtils;
    if (obj.isFavoritesGuildId(guildId)) {
      const channel = ChannelStore.getChannel(channelId);
      let guild_id;
      if (channel != null) {
        guild_id = channel.guild_id;
      }
      tmp = guild_id;
    }
    return tmp;
  }, items2);
  const items3 = [stateFromStores];
  const obj3 = {
    IconComponent: channelId(frame[13]).ServerIcon,
    label: intl.string(channelId(frame[14]).t.WYj55Y),
    action() {
      const obj = NavigationRouteUtils;
      const obj2 = { screen: "guilds", guildId: stateFromStores, channelId, resetRoot: false, drawerOpen: false };
      obj.navigateToRootTab(obj2);
    }
  };
  const memo1 = onBackPress.useMemo(() => null != stateFromStores && tmp !== React4, items3);
  intl = channelId(frame[14]).intl;
  const items4 = [obj3];
  if (memo1) {
    const obj4 = {
      triggerOnLongPress: true,
      align: "below",
      items: items4,
      children(ref) {
          ref = ref.ref;
          const merged = Object.assign(ref, Object.assign({ ref: 0 }));
          const obj = { ref, onPress: onBackPress };
          const PressableNavigatorBackIcon = PressableNavigatorBackIcon2.PressableNavigatorBackIcon;
          const merged1 = Object.assign(merged);
          return authStore2(PressableNavigatorBackIcon, obj);
        }
    };
    tmp11Result3 = tmp9(tmp4(tmp3[16]).ContextMenu, obj4);
    tmp11 = tmp9;
  } else {
    const obj5 = { onPress: onBackPress };
    tmp11Result3 = tmp9(tmp4(tmp3[17]).PressableNavigatorBackIcon, obj5);
    tmp11 = tmp9;
  }
  let tmp11Result = null;
  if (!hideBottomBorder) {
    const obj6 = { style: tmp.headerBottomBorder };
    tmp11Result = tmp11(headerWrapper, obj6);
  }
  const items5 = [tmp11Result, ];
  const LayerScope = tmp4(tmp3[18]).LayerScope;
  if (!isBackEnabled) {
    const obj7 = { style: tmp.spacer };
    tmp11Result3 = tmp11(headerWrapper, obj7);
  }
  const items6 = [tmp11Result3, , , ];
  let tmp11Result4 = null;
  if (!showCreateThread) {
    const obj8 = { channelId };
    tmp11Result4 = tmp11(tmp4(tmp3[19]).PinotMemberNoticeHeaderArrow, obj8);
  }
  const obj10 = { children: items6 };
  const obj9 = { children: items5 };
  items6[1] = tmp11Result4;
  items6[2] = tmp11(tmp2(frame[20]), { channelId, isNavigationScreen, screenIndex, showCreateThread });
  const obj11 = { containerStyle: tmp.actions, channelId, screenIndex, showCreateThread };
  items6[3] = tmp11(tmp2(frame[21]), obj11);
  items5[1] = closure_13(LayerScope, obj10);
  const tmp12Result = closure_13(closure_14, obj9);
  if (measureNavigationTTI) {
    const obj12 = { name: "channel_header", tracking: "include", style: memo, children: tmp12Result };
    tmp11Result5 = tmp11(tmp4(tmp3[22]).NavTTIView, obj12);
  } else {
    const obj13 = { style: memo, children: tmp12Result };
    tmp11Result5 = tmp11(headerWrapper, obj13);
  }
  const obj14 = { children: items7 };
  items7 = [tmp11Result5, frame];
  return closure_13(closure_14, obj14);
}
let react = react_mod;
let react_native = react_native_mod2;
({ View: closure_4, StyleSheet } = react_native);
react_native = react_native_mod2;
({ ONYX_BORDER_WIDTH, MIN_HEADER_HEIGHT: metroRequire } = react_native);
({ ChannelTypes: metroImportDefault, EMPTY_STRING_SNOWFLAKE_ID: metroImportAll, ME: c9, ThemeTypes: c10 } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, onyxContainerBorder: obj2, contentContainer: obj3, containerEmpty: obj4, headerWrapper: obj5, headerBottomBorder: obj6, headerWithFadingFrame: obj7, splitDividerTop: obj8, actions: obj9, spacer: obj10 };
obj2 = { borderLeftWidth: ONYX_BORDER_WIDTH, borderLeftColor: nativeDefault.colors.APP_FRAME_BORDER, borderTopWidth: ONYX_BORDER_WIDTH, borderTopColor: "transparent" };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
obj4 = { backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND };
obj5 = { zIndex: 1, backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_CONTENT_BACKGROUND, flexDirection: "row", alignItems: "center", flexShrink: 0, overflow: "visible" };
obj6 = { top: undefined, height: 1, backgroundColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { borderTopLeftRadius: nativeDefault.modules.mobile.CHANNEL_DRAWER_CORNER_RADIUS };
obj8 = { borderTopWidth: nativeDefault.modules.mobile.CHANNEL_DRAWER_DIVIDER_WIDTH, borderTopColor: nativeDefault.colors.APP_FRAME_BORDER };
obj9 = { marginRight: nativeDefault.space.PX_16 };
obj10 = { width: nativeDefault.space.PX_16 };
let closure_15 = createStyles(obj);
const memoResult = react.memo(function StandaloneChannelScreen(frame) {
  let EmptyState;
  let channelId;
  let closure_7;
  let container;
  let guildId;
  let intl;
  let intl2;
  let isNavigationScreen;
  let isNavigationTTIVisible;
  let items10;
  let items11;
  let items12;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj20;
  let obj25;
  let obj34;
  let screenIndex;
  let showCreateThread;
  let subRouteId;
  let tmp41;
  let tmp56;
  ({ guildId, channelId } = frame);
  ({ subRouteId, isNavigationTTIVisible, isNavigationScreen } = frame);
  frame = frame.frame;
  ({ showCreateThread, screenIndex } = frame);
  let closure_5;
  let isChatBesideChannelList;
  constants = undefined;
  const isActive = frame.isActive;
  let tmp = closure_15();
  react = tmp;
  const obj = channelId(frame[23]);
  navigation = obj.useNavigation();
  const obj2 = channelId(frame[24]);
  const isSwipeToMemberListEnabled = obj2.useIsSwipeToMemberListEnabled();
  const needSubscriptionToAccess = isNavigationScreen(frame[25])(channelId).needSubscriptionToAccess;
  let tmp8 = guildId;
  const useCanSeeOnboardingHome = channelId(frame[26]).useCanSeeOnboardingHome;
  channelId(frame[26]);
  if (guildId == null) {
    tmp8 = closure_8;
  }
  const canSeeOnboardingHome = useCanSeeOnboardingHome(tmp8);
  const ref = react.useRef(null);
  const tmp11 = isNavigationScreen(frame[27])() === constants2.ONYX;
  closure_5 = tmp11;
  const tmp12 = isNavigationScreen(frame[28])();
  isChatBesideChannelList = tmp12.isChatBesideChannelList;
  const isChatLockedOpen = tmp12.isChatLockedOpen;
  let items = [frame, tmp11, isChatBesideChannelList, , ];
  ({ container: arr[3], onyxContainerBorder: arr[4] } = tmp);
  const memo = react.useMemo(() => {
    const items = [container.container, ];
    let onyxContainerBorder;
    if (null == frame) {
      if (closure_5) {
        if (!isChatBesideChannelList) {
          onyxContainerBorder = tmp.onyxContainerBorder;
        }
      }
    }
    items[1] = onyxContainerBorder;
    return items;
  }, items);
  const contentContainer = tmp.contentContainer;
  let tmp15 = !isChatLockedOpen;
  const tmp2Result = channelId(frame[29]);
  const isForumChannelSearchActive = tmp2Result.useIsForumChannelSearchActive(channelId);
  const obj3 = react;
  if (isChatLockedOpen) {
    tmp15 = isNavigationScreen;
  }
  if (tmp15) {
    tmp15 = !isForumChannelSearchActive;
  }
  constants = tmp15;
  const items1 = [navigation, isNavigationScreen];
  const callback = obj3.useCallback(() => {
    const tmp = isNavigationScreen;
    if (tmp) {
      navigation.goBack();
    }
  }, items1);
  const items2 = [closure_5];
  const items3 = [channelId];
  const tmp2Result4 = channelId(frame[11]);
  const stateFromStores = tmp2Result4.useStateFromStores(items2, () => {
    let channel = null;
    if (null != channelId) {
      channel = ChannelStore.getChannel(tmp);
    }
    return channel;
  }, items3);
  let type;
  const tmp2Result5 = channelId(frame[30]);
  const dMAppChannelApplicationId = tmp2Result5.useDMAppChannelApplicationId(stateFromStores);
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp21 = type === constants.GUILD_APP;
  const tmp20 = constants;
  if (!tmp21) {
    tmp21 = null != dMAppChannelApplicationId;
  }
  let tmp23 = null;
  const useDismissChannelSecondaryViewChatOnFrameDeepLink = tmp2(tmp3[31]).useDismissChannelSecondaryViewChatOnFrameDeepLink;
  channelId(frame[31]);
  if (tmp21) {
    tmp23 = channelId;
  }
  const dismissChannelSecondaryViewChatOnFrameDeepLink = useDismissChannelSecondaryViewChatOnFrameDeepLink(tmp23);
  if (null != channelId) {
    if (null != guildId) {
      if (channelId !== StaticChannelRoute.ROLE_SUBSCRIPTIONS) {
        if (!needSubscriptionToAccess) {
          if (channelId === StaticChannelRoute.GUILD_HOME) {
            const obj5 = {};
            let flag7 = obj5.measureNavigationTTI;
            const obj4 = { style: memo, children: items4 };
            if (flag7 === undefined) {
              flag7 = false;
            }
            let flag8 = obj5.hideBottomBorder;
            if (flag8 === undefined) {
              flag8 = false;
            }
            const obj6 = { channelId, frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled: tmp15, onBackPress: callback, measureNavigationTTI: flag7, hideBottomBorder: flag8 };
            items4 = [closure_12(Header, obj6), ];
            let tmp48Result = null;
            const obj7 = { style: contentContainer, children: items5 };
            if (canSeeOnboardingHome) {
              const obj8 = { guildId };
              tmp48Result = tmp48(tmp6(tmp3[36]), obj8);
            }
            items5 = [tmp48Result, closure_12(isNavigationScreen(tmp3[35]), {})];
            items4[1] = closure_13(navigation, obj7);
            return closure_13(navigation, obj4);
          } else if (channelId === StaticChannelRoute.MEMBER_SAFETY) {
            const obj9 = { style: tmp.container, children: items6 };
            items6 = [closure_12(isNavigationScreen(tmp3[33]), { absolute: true }), , ];
            const obj10 = { guildId };
            items6[1] = closure_12(isNavigationScreen(frame[37]), obj10);
            items6[2] = closure_12(isNavigationScreen(frame[35]), {});
            return closure_13(navigation, obj9);
          } else if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
            const obj11 = { guildId, projectId: subRouteId, inline: true, onBack: tmp41 };
            tmp41 = undefined;
            const tmp39 = closure_12;
            const tmp6Result = isNavigationScreen(frame[38]);
            if (tmp15) {
              tmp41 = callback;
            }
            if (subRouteId == null) {
              subRouteId = "";
            }
            const _HermesInternal = HermesInternal;
            return tmp39(tmp6Result, obj11, "" + guildId + ":" + subRouteId);
          } else if (showCreateThread) {
            const obj13 = {};
            let flag5 = obj13.measureNavigationTTI;
            const obj12 = { style: contentContainer, children: items7 };
            const tmp35 = closure_13;
            const tmp36 = navigation;
            if (flag5 === undefined) {
              flag5 = false;
            }
            let flag6 = obj13.hideBottomBorder;
            if (flag6 === undefined) {
              flag6 = false;
            }
            const obj14 = { channelId, frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled: tmp15, onBackPress: callback, measureNavigationTTI: flag5, hideBottomBorder: flag6 };
            items7 = [closure_12(Header, obj14), ];
            const obj15 = { channelId, screenIndex };
            items7[1] = closure_12(channelId(frame[39]).CreateThreadView, obj15);
            return tmp35(tmp36, obj12);
          } else {
            let tmp27Result;
            if (null != stateFromStores) {
              if (tmp21) {
                const obj17 = { hideBottomBorder: stateFromStores.type === tmp20.GUILD_APP };
                let flag3 = obj17.measureNavigationTTI;
                const obj16 = { style: memo, children: items8 };
                const tmp31 = closure_13;
                if (flag3 === undefined) {
                  flag3 = false;
                }
                let flag4 = obj17.hideBottomBorder;
                if (flag4 === undefined) {
                  flag4 = false;
                }
                const obj18 = { channelId, frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled: tmp15, onBackPress: callback, measureNavigationTTI: flag3, hideBottomBorder: flag4 };
                items8 = [closure_12(Header, obj18), ];
                const obj19 = { style: contentContainer, children: closure_12(isNavigationScreen(frame[40]), obj20) };
                obj20 = { channel: stateFromStores };
                items8[1] = closure_12(navigation, obj19);
                return tmp31(navigation, obj16);
              }
            }
            const obj21 = { measureNavigationTTI: true };
            let flag = obj21.measureNavigationTTI;
            const tmp25 = closure_13;
            const tmp26 = closure_14;
            if (flag === undefined) {
              flag = false;
            }
            let flag2 = obj21.hideBottomBorder;
            if (flag2 === undefined) {
              flag2 = false;
            }
            const obj22 = { children: items9 };
            const obj23 = { channelId, frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled: tmp15, onBackPress: callback, measureNavigationTTI: flag, hideBottomBorder: flag2 };
            items9 = [closure_12(Header, obj23), ];
            const obj24 = { name: "chat_container", tracking: "include", style: contentContainer, children: closure_12(isNavigationScreen(frame[41]), obj25) };
            const NavTTIView = tmp2(tmp3[22]).NavTTIView;
            obj25 = { guildId, channelId, isActive, chatInputRef: ref, screenIndex };
            items9[1] = closure_12(NavTTIView, obj24);
            const tmp25Result = tmp25(tmp26, obj22);
            if (isSwipeToMemberListEnabled) {
              const obj26 = { style: memo, channelId, isNavigationTTIVisible, screenIndex, isBackEnabled: tmp15, children: tmp25Result };
              tmp27Result = tmp27(tmp6(tmp3[42]), obj26);
            } else {
              const obj27 = {
                name: "channel_screen",
                navigationKey: channelId,
                definition: channelId(frame[44]).CHANNEL_NAVIGATION_TTI,
                visibilityMode: "prerendered",
                isVisible: isNavigationTTIVisible,
                descendantTracking: "included",
                accessible: false,
                onAccessibilityEscape() {
                              const tmp = closure_7;
                              if (tmp) {
                                navigation.goBack();
                              }
                            },
                style: memo,
                children: tmp25Result
              };
              const NavTTISurfaceProvider = tmp2(tmp3[43]).NavTTISurfaceProvider;
              tmp27Result = tmp27(NavTTISurfaceProvider, obj27);
            }
            return tmp27Result;
          }
        }
      }
      const obj29 = {};
      let flag9 = obj29.measureNavigationTTI;
      const obj28 = { style: memo, children: items10 };
      if (flag9 === undefined) {
        flag9 = false;
      }
      let flag10 = obj29.hideBottomBorder;
      if (flag10 === undefined) {
        flag10 = false;
      }
      const obj30 = { channelId, frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled: tmp15, onBackPress: callback, measureNavigationTTI: flag9, hideBottomBorder: flag10 };
      items10 = [closure_12(Header, obj30), ];
      const obj31 = { style: contentContainer, children: items11 };
      items11 = [closure_12(isNavigationScreen(tmp3[33]), { absolute: true }), , ];
      const obj32 = { guildId, gatedChannelId: tmp56 };
      tmp56 = undefined;
      const tmp6Result2 = isNavigationScreen(frame[34]);
      if (needSubscriptionToAccess) {
        tmp56 = channelId;
      }
      items11[1] = closure_12(tmp6Result2, obj32);
      items11[2] = closure_12(isNavigationScreen(frame[35]), {});
      items10[1] = closure_13(navigation, obj31);
      return closure_13(navigation, obj28);
    }
  }
  const obj33 = { style: items12, children: closure_12(EmptyState, obj34) };
  items12 = [memo, tmp.containerEmpty];
  obj34 = { title: intl.string(channelId(frame[14]).t.ai6Lbr), body: intl2.string(channelId(frame[14]).t["LTr+x9"]) };
  EmptyState = tmp2(tmp3[32]).EmptyState;
  intl = tmp2(tmp3[14]).intl;
  intl2 = tmp2(tmp3[14]).intl;
  return closure_12(navigation, obj33);
});
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx");

export default memoResult;
