// Module ID: 19548
// Function ID: 19549
// Name: StandaloneChannelScreen
// Dependencies: [19, 17, 5250, 9284, 1071, 5256, 21, 5398, 575, 1637, 504, 5602, 10997, 1114, 5543, 10249, 9285, 7827, 12445, 15302, 9302, 19549, 1510, 12526, 6904, 7938, 6215, 5547, 9299, 12471, 7908, 9308, 1189, 10818, 19554, 14426, 19571, 19590, 19608, 19981, 19684, 19985, 12239, 19998, 19999, 13642, 2]

// Module 19548 (StandaloneChannelScreen)
import nativeDefault from "native" /* 575 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import FavoritesUtils from "FavoritesUtils" /* 5602 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import PressableNavigatorBackIcon2 from "PressableNavigatorBackIcon" /* 9285 */;
import react from "react" /* 19 */;
import react_native_mod from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import react_native_mod2 from "react-native" /* 9284 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation;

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
  let frame;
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
  let tmp10;
  let tmp10Result3;
  let tmp10Result5;
  channelId = channelId.channelId;
  ({ screenIndex, guildId } = channelId);
  ({ isNavigationScreen, frame } = channelId);
  ({ showCreateThread, onBackPress } = channelId);
  const backgroundStyle = channelId.backgroundStyle;
  ({ isBackEnabled, measureNavigationTTI, hideBottomBorder } = channelId);
  let tmp = closure_15();
  const headerWrapper = tmp;
  const tmp2 = guildId;
  const top = guildId(frame[9])().top;
  let items = [, , , , , ];
  ({ headerWrapper: arr[0], headerWithFadingFrame: arr[1], splitDividerTop: arr[2] } = tmp);
  items[3] = backgroundStyle;
  items[4] = frame;
  items[5] = top;
  const memo = onBackPress.useMemo(() => {
    let obj;
    const items = [headerWrapper.headerWrapper, backgroundStyle, , , ];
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
  let obj = channelId(frame[10]);
  const items1 = [headerWrapper];
  const items2 = [guildId, channelId];
  const stateFromStores = obj.useStateFromStores(items1, () => {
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
  let obj2 = {
    IconComponent: channelId(frame[12]).ServerIcon,
    label: intl.string(channelId(frame[13]).t.WYj55Y),
    action() {
      const obj = NavigationRouteUtils;
      const obj2 = { screen: "guilds", guildId: stateFromStores, channelId, resetRoot: false, drawerOpen: false };
      obj.navigateToRootTab(obj2);
    }
  };
  const memo1 = onBackPress.useMemo(() => null != stateFromStores && tmp !== React4, items3);
  intl = channelId(frame[13]).intl;
  const items4 = [obj2];
  if (memo1) {
    const obj3 = {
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
    tmp10Result3 = tmp8(tmp5(tmp3[15]).ContextMenu, obj3);
    tmp10 = tmp8;
  } else {
    const obj4 = { onPress: onBackPress };
    tmp10Result3 = tmp8(tmp5(tmp3[16]).PressableNavigatorBackIcon, obj4);
    tmp10 = tmp8;
  }
  let tmp10Result = null;
  if (!hideBottomBorder) {
    const obj5 = { style: tmp.headerBottomBorder };
    tmp10Result = tmp10(backgroundStyle, obj5);
  }
  const items5 = [tmp10Result, ];
  const LayerScope = tmp5(tmp3[17]).LayerScope;
  if (!isBackEnabled) {
    const obj6 = { style: tmp.spacer };
    tmp10Result3 = tmp10(backgroundStyle, obj6);
  }
  const items6 = [tmp10Result3, , , ];
  let tmp10Result4 = null;
  if (!showCreateThread) {
    const obj7 = { channelId };
    tmp10Result4 = tmp10(tmp5(tmp3[18]).PinotMemberNoticeHeaderArrow, obj7);
  }
  const obj8 = { children: items5 };
  const obj9 = { children: items6 };
  items6[1] = tmp10Result4;
  items6[2] = tmp10(tmp2(frame[19]), { channelId, isNavigationScreen, screenIndex, showCreateThread });
  const obj10 = { containerStyle: tmp.actions, channelId, screenIndex, isNavigationScreen, showCreateThread };
  items6[3] = tmp10(tmp2(frame[20]), obj10);
  items5[1] = closure_13(LayerScope, obj9);
  const tmp11Result = closure_13(closure_14, obj8);
  if (measureNavigationTTI) {
    const obj11 = { name: "channel_header", tracking: "include", style: memo, children: tmp11Result };
    tmp10Result5 = tmp10(tmp5(tmp3[21]).NavTTIView, obj11);
  } else {
    const obj12 = { style: memo, children: tmp11Result };
    tmp10Result5 = tmp10(backgroundStyle, obj12);
  }
  const obj13 = { children: items7 };
  items7 = [tmp10Result5, frame];
  return closure_13(closure_14, obj13);
}
let react_native = react_native_mod2;
({ View: closure_4, StyleSheet } = react_native);
react_native = react_native_mod2;
({ ONYX_BORDER_WIDTH, MIN_HEADER_HEIGHT: metroRequire } = react_native);
({ ChannelTypes: metroImportDefault, EMPTY_STRING_SNOWFLAKE_ID: metroImportAll, ME: c9, ThemeTypes: c10 } = Constants);
let StaticChannelRoute = ChannelConstants.StaticChannelRoute;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { flex: 1 }, onyxContainerBorder: obj2, contentContainer: obj3, containerEmpty: obj4, transparent: { backgroundColor: "transparent" }, headerWrapper: obj5, headerBottomBorder: obj6, headerWithFadingFrame: obj7, splitDividerTop: obj8, actions: obj9, spacer: obj10 };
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
const memoResult = react.memo(function StandaloneChannelScreen(guildId) {
  let EmptyState;
  let intl;
  let intl2;
  let isActive;
  let isBackEnabled;
  let isNavigationScreen;
  let isNavigationTTIVisible;
  let items10;
  let items11;
  let items12;
  let items13;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj19;
  let obj26;
  let subRouteId;
  let tmp54;
  let tmp68;
  guildId = guildId.guildId;
  const channelId = guildId.channelId;
  ({ subRouteId, isActive, isNavigationTTIVisible, isNavigationScreen } = guildId);
  const frame = guildId.frame;
  const showCreateThread = guildId.showCreateThread;
  const screenIndex = guildId.screenIndex;
  let closure_8;
  let isChatBesideChannelList;
  let gradientTop;
  StaticChannelRoute = undefined;
  let onBackPress;
  let stateFromStores;
  let c14;
  let tmp = closure_15();
  let closure_6 = tmp;
  let tmp2 = guildId;
  let obj = guildId(isNavigationScreen[22]);
  navigation = obj.useNavigation();
  let obj2 = guildId(isNavigationScreen[23]);
  const isSwipeToMemberListEnabled = obj2.useIsSwipeToMemberListEnabled();
  const needSubscriptionToAccess = channelId(isNavigationScreen[24])(channelId).needSubscriptionToAccess;
  let tmp8 = guildId;
  const useCanSeeOnboardingHome = guildId(isNavigationScreen[25]).useCanSeeOnboardingHome;
  guildId(isNavigationScreen[25]);
  if (guildId == null) {
    tmp8 = closure_8;
  }
  const canSeeOnboardingHome = useCanSeeOnboardingHome(tmp8);
  const ref = frame.useRef(null);
  const tmp11 = channelId(isNavigationScreen[26])() === gradientTop.ONYX;
  closure_8 = tmp11;
  const tmp12 = channelId(isNavigationScreen[27])();
  isChatBesideChannelList = tmp12.isChatBesideChannelList;
  const isChatLockedOpen = tmp12.isChatLockedOpen;
  let items = [frame, tmp11, isChatBesideChannelList, , ];
  ({ container: arr[3], onyxContainerBorder: arr[4] } = tmp);
  const memo = frame.useMemo(() => {
    const items = [closure_6.container, ];
    let onyxContainerBorder;
    if (null == frame) {
      if (closure_8) {
        if (!isChatBesideChannelList) {
          onyxContainerBorder = tmp.onyxContainerBorder;
        }
      }
    }
    items[1] = onyxContainerBorder;
    return items;
  }, items);
  const contentContainer = tmp.contentContainer;
  const tmp2Result = tmp2(isNavigationScreen[28]);
  gradientTop = tmp2Result.useGradientTop();
  let tmp16 = !isChatLockedOpen;
  const tmp2Result7 = tmp2(isNavigationScreen[29]);
  const isForumChannelSearchActive = tmp2Result7.useIsForumChannelSearchActive(channelId);
  if (isChatLockedOpen) {
    tmp16 = isNavigationScreen;
  }
  if (tmp16) {
    tmp16 = !isForumChannelSearchActive;
  }
  StaticChannelRoute = tmp16;
  const items1 = [navigation, isNavigationScreen];
  onBackPress = obj3.useCallback(() => {
    const tmp = isNavigationScreen;
    if (tmp) {
      navigation.goBack();
    }
  }, items1);
  const items2 = [screenIndex];
  const items3 = [channelId];
  const tmp2Result8 = tmp2(isNavigationScreen[10]);
  stateFromStores = tmp2Result8.useStateFromStores(items2, () => {
    let channel = null;
    if (null != channelId) {
      channel = ChannelStore.getChannel(tmp);
    }
    return channel;
  }, items3);
  const tmp2Result9 = tmp2(isNavigationScreen[30]);
  const dMAppChannelApplicationId = tmp2Result9.useDMAppChannelApplicationId(stateFromStores);
  let id;
  const useIsDMAppChannelOpen = tmp2(tmp3[30]).useIsDMAppChannelOpen;
  tmp2(isNavigationScreen[30]);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const tmp22 = null != dMAppChannelApplicationId && useIsDMAppChannelOpen(id);
  let type;
  if (stateFromStores != null) {
    type = stateFromStores.type;
  }
  let tmp25 = type === navigation.GUILD_APP;
  if (!tmp25) {
    tmp25 = tmp22;
  }
  let tmp27 = null;
  const useDismissChannelSecondaryViewChatOnFrameDeepLink = tmp2(tmp3[31]).useDismissChannelSecondaryViewChatOnFrameDeepLink;
  tmp2(isNavigationScreen[31]);
  if (tmp25) {
    tmp27 = channelId;
  }
  const dismissChannelSecondaryViewChatOnFrameDeepLink = useDismissChannelSecondaryViewChatOnFrameDeepLink(tmp27);
  let id1;
  const useEffect = obj3.useEffect;
  if (stateFromStores != null) {
    id1 = stateFromStores.id;
  }
  const items4 = [id1, ];
  let type1;
  if (stateFromStores != null) {
    type1 = stateFromStores.type;
  }
  items4[1] = type1;
  const effect = useEffect(() => {
    const tmp = stateFromStores;
    let type;
    if (stateFromStores != null) {
      type = tmp.type;
    }
    let id = null;
    if (type === metroImportDefault.DM) {
      id = tmp.id;
    }
    return () => {
      if (null != id) {
        const obj = guildId(isNavigationScreen[30]);
        obj.closeDMAppChannel(tmp);
      }
    };
  }, items4);
  if (null != channelId) {
    if (null != guildId) {
      let tmp32;
      if (!isActive) {
        tmp32 = frame;
      } else {
        tmp32 = null;
      }
      function renderHeader(arg0) {
        let transparent;
        let obj = arg0;
        if (arg0 === undefined) {
          obj = {};
        }
        let flag = obj.measureNavigationTTI;
        if (flag === undefined) {
          flag = false;
        }
        let flag2 = obj.hideBottomBorder;
        if (flag2 === undefined) {
          flag2 = false;
        }
        let flag3 = obj.appChannelGradient;
        if (flag3 === undefined) {
          flag3 = false;
        }
        const obj2 = { channelId, frame: flag3 ? c14 : frame, guildId, isNavigationScreen, screenIndex, showCreateThread, isBackEnabled, onBackPress, measureNavigationTTI: flag, hideBottomBorder: flag2, backgroundStyle: transparent };
        const tmp = authStore2;
        const tmp2 = Header;
        if (flag3) {
          transparent = closure_6.transparent;
        } else {
          transparent = gradientTop;
        }
        return tmp(tmp2, obj2);
      }
      c14 = tmp32;
      if (channelId !== StaticChannelRoute.ROLE_SUBSCRIPTIONS) {
        if (!needSubscriptionToAccess) {
          if (channelId === StaticChannelRoute.GUILD_HOME) {
            const obj4 = { style: memo, children: items5 };
            items5 = [renderHeader(), ];
            let tmp61 = null;
            const obj5 = { style: contentContainer, children: items6 };
            if (canSeeOnboardingHome) {
              const obj6 = { guildId };
              tmp61 = onBackPress(tmp6(tmp3[36]), obj6);
            }
            items6 = [tmp61, onBackPress(channelId(tmp3[35]), {})];
            items5[1] = stateFromStores(showCreateThread, obj5);
            return stateFromStores(showCreateThread, obj4);
          } else if (channelId === StaticChannelRoute.MEMBER_SAFETY) {
            const obj7 = { style: tmp.container, children: items7 };
            items7 = [onBackPress(channelId(tmp3[33]), { absolute: true }), , ];
            const obj8 = { guildId };
            items7[1] = onBackPress(channelId(isNavigationScreen[37]), obj8);
            items7[2] = onBackPress(channelId(isNavigationScreen[35]), {});
            return stateFromStores(showCreateThread, obj7);
          } else if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
            const obj9 = { guildId, projectId: subRouteId, inline: true, onBack: tmp54 };
            tmp54 = undefined;
            const tmp52 = onBackPress;
            const tmp6Result = channelId(isNavigationScreen[38]);
            if (tmp16) {
              tmp54 = onBackPress;
            }
            if (subRouteId == null) {
              subRouteId = "";
            }
            const _HermesInternal = HermesInternal;
            return tmp52(tmp6Result, obj9, "" + guildId + ":" + subRouteId);
          } else if (showCreateThread) {
            const obj10 = { style: contentContainer, children: items8 };
            items8 = [renderHeader(), ];
            const obj11 = { channelId, screenIndex };
            items8[1] = onBackPress(tmp2(isNavigationScreen[39]).CreateThreadView, obj11);
            return stateFromStores(showCreateThread, obj10);
          } else {
            let tmp36Result;
            if (null != stateFromStores) {
              if (tmp25) {
                let fn;
                let fn2;
                let result = tmp22;
                if (result) {
                  const tmp2Result12 = tmp2(isNavigationScreen[30]);
                  result = tmp2Result12.isDMAppChannelOpenedFromPin(stateFromStores.id);
                }
                if (tmp22) {
                  let container2;
                  if (!result) {
                    fn = () => {
                      const obj = conjureDMAppChannel;
                      return obj.closeDMAppChannel(stateFromStores.id);
                    };
                  }
                  let container = memo;
                  const tmp43 = stateFromStores;
                  if (stateFromStores.type === navigation.GUILD_APP || tmp22) {
                    container = memo;
                    if (!isChatBesideChannelList) {
                      container = tmp.container;
                    }
                  }
                  let tmp45 = null;
                  const obj12 = { style: container, children: items9 };
                  if (null != gradientTop) {
                    tmp45 = null;
                    if (!(stateFromStores.type === navigation.GUILD_APP || tmp22)) {
                      const obj13 = { framed: null != tmp32 };
                      tmp45 = onBackPress(tmp6(tmp3[40]), obj13);
                    }
                  }
                  items9 = [tmp45, , ];
                  let renderHeaderResult = null;
                  if (!(stateFromStores.type === navigation.GUILD_APP || tmp22)) {
                    const obj14 = { hideBottomBorder: stateFromStores.type === navigation.GUILD_APP, appChannelGradient: null != gradientTop };
                    renderHeaderResult = renderHeader(obj14);
                  }
                  items9[1] = renderHeaderResult;
                  if (null != gradientTop) {
                    container2 = tmp.container;
                  } else {
                    container2 = contentContainer;
                  }
                  const obj15 = { style: container2, children: onBackPress(channelId(isNavigationScreen[41]), obj16) };
                  obj16 = { channel: stateFromStores, headerVisible: !(stateFromStores.type === navigation.GUILD_APP || tmp22), isActive, useBottomNavBar: stateFromStores.type === navigation.GUILD_APP || tmp22, minimizeAppChannel: fn, isNavigationScreen, screenIndex };
                  items9[2] = onBackPress(showCreateThread, obj15);
                  return tmp43(showCreateThread, obj12);
                }
                if (result) {
                  if (tmp16) {
                    if (isNavigationScreen) {
                      fn2 = () => {
                        const obj = conjureDMAppChannel;
                        obj.closeDMAppChannel(stateFromStores.id);
                        callback();
                      };
                    }
                    fn = fn2;
                  }
                }
                if (stateFromStores.type === navigation.GUILD_APP) {
                  if (tmp16) {
                    if (isNavigationScreen) {
                      fn2 = onBackPress;
                    }
                  }
                }
              }
            }
            const obj17 = { children: items10 };
            items10 = [renderHeader({ measureNavigationTTI: true }), ];
            const obj18 = { name: "chat_container", tracking: "include", style: contentContainer, children: onBackPress(channelId(isNavigationScreen[42]), obj19) };
            const NavTTIView = tmp2(tmp3[21]).NavTTIView;
            obj19 = { guildId, channelId, isActive, chatInputRef: ref, screenIndex };
            items10[1] = onBackPress(NavTTIView, obj18);
            const tmp37 = stateFromStores(c14, obj17);
            if (isSwipeToMemberListEnabled) {
              const obj20 = { style: memo, channelId, isNavigationTTIVisible, screenIndex, isBackEnabled: tmp16, children: tmp37 };
              tmp36Result = tmp36(tmp6(tmp3[43]), obj20);
            } else {
              const obj21 = {
                name: "channel_screen",
                navigationKey: channelId,
                definition: tmp2(isNavigationScreen[45]).CHANNEL_NAVIGATION_TTI,
                visibilityMode: "prerendered",
                isVisible: isNavigationTTIVisible,
                descendantTracking: "included",
                accessible: false,
                onAccessibilityEscape() {
                              const tmp = isBackEnabled;
                              if (tmp) {
                                navigation.goBack();
                              }
                            },
                style: memo,
                children: tmp37
              };
              const NavTTISurfaceProvider = tmp2(tmp3[44]).NavTTISurfaceProvider;
              tmp36Result = tmp36(NavTTISurfaceProvider, obj21);
            }
            return tmp36Result;
          }
        }
      }
      const obj22 = { style: memo, children: items11 };
      items11 = [renderHeader(), ];
      const obj23 = { style: contentContainer, children: items12 };
      items12 = [onBackPress(channelId(tmp3[33]), { absolute: true }), , ];
      const obj24 = { guildId, gatedChannelId: tmp68 };
      tmp68 = undefined;
      const tmp6Result2 = channelId(isNavigationScreen[34]);
      if (needSubscriptionToAccess) {
        tmp68 = channelId;
      }
      items12[1] = onBackPress(tmp6Result2, obj24);
      items12[2] = onBackPress(channelId(isNavigationScreen[35]), {});
      items11[1] = stateFromStores(showCreateThread, obj23);
      return stateFromStores(showCreateThread, obj22);
    }
  }
  const obj25 = { style: items13, children: onBackPress(EmptyState, obj26) };
  items13 = [memo, tmp.containerEmpty];
  obj26 = { title: intl.string(tmp2(isNavigationScreen[13]).t.ai6Lbr), body: intl2.string(tmp2(isNavigationScreen[13]).t["LTr+x9"]) };
  EmptyState = tmp2(tmp3[32]).EmptyState;
  intl = tmp2(tmp3[13]).intl;
  intl2 = tmp2(tmp3[13]).intl;
  return onBackPress(showCreateThread, obj25);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/channel/StandaloneChannelScreen.tsx");

export default memoResult;
