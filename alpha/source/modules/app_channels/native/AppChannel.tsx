// Module ID: 19991
// Function ID: 19992
// Name: AppChannel
// Dependencies: [32, 19, 17, 14941, 19992, 9311, 1071, 21, 575, 5398, 19669, 9302, 19993, 9303, 1114, 2030, 7519, 12294, 12284, 19994, 19672, 12321, 14940, 19671, 13064, 7906, 5966, 13068, 12319, 19997, 11049, 19998, 7836, 6122, 1419, 11328, 5940, 19668, 12325, 5917, 20001, 1662, 5937, 5943, 1715, 572, 9247, 5992, 7057, 10137, 20002, 12250, 5581, 14466, 9310, 7908, 14494, 15333, 8012, 15334, 20003, 12251, 2]
// Exports: default

// Module 19991 (AppChannel)
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import _mod1715 from "module_1715" /* 1715 */;
import useSystemKeyboardHeightDefault from "useSystemKeyboardHeight" /* 2030 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import spring_spring from "spring/spring" /* 5937 */;
import springPresets from "springPresets" /* 5943 */;
import transitionToChannel from "transitionToChannel" /* 5966 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import FastImageDefault from "FastImage" /* 6122 */;
import useSafeAreaInsetsKeyboardAwareDefault from "useSafeAreaInsetsKeyboardAware" /* 7519 */;
import ApplicationActionCreators from "ApplicationActionCreators" /* 7836 */;
import conjureDMAppChannel from "conjureDMAppChannel" /* 7908 */;
import MessageManagerDefault from "MessageManager" /* 9247 */;
import useIsUsingClientThemeDefault from "useIsUsingClientTheme" /* 9302 */;
import useActiveTheme from "useActiveTheme" /* 9303 */;
import openChannelSecondaryViewChat from "openChannelSecondaryViewChat" /* 9310 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 11049 */;
import ConjureAppIconTileDefault from "ConjureAppIconTile" /* 11328 */;
import useConjureChannelProjectDefault from "useConjureChannelProject" /* 14494 */;
import conjureHeaderOverlayBridge from "conjureHeaderOverlayBridge" /* 14940 */;
import useConjureProjectInteractiveTargetsDefault from "useConjureProjectInteractiveTargets" /* 15333 */;
import ConjureSurfaceOrderSheet from "ConjureSurfaceOrderSheet" /* 15334 */;
import InsetFrame from "InsetFrame" /* 19669 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19672 */;
import ConjureFrameUpdateStore from "ConjureFrameUpdateStore" /* 19992 */;
import FrameSurfaceState from "FrameSurfaceState" /* 19993 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 20003 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureAppChannelHeaderOverlayStore from "ConjureAppChannelHeaderOverlayStore" /* 14941 */;
import AppChannelInlineChatStore from "AppChannelInlineChatStore" /* 9311 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault, set;

let c10;
let c9;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_23;
let closure_24;
let closure_25;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let size;
let tmp3;
let unpackModuleId;
const _modDef1662 = tmp3(1662);
const StatusBarDefault = tmp3(10137);
const ChatViewDefault = tmp3(12250);
const AppChannelGradientDefault = tmp3(19668);
const useEdgeOnlySwipeExitDefault = tmp3(19671);
const ConjureChannelChatToastsDefault = tmp3(19998);
const ConjureAppChannelBottomBarDefault = tmp3(20001);
const ConjureAppChannelChatSheetDefault = tmp3(20002);
function AppChannelMessage(arg0) {
  let description;
  let heading;
  let str;
  ({ description, heading } = arg0);
  const obj = { heading, description, descriptionColor: str };
  str = "text-muted";
  const tmp = useIsUsingClientThemeDefault();
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp2 = sidebars;
  if (tmp) {
    str = "text-default";
  }
  return tmp2(FrameSurfaceExplanation, obj);
}
function AppChannelError() {
  let obj3;
  const obj = useActiveTheme;
  const isCustomThemeActive = obj.useIsCustomThemeActive();
  const intl = intl4.intl;
  const stringResult = intl.string(intl4.t.VquUff);
  const intl2 = intl4.intl;
  const stringResult1 = intl2.string(intl4.t["Sd9D/R"]);
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  const tmp4 = sidebars;
  if (isCustomThemeActive) {
    obj3 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
    const obj2 = { heading: stringResult, description: stringResult1, descriptionColor: "text-default" };
  } else {
    obj3 = { heading: stringResult, error: stringResult1 };
  }
  return tmp4(FrameSurfaceExplanation, obj3);
}
function OpenAppChannel(applicationId) {
  let activeViewKey;
  let channel;
  let frame;
  let headerVisible;
  let intl;
  let intl2;
  let intl3;
  let isNavigationScreen;
  let items4;
  let items5;
  let items6;
  let items7;
  let minimizeAppChannel;
  let num4;
  let onReorderViews;
  let onSelectView;
  let state;
  let surface;
  let tmp50;
  let tmp70Result;
  let viewTargets;
  applicationId = applicationId.applicationId;
  ({ channel, surface, headerVisible } = applicationId);
  if (headerVisible === undefined) {
    headerVisible = true;
  }
  let flag = applicationId.isActive;
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = applicationId.useBottomNavBar;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ isNavigationScreen, minimizeAppChannel } = applicationId);
  if (isNavigationScreen === undefined) {
    isNavigationScreen = true;
  }
  const viewId = applicationId.viewId;
  let num2;
  let closure_5;
  let id2;
  let iframeId;
  let id;
  let tmp = headerVisible;
  let tmp2 = viewId;
  ({ viewTargets, activeViewKey, onSelectView, onReorderViews } = applicationId);
  const tmp3 = headerVisible(viewId[15])();
  const insets = headerVisible(viewId[16])().insets;
  const top = insets.top;
  const bottom = insets.bottom;
  const useConnectedConjureAppsDockHeight = applicationId(viewId[17]).useConnectedConjureAppsDockHeight;
  const tmp5 = applicationId(viewId[17]);
  let obj = applicationId(viewId[18]);
  const connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj.useChannelDockHeight(), bottom, channel.id);
  const items = [viewId];
  const memo = num2.useMemo(() => {
    let tmp2;
    if (null != viewId) {
      tmp2 = { customId: tmp };
      const obj = { customId: tmp };
    }
    return tmp2;
  }, items);
  ({ frame, state } = headerVisible(viewId[19])({ applicationId, surface, launch: memo }));
  let id1;
  headerVisible(viewId[19])({ applicationId, surface, launch: memo });
  const tmp9 = closure_11;
  if (frame != null) {
    id1 = frame.id;
  }
  const tmp9Result = tmp9(id1);
  if (flag2) {
    flag2 = !headerVisible;
  }
  let mode;
  const tmp12 = iframeId;
  if (tmp9Result != null) {
    mode = tmp9Result.mode;
  }
  let tmp15 = channel.type === constants4.GUILD_APP;
  const tmp12Result = tmp12(mode);
  if (tmp15) {
    tmp15 = !flag2;
  }
  let num = 0;
  if (!flag2) {
    let bound = bottom;
    if (tmp15) {
      const _Math = Math;
      bound = Math.max(0, bottom - PX_20);
    }
    num = bound;
  }
  num2 = 0;
  if (connectedConjureAppsDockHeight <= 0) {
    num2 = num;
  }
  closure_5 = tmp19;
  let tmp20 = null;
  if (flag2 && !tmp12Result) {
    let backgroundColor;
    if (tmp9Result != null) {
      backgroundColor = tmp9Result.backgroundColor;
    }
    tmp20 = null;
    if (null != backgroundColor) {
      tmp20 = id(tmp9Result.backgroundColor, tmp9Result.tone);
    }
  }
  const tmp23 = closure_10(tmp20);
  let tmp24 = null;
  if (flag) {
    tmp24 = null;
    if (flag2) {
      let tone1;
      if (flag2 && !tmp12Result) {
        let tmp28 = null;
        if (null != tmp23) {
          let tmp30 = closure_9(tmp23, "auto");
          if (tmp30 == null) {
            tmp30 = null;
          }
          tmp28 = tmp30;
        }
        tone1 = tmp28;
      } else {
        let tone;
        if (tmp9Result != null) {
          tone = tmp9Result.tone;
        }
        if ("light" === tone) {
          tone1 = tmp9Result.tone;
        } else {
          let tone2;
          if (tmp9Result != null) {
            tone2 = tmp9Result.tone;
          }
          tone1 = null;
        }
      }
      tmp24 = tone1;
    }
  }
  let num3 = 0;
  const bound1 = Math.max(tmp3, connectedConjureAppsDockHeight);
  const tmp31 = closure_29;
  if (flag2 && !tmp12Result) {
    num3 = top;
  }
  const tmp31Result = tmp31(bound1, num3, tmp23);
  const items1 = [top, num2, headerVisible, flag2 && !tmp12Result];
  const memo1 = obj2.useMemo(() => {
    const rect = { top, bottom: num2, left: 0, right: 0 };
    let tmp2 = headerVisible;
    const tmp = getInlineFramePresentationDefault;
    if (!headerVisible) {
      tmp2 = closure_5;
    }
    return tmp(rect, tmp2);
  }, items1);
  tmp(tmp2[21])(applicationId, surface);
  id2 = null;
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    id2 = frame.id;
  }
  iframeId = null;
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    iframeId = frame.data.iframeId;
  }
  const items2 = [id2, iframeId];
  const effect = obj2.useEffect(() => {
    let tmp2 = null != id2;
    const tmp = id2;
    if (tmp2) {
      tmp2 = null != iframeId;
    }
    if (tmp2) {
      const obj = conjureHeaderOverlayBridge;
      const result = obj.queryConjureHeaderOverlay(tmp);
    }
  }, items2);
  let tmp40 = !flag2;
  const tmpResult = tmp(tmp2[23]);
  if (!flag2) {
    tmp40 = state === tmp4(tmp2[19]).FrameLifecycleState.Launched;
  }
  tmpResult(tmp40);
  let tmp43 = null;
  const tmpResult4 = tmp(tmp2[24]);
  if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
    tmp43 = applicationId;
  }
  tmpResult4(tmp43);
  const tmp4Result = applicationId(tmp2[25]);
  const isConjureChannelCandidate = tmp4Result.useIsConjureChannelCandidate(channel, "AppChannel");
  let id3;
  const tmp46 = closure_12;
  if (frame != null) {
    id3 = frame.id;
  }
  id = channel.id;
  const items3 = [id];
  const tmp46Result = tmp46(id3);
  const callback = obj2.useCallback((id) => {
    const obj = transitionToChannel;
    obj.transitionToMessage(id, id.id);
  }, items3);
  if (applicationId(tmp2[19]).FrameLifecycleState.Launched === state) {
    let tmp64Result;
    const obj3 = { frameId: frame.id, level: applicationId(tmp2[28]).FrameStackLevel.WithinAppContent, presentation: memo1 };
    const tmpResult5 = tmp(tmp2[27]);
    const tmp62 = closure_23(tmpResult5, obj3);
    let tmp60Result = null;
    if (tmp46Result) {
      let framedUpdateBar;
      const ConjureFrameUpdateBarContent = tmp4(tmp2[29]).ConjureFrameUpdateBarContent;
      if (flag2) {
        framedUpdateBar = { top };
        const obj4 = { top };
      } else if (tmp15) {
        framedUpdateBar = tmp31Result.framedUpdateBar;
      }
      const obj5 = {
        style: framedUpdateBar,
        onReload() {
              const obj = ConjurePreviewActionCreators;
              return obj.reloadConjureAppFrames(applicationId, { refresh: true });
            }
      };
      tmp60Result = tmp60(ConjureFrameUpdateBarContent, obj5);
    }
    if (flag2) {
      const obj6 = { children: items4 };
      items4 = [tmp62, tmp60Result];
      tmp64Result = tmp64(closure_24, obj6);
    } else if (tmp15) {
      const obj7 = { style: tmp31Result.frameStage, children: items5 };
      items5 = [tmp60Result, ];
      const obj8 = { children: tmp62 };
      items5[1] = closure_23(applicationId(tmp2[10]).InsetFrameCard, obj8);
      tmp64Result = tmp64(id2, obj7);
    } else {
      const obj9 = { children: items6 };
      items6 = [tmp62, tmp60Result];
      tmp64Result = tmp64(closure_24, obj9);
    }
    tmp50 = tmp64Result;
  } else if (applicationId(tmp2[19]).FrameLifecycleState.RenderingElsewhere === state) {
    const obj10 = { description: intl3.string(applicationId(tmp2[14]).t["2KIDX+"]) };
    intl3 = tmp4(tmp2[14]).intl;
    tmp50 = closure_23(AppChannelMessage, obj10);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.NoApplication === state) {
    const obj11 = { description: intl2.string(applicationId(tmp2[14]).t.izggZO) };
    intl2 = tmp4(tmp2[14]).intl;
    tmp50 = closure_23(AppChannelMessage, obj11);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.DoesNotSupportSurface === state) {
    const obj12 = { description: intl.string(applicationId(tmp2[14]).t["iUWcU/"]) };
    intl = tmp4(tmp2[14]).intl;
    tmp50 = closure_23(AppChannelMessage, obj12);
  } else if (applicationId(tmp2[19]).FrameLifecycleState.Error === state) {
    tmp50 = closure_23(AppChannelError, {});
  } else if (applicationId(tmp2[19]).FrameLifecycleState.AwaitingLaunch === state) {
    tmp50 = closure_23(tmp4(tmp2[12]).FrameSurfaceLoading, {});
  }
  if (flag2) {
    const obj13 = { channel, frame, frameId: id2, iframeId, isActive: flag, padTop: flag2 && !tmp12Result, topSpacerBg: tmp23, statusBarTheme: tmp24, minimizeAppChannel, isNavigationScreen, viewTargets, activeViewKey, onSelectView, onReorderViews, edgeSwipeOnlyActive: state === applicationId(tmp2[19]).FrameLifecycleState.Launched, showChatToasts: state === applicationId(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate, onOpenChatFromToast: callback, children: tmp50 };
    state === applicationId(tmp2[19]).FrameLifecycleState.Launched && isConjureChannelCandidate;
    tmp70Result = closure_23(AppChannelBottomBarShell, obj13);
  } else {
    tmp70Result = tmp50;
    if (state === applicationId(tmp2[19]).FrameLifecycleState.Launched) {
      const obj14 = { style: tmp31Result.container, children: items7 };
      items7 = [tmp50, ];
      let tmp73Result = null;
      const tmp70 = closure_25;
      const tmp71 = id2;
      if (isConjureChannelCandidate) {
        const obj15 = { channelId: id, topInset: num4, onOpenChat: callback };
        num4 = 0;
        const tmp73 = closure_23;
        const tmpResult6 = tmp(tmp2[31]);
        if (!headerVisible) {
          num4 = top;
        }
        tmp73Result = tmp73(tmpResult6, obj15);
      }
      items7[1] = tmp73Result;
      tmp70Result = tmp70(tmp71, obj14);
    }
  }
  return tmp70Result;
}
function ClosedAppChannel(arg0) {
  let Button;
  let applicationId;
  let intl;
  let name;
  let obj15;
  let obj4;
  let obj5;
  let obj8;
  let onLaunch;
  let tmp4Result;
  ({ applicationId, onLaunch } = arg0);
  const tmp = closure_28();
  const obj = ApplicationActionCreators;
  const data = obj.useApplication(applicationId).data;
  let icon;
  const FrameSurfaceExplanation = FrameSurfaceState.FrameSurfaceExplanation;
  if (data != null) {
    icon = data.icon;
  }
  if (null != icon) {
    const obj2 = { source: obj5.getApplicationIconSource(obj4), style: tmp.icon };
    obj4 = { id: null, icon: null, size: 64 };
    ({ id: obj6.id, icon: obj6.icon } = data);
    const tmp11 = FastImageDefault;
    obj5 = AvatarUtilsDefault;
    tmp4Result = tmp4(tmp11, obj2);
  } else {
    let conjureProjectId;
    if (data != null) {
      conjureProjectId = data.conjureProjectId;
    }
    tmp4Result = null;
    if (null != conjureProjectId) {
      const obj7 = { style: tmp.icon, children: sidebars(ConjureAppIconTileDefault, obj8) };
      obj8 = { applicationId: null, name: null, size: 64 };
      ({ id: obj3.applicationId, name: obj3.name } = data);
      tmp4Result = tmp4(metroRequire, obj7);
    }
  }
  const obj14 = { icon: tmp4Result, heading: name, action: sidebars(Button, obj15) };
  name = undefined;
  if (data != null) {
    name = data.name;
  }
  obj15 = { text: intl.string(intl4.t.PPYvuv), onPress: onLaunch };
  Button = tmp2(5940).Button;
  intl = tmp2(1114).intl;
  return sidebars(FrameSurfaceExplanation, obj14);
}
function AppChannelBottomBarShell(channel) {
  let View;
  let View2;
  let activeViewKey;
  let backdropStyle;
  let bottom;
  let bottomBarStyle;
  let cardStyle;
  let closure_1;
  let closure_4;
  let current;
  let edgeSwipeOnlyActive;
  let frame;
  let frameId;
  let iframeId;
  let isNavigationScreen;
  let items10;
  let items12;
  let items14;
  let items9;
  let minimizeAppChannel;
  let num4;
  let num5;
  let obj10;
  let obj11;
  let obj14;
  let obj17;
  let onCardLayout;
  let onReorderViews;
  let onSelectView;
  let str3;
  let tmp35;
  let tmp36;
  let tmp3Result7;
  let tmp50Result10;
  let tmp52;
  let tmp53;
  let toastsStyle;
  let top;
  let viewTargets;
  let viewportStyle;
  const f123077 = () => closure_7 + bottomBarDefaultHeight + bound;
  channel = channel.channel;
  let flag = channel.isActive;
  ({ frame, frameId, iframeId } = channel);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = channel.padTop;
  if (flag2 === undefined) {
    flag2 = true;
  }
  let topSpacerBg = channel.topSpacerBg;
  if (topSpacerBg === undefined) {
    topSpacerBg = null;
  }
  let statusBarTheme = channel.statusBarTheme;
  if (statusBarTheme === undefined) {
    statusBarTheme = null;
  }
  ({ edgeSwipeOnlyActive, minimizeAppChannel, isNavigationScreen, viewTargets, activeViewKey, onSelectView, onReorderViews } = channel);
  if (edgeSwipeOnlyActive === undefined) {
    edgeSwipeOnlyActive = false;
  }
  let flag3 = channel.showChatToasts;
  if (flag3 === undefined) {
    flag3 = false;
  }
  const onOpenChatFromToast = channel.onOpenChatFromToast;
  importDefault = undefined;
  dependencyMap = undefined;
  let first;
  react = undefined;
  let ref;
  let bound;
  let closure_7;
  let bottomBarDefaultHeight;
  let sharedValue;
  let onCloseSettled;
  let ref2;
  let callback1;
  let callback4;
  const tmp3 = importDefault;
  let tmp4 = dependencyMap;
  const children = channel.children;
  const tmp5 = useSystemKeyboardHeightDefault();
  ({ top, bottom } = useSafeAreaInsetsKeyboardAwareDefault().insets);
  const tmp6 = channel;
  const useConnectedConjureAppsDockHeight = channel(12294).useConnectedConjureAppsDockHeight;
  const tmp7 = channel(12294);
  let obj = channel(12284);
  const connectedConjureAppsDockHeight = useConnectedConjureAppsDockHeight(obj.useChannelDockHeight(), bottom, channel.id);
  let num = 0;
  const tmp9 = closure_29;
  if (flag2) {
    num = top;
  }
  const tmp9Result = tmp9(0, num, topSpacerBg);
  let tmp11 = null;
  if (useIsUsingClientThemeDefault()) {
    tmp11 = closure_23(AppChannelGradientDefault, {});
  }
  let obj2 = react;
  ref = react.useRef(null);
  const ref1 = react.useRef(null);
  importDefault = tmp15;
  const tmp6Result = tmp6(12325);
  const appChannelZoomTransitionStyles = tmp6Result.useAppChannelZoomTransitionStyles(channel.id, tmp15, frame);
  let zoomEnabled = appChannelZoomTransitionStyles.zoomEnabled;
  ({ onCardLayout, backdropStyle, cardStyle, viewportStyle, bottomBarStyle, toastsStyle } = appChannelZoomTransitionStyles);
  const tmp17 = closure_17(channel.id);
  dependencyMap = tmp17;
  const tmp19 = first(react.useState(() => current), 2);
  first = tmp19[0];
  react = tmp21;
  const tmp22 = first(react.useState(channel.id), 2);
  if (tmp22[0] !== channel.id) {
    tmp23(channel.id);
    tmp19[1](tmp17);
  } else {
    const tmp24 = tmp17 && !first;
    if (tmp24) {
      tmp19[1](true);
    }
  }
  ref = obj2.useRef(tmp17);
  let items = [tmp17];
  const layoutEffect = obj2.useLayoutEffect(() => {
    ref.current = current;
  }, items);
  if (!tmp17) {
    const _Math = Math;
    bound = Math.max(tmp5, connectedConjureAppsDockHeight);
  } else {
    bound = connectedConjureAppsDockHeight;
  }
  const tmp6Result6 = tmp6(5917);
  const token = tmp6Result6.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_MARGIN_TOP);
  const tmp6Result7 = tmp6(5917);
  closure_7 = token + tmp6Result7.useToken(nativeDefault.modules.mobile.SHEET_HANDLE_HEIGHT) + token;
  let num2 = 0;
  const getBottomBarDefaultHeight = tmp6(20001).getBottomBarDefaultHeight;
  tmp6(20001);
  if (bound <= 0) {
    num2 = bottom;
  }
  bottomBarDefaultHeight = getBottomBarDefaultHeight(num2);
  [tmp35, tmp36] = first(obj2.useState(f123077), 2);
  first(obj2.useState(f123077), 2);
  let num3 = 0;
  const useSharedValue = tmp6(1662).useSharedValue;
  tmp6(1662);
  if (tmp17) {
    num3 = 1;
  }
  sharedValue = useSharedValue(num3);
  onCloseSettled = obj2.useCallback(() => {
    if (!ref.current) {
      closure_4(false);
    }
  }, []);
  let items1 = [tmp17, onCloseSettled, sharedValue];
  const effect = obj2.useEffect(() => {
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let num = 0;
    if (current) {
      num = 1;
    }
    let tmp = sharedValue;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    const springStandard = springPresets.springStandard;
    const items = [closure_34, num, _mod1715.scheduleOnRN, callback];
    let c0;
    let c1;
    let c2;
    [tmp3, tmp4, tmp5, tmp6] = items;
    class AppChannelTsx1 {
      constructor(arg0) {
        tmp = true === arg0;
        if (tmp) {
          tmp2 = closure_0;
          num = 0;
          tmp = 0 === closure_0;
        }
        if (tmp) {
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp4, tmp5, tmp6];
    AppChannelTsx1.__closure = items1;
    AppChannelTsx1.__workletHash = 6542212000255;
    AppChannelTsx1.__initData = tmp3;
    const result = set(withSpring(num, springStandard, "respect-motion-settings", AppChannelTsx1));
  }, items1);
  ref2 = obj2.useRef(null);
  const items2 = [channel.id, tmp17, tmp15];
  const effect1 = obj2.useEffect(() => {
    let obj3;
    const tmp = closure_1;
    if (tmp) {
      const tmp2 = current;
      if (tmp2) {
        if (ref2.current !== channel.id) {
          tmp3.current = channel.id;
          const obj2 = { type: "TRY_ACK", location: obj3, channelId: channel.id };
          obj3 = { section: constants3.CHANNEL, object: constants2.ACK_CHANNEL_SELECT_SAME_CHANNEL_DISPATCH, objectType: constants.ACK_AUTOMATIC };
          const obj = DispatcherDefault;
          obj.dispatch(obj2);
        }
      }
    }
    ref2.current = null;
  }, items2);
  const items3 = [, ];
  ({ guild_id: arr4[0], id: arr4[1] } = channel);
  callback1 = obj2.useCallback(() => {
    let guild_id = null;
    const fetchMessages = MessageManagerDefault.fetchMessages;
    MessageManagerDefault;
    if (channel.guild_id !== authStore5) {
      guild_id = tmp2.guild_id;
    }
    const obj = { guildId: guild_id, channelId: channel.id };
    const messages = fetchMessages(obj);
  }, items3);
  const items4 = [first, callback1];
  const items5 = [channel.id, callback1];
  const callback2 = obj2.useCallback(() => {
    if (!ref.current) {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
    }
    const tmp4 = first;
    if (!tmp4) {
      closure_4(true);
      callback1();
    }
  }, items4);
  const items6 = [channel.id, first, callback1];
  const callback3 = obj2.useCallback(() => {
    const obj = ChatInputUtils;
    obj.dismissKeyboard();
    callback1();
    closure_15(channel.id);
  }, items5);
  callback4 = obj2.useCallback((arg0) => {
    const tmp = arg0;
    if (tmp) {
      const tmp8 = first;
      if (!tmp8) {
        closure_4(true);
        callback1();
      }
      closure_15(channel.id);
    } else {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
      map1(channel.id);
    }
  }, items6);
  const items7 = [tmp17, callback4];
  const callback5 = obj2.useCallback(() => {
    let flag = current;
    if (flag) {
      callback4(false);
      flag = true;
    }
    return flag;
  }, items7);
  const tmp6Result10 = tmp6(7057);
  tmp6Result10.useNavigatorBackPressHandler(callback5);
  const tmp3Result = useEdgeOnlySwipeExitDefault;
  if (!edgeSwipeOnlyActive) {
    edgeSwipeOnlyActive = tmp17;
  }
  tmp3Result(edgeSwipeOnlyActive);
  let obj3 = { channel, frameId, iframeId, safeAreaTop: num4, safeAreaBottom: num5, onMinimize: minimizeAppChannel, onOpenChat: tmp52, chatButtonRef: tmp53, isNavigationScreen, viewTargets, activeViewKey, onSelectView, onReorderViews };
  num4 = 0;
  const tmp3Result5 = ConjureAppChannelBottomBarDefault;
  if (!flag2) {
    num4 = top;
  }
  num5 = 0;
  if (bound <= 0) {
    num5 = bottom;
  }
  tmp52 = undefined;
  if (channel.type === constants4.GUILD_APP) {
    tmp52 = callback3;
  }
  tmp53 = undefined;
  if (channel.type === constants4.GUILD_APP) {
    tmp53 = ref1;
  }
  const tmp50Result = closure_23(tmp3Result5, obj3);
  const items8 = [tmp9Result.container, !zoomEnabled && tmp9Result.bottomBarContainer, ];
  let tmp57 = null;
  if (channel.type !== constants4.GUILD_APP) {
    tmp57 = { paddingBottom: bound };
    const obj4 = { paddingBottom: bound };
  }
  const obj5 = { style: items8, children: items10 };
  items8[2] = tmp57;
  let tmp50Result7 = null;
  if (zoomEnabled) {
    const obj6 = { pointerEvents: "none", style: items9 };
    items9 = [tmp9Result.backdrop, backdropStyle];
    tmp50Result7 = tmp50(_modDef1662.View, obj6);
  }
  items10 = [tmp50Result7, , , , ];
  let tmp50Result8 = null;
  if (null != statusBarTheme) {
    let str = "light-content";
    const tmp3Result6 = StatusBarDefault;
    if ("light" === statusBarTheme) {
      str = "dark-content";
    }
    const obj7 = { barStyle: str };
    tmp50Result8 = tmp50(tmp3Result6, obj7);
  }
  items10[1] = tmp50Result8;
  const items11 = [tmp9Result.appStage, ];
  let tmp61 = null;
  if (channel.type === constants4.GUILD_APP) {
    tmp61 = { paddingBottom: tmp35 };
    const obj8 = { paddingBottom: tmp35 };
  }
  items11[1] = tmp61;
  const obj9 = { style: items11, accessibilityElementsHidden: channel.type === constants4.GUILD_APP && tmp17, importantForAccessibility: str3, children: closure_23(View, obj10) };
  str3 = "auto";
  if (channel.type === constants4.GUILD_APP) {
    str3 = "auto";
    if (tmp17) {
      str3 = "no-hide-descendants";
    }
  }
  let tmp62;
  View = _modDef1662.View;
  if (zoomEnabled) {
    tmp62 = onCardLayout;
  }
  obj10 = { onLayout: tmp62, style: items12, children: closure_25(View2, obj11) };
  items12 = [tmp9Result.fullBleedCardShadow, zoomEnabled && cardStyle];
  const items13 = [tmp9Result.fullBleedViewport, ];
  let tmp63 = zoomEnabled;
  View2 = _modDef1662.View;
  if (zoomEnabled) {
    tmp63 = viewportStyle;
  }
  obj11 = { style: items13, children: items14 };
  items13[1] = tmp63;
  let tmp50Result9 = null;
  if (flag2) {
    const obj12 = { style: tmp9Result.topSpacer };
    tmp50Result9 = tmp50(tmp56, obj12);
  }
  items14 = [tmp50Result9, children];
  items10[2] = closure_23(bound, obj9);
  let tmp50Result11 = tmp50Result;
  if (channel.type === constants4.GUILD_APP) {
    const items15 = [tmp9Result.chatSheetWrap, ];
    let tmp66 = zoomEnabled;
    const View3 = _modDef1662.View;
    if (zoomEnabled) {
      tmp66 = bottomBarStyle;
    }
    items15[1] = tmp66;
    const obj13 = { pointerEvents: "box-none", style: items15, children: closure_23(tmp3Result7, obj14) };
    obj14 = { progress: sharedValue, open: tmp17, top: top + PX_16, initialBarHeight: bottomBarDefaultHeight, restingBottomOffset: bound, themeGradient: tmp11, returnFocusRef: ref1, onOpenChange: callback4, onDragStart: callback2, onCloseSettled, onRestingHeightChange: tmp36, bar: tmp50Result, children: tmp50Result10 };
    tmp50Result10 = null;
    tmp3Result7 = ConjureAppChannelChatSheetDefault;
    if (first) {
      const obj15 = { guildId: null, channelId: null, isActive: flag, chatInputRef: ref, screenIndex: "channel-secondary-view-chat" };
      ({ guild_id: obj19.guildId, id: obj19.channelId } = channel);
      const tmp3Result8 = ChatViewDefault;
      if (flag) {
        flag = tmp17;
      }
      tmp50Result10 = tmp50(tmp3Result8, obj15);
    }
    tmp50Result11 = tmp50(View3, obj13);
  }
  items10[3] = tmp50Result11;
  let tmp50Result12 = null;
  if (flag3) {
    tmp50Result12 = null;
    if (!tmp17) {
      tmp50Result12 = null;
      if (null != onOpenChatFromToast) {
        const items16 = [tmp9Result.toastsLayer, ];
        const View4 = _modDef1662.View;
        if (zoomEnabled) {
          zoomEnabled = toastsStyle;
        }
        items16[1] = zoomEnabled;
        const obj16 = { pointerEvents: "box-none", style: items16, children: closure_23(ConjureChannelChatToastsDefault, obj17) };
        obj17 = { channelId: channel.id, topInset: top, onOpenChat: onOpenChatFromToast };
        tmp50Result12 = tmp50(View4, obj16);
      }
    }
  }
  items10[4] = tmp50Result12;
  return closure_25(bound, obj5);
}
function AppChannel(headerVisible) {
  let applicationId;
  let channel;
  ({ applicationId, channel } = headerVisible);
  headerVisible = headerVisible.headerVisible;
  let tmp = undefined === headerVisible || headerVisible;
  const isActive = headerVisible.isActive;
  let tmp2 = undefined === isActive || isActive;
  const useBottomNavBar = headerVisible.useBottomNavBar;
  const viewId = headerVisible.viewId;
  const items = [, , ];
  const tmp3 = undefined !== useBottomNavBar && useBottomNavBar;
  ({ id: arr[0], guild_id: arr[1] } = channel);
  items[2] = viewId;
  const memo = react.useMemo(() => {
    let tmp2 = null;
    const obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: channel.id, guildId: channel.guild_id };
    if (null != viewId) {
      tmp2 = { instanceKey: tmp };
      const obj2 = { instanceKey: tmp };
    }
    const merged = Object.assign(tmp2);
    return obj;
  }, items);
  let obj = {
    applicationId,
    surface: memo,
    shouldStartClosed() {
      let tmp2 = gesture(channel.id);
      const tmp = channel;
      if (!tmp2) {
        const obj = openChannelSecondaryViewChat;
        tmp2 = -1 !== obj.getChannelSecondaryViewChatIndex(tmp.id);
      }
      return tmp2;
    },
    isActive: tmp2
  };
  const tmp5 = viewId(14466)(obj);
  if (tmp5.isClosed) {
    let obj2 = { applicationId, onLaunch: tmp6 };
    const tmp7Result = closure_23(ClosedAppChannel, obj2);
    let tmp7Result2 = tmp7Result;
    if (tmp3) {
      tmp7Result2 = tmp7Result;
      if (!tmp) {
        const obj3 = { channel, isActive: tmp2, minimizeAppChannel: null, isNavigationScreen: null, viewTargets: null, activeViewKey: null, onSelectView: null, onReorderViews: null, children: tmp7Result };
        ({ minimizeAppChannel: obj4.minimizeAppChannel, isNavigationScreen: obj4.isNavigationScreen, viewTargets: obj4.viewTargets, activeViewKey: obj4.activeViewKey, onSelectView: obj4.onSelectView, onReorderViews: obj4.onReorderViews } = headerVisible);
        tmp7Result2 = tmp7(AppChannelBottomBarShell, obj3);
      }
    }
    return tmp7Result2;
  } else {
    const obj7 = { surface: memo };
    let merged = Object.assign(headerVisible);
    return closure_23(OpenAppChannel, obj7);
  }
}
let react = react_mod;
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ isFloatingHeaderOverlayMode: metroImportDefault, resolveHeaderOverlaySurface: metroImportAll, resolveHeaderOverlayTheme: c9, resolveNativeHeaderColor: c10, useConjureHeaderOverlay: unpackModuleId } = ConjureAppChannelHeaderOverlayStore);
let closure_12 = ConjureFrameUpdateStore.useConjureFrameUpdateAvailable;
({ closeAppChannelInlineChat: map1, isAppChannelInlineChatOpen: closure_14, openAppChannelInlineChat: closure_15, useAppChannelInlineChatOwner: closure_16, useIsAppChannelInlineChatOpen: closure_17 } = AppChannelInlineChatStore);
({ AnalyticsObjectTypes: closure_18, AnalyticsObjects: closure_19, AnalyticsSections: closure_20, ChannelTypes: closure_21, ME: closure_22 } = Constants);
({ jsx: closure_23, Fragment: closure_24, jsxs: closure_25 } = Fragment);
const PX_20 = nativeDefault.space.PX_20;
const PX_16 = nativeDefault.space.PX_16;
let createStyles = createStyles_mod;
let obj = { icon: size };
size = { width: 64, height: 64, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
let closure_28 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_29 = createStyles.createStyles((paddingBottom, height, arg2) => {
  let obj10;
  let obj2;
  let obj4;
  let obj5;
  let obj6;
  let obj7;
  let obj8;
  let BACKGROUND_BASE_LOWEST = arg2;
  const obj = { container: obj2, bottomBarContainer: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, appStage: { flex: 1, zIndex: 1 }, backdrop: obj4, chatSheetWrap: obj5, toastsLayer: obj6, topSpacer: obj7, fullBleedCardShadow: obj8, fullBleedViewport: { flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl - 1, borderBottomRightRadius: nativeDefault.radii.xl - 1, overflow: "hidden" }, frameStage: obj10, framedUpdateBar: { position: "relative", borderRadius: nativeDefault.radii.lg } };
  obj2 = { flex: 1, paddingBottom };
  obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  obj5 = { zIndex: 2 };
  const merged1 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj6 = { zIndex: 10 };
  const merged2 = Object.assign(hasOwnProperty.absoluteFillObject);
  obj7 = { height, backgroundColor: BACKGROUND_BASE_LOWEST };
  if (arg2 == null) {
    BACKGROUND_BASE_LOWEST = tmp(575).colors.BACKGROUND_BASE_LOWEST;
  }
  obj8 = { flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl, borderBottomRightRadius: nativeDefault.radii.xl, borderBottomWidth: 1, borderLeftWidth: 1, borderRightWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged3 = Object.assign(tmp(575).shadows.SHADOW_HIGH);
  obj10 = { paddingTop: nativeDefault.space.PX_0, paddingBottom: PX_20, gap: nativeDefault.space.PX_8 };
  ({ flex: 1, borderBottomLeftRadius: nativeDefault.radii.xl - 1, borderBottomRightRadius: nativeDefault.radii.xl - 1, overflow: "hidden" });
  const merged4 = Object.assign(InsetFrame.insetFrameStage);
  ({ position: "relative", borderRadius: nativeDefault.radii.lg });
  return obj;
});
let closure_34 = { code: "(function AppChannelTsx1(finished){let[targetProgress,scheduleOnRN,handleCloseSettled]=this.__closure;if(finished===true&&targetProgress===0){scheduleOnRN(handleCloseSettled);}})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/app_channels/native/AppChannel.tsx");

export default function ConnectedAppChannel(channel) {
  let canReorder;
  let closure_1;
  let closure_2;
  let fn;
  let frameTargets;
  let intl;
  let intl2;
  let isActive;
  let isNavigationScreen;
  let minimizeAppChannel;
  let tmp22;
  let tmp23;
  let tmp30;
  let tmp31;
  let tmp39;
  let tmp40;
  let useBottomNavBar;
  channel = channel.channel;
  let flag = channel.headerVisible;
  if (flag === undefined) {
    flag = true;
  }
  ({ isActive, useBottomNavBar } = channel);
  if (useBottomNavBar === undefined) {
    useBottomNavBar = false;
  }
  ({ minimizeAppChannel, isNavigationScreen } = channel);
  importDefault = undefined;
  dependencyMap = undefined;
  let tmp = channel;
  const screenIndex = channel.screenIndex;
  let obj = channel(7908);
  let application_id = channel.application_id;
  if (application_id == null) {
    application_id = obj.useDMAppChannelApplicationId(channel);
  }
  importDefault = tmp3;
  let tmp6 = null;
  const tmp5 = useConjureChannelProjectDefault;
  if (channel.type === constants4.DM) {
    tmp6 = channel;
  }
  const tmp5Result = tmp5(tmp6);
  dependencyMap = tmp5Result;
  ({ frameTargets, canReorder } = useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === constants4.DM }));
  useConjureProjectInteractiveTargetsDefault(tmp5Result, { connect: channel.type === constants4.DM });
  tmp(7908);
  if (channel.type === constants4.DM) {
    let id = channel.id;
  }
  let activeFrameTarget = null;
  if (channel.type === constants4.DM) {
    const tmpResult5 = tmp(15333);
    activeFrameTarget = tmpResult5.resolveActiveFrameTarget(frameTargets, null, tmp10);
  }
  let previewTargetKeyResult = null;
  if (null != activeFrameTarget) {
    const tmpResult6 = tmp(8012);
    previewTargetKeyResult = tmpResult6.previewTargetKey(activeFrameTarget);
  }
  let id1;
  if (activeFrameTarget != null) {
    let view = activeFrameTarget.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    let appChannel;
    if (activeFrameTarget != null) {
      appChannel = activeFrameTarget.appChannel;
    }
    id1 = appChannel;
  }
  const items = [channel.id, tmp3];
  const callback = react.useCallback((view) => {
    const tmp = closure_1;
    if (tmp) {
      view = view.view;
      let id1;
      const setDMAppChannelViewId = conjureDMAppChannel.setDMAppChannelViewId;
      const id = channel.id;
      conjureDMAppChannel;
      if (view != null) {
        id1 = view.id;
      }
      if (id1 == null) {
        id1 = view.appChannel;
      }
      const result = setDMAppChannelViewId(id, id1);
    }
  }, items);
  if (channel.type === constants4.DM) {
    if (null != tmp5Result) {
      if (canReorder) {
        fn = () => {
          const obj = ConjureSurfaceOrderSheet;
          return obj.openConjureSurfaceOrderSheet(closure_2);
        };
      }
    }
  }
  let flag2 = isActive;
  const id2 = channel.id;
  const tmp16 = closure_16;
  if (isActive == null) {
    flag2 = true;
  }
  tmp16(id2, flag2, tmp(5992).dismissKeyboard);
  useChannelAppFrameTeardownDefault(channel);
  const tmpResult7 = tmp(12251);
  const channelContentGate = tmpResult7.useChannelContentGate(channel.guild_id, channel);
  if (null != channelContentGate) {
    let tmp35;
    const tmpResult8 = tmp(12251);
    let result = tmpResult8.renderChannelContentGate(channelContentGate);
    if (null != result) {
      let tmp37Result = result;
      if (useBottomNavBar) {
        tmp37Result = result;
        if (!flag) {
          const obj2 = { channel, isActive, minimizeAppChannel, isNavigationScreen, viewTargets: tmp39, activeViewKey: previewTargetKeyResult, onSelectView: tmp40, onReorderViews: fn, children: result };
          tmp39 = undefined;
          const tmp37 = closure_23;
          const tmp38 = AppChannelBottomBarShell;
          if (channel.type === constants4.DM) {
            tmp39 = frameTargets;
          }
          tmp40 = undefined;
          if (channel.type === constants4.DM) {
            tmp40 = callback;
          }
          tmp37Result = tmp37(tmp38, obj2);
        }
      }
      tmp35 = tmp37Result;
    } else {
      tmp35 = closure_23(closure_6, {});
    }
    return tmp35;
  } else {
    let tmp20Result;
    if (null == application_id) {
      const obj3 = { heading: intl.string(tmp(1114).t.tU5fiM), description: intl2.string(tmp(1114).t.E94mJf) };
      intl = tmp(1114).intl;
      intl2 = tmp(1114).intl;
      const tmp27 = closure_23(AppChannelMessage, obj3);
      let tmp25Result = tmp27;
      const tmp25 = closure_23;
      if (useBottomNavBar) {
        tmp25Result = tmp27;
        if (!flag) {
          const obj4 = { channel, isActive, minimizeAppChannel, isNavigationScreen, viewTargets: tmp30, activeViewKey: previewTargetKeyResult, onSelectView: tmp31, onReorderViews: fn, children: tmp27 };
          tmp30 = undefined;
          const tmp29 = AppChannelBottomBarShell;
          if (channel.type === constants4.DM) {
            tmp30 = frameTargets;
          }
          tmp31 = undefined;
          if (channel.type === constants4.DM) {
            tmp31 = callback;
          }
          tmp25Result = tmp25(tmp29, obj4);
        }
      }
      tmp20Result = tmp25Result;
    } else {
      const obj5 = { applicationId: application_id, channel, headerVisible: flag, isActive, useBottomNavBar, minimizeAppChannel, isNavigationScreen, screenIndex, viewId: id1, viewTargets: tmp22, activeViewKey: previewTargetKeyResult, onSelectView: tmp23, onReorderViews: fn };
      tmp22 = undefined;
      const tmp20 = closure_23;
      const tmp21 = AppChannel;
      if (channel.type === constants4.DM) {
        tmp22 = frameTargets;
      }
      tmp23 = undefined;
      if (channel.type === constants4.DM) {
        tmp23 = callback;
      }
      tmp20Result = tmp20(tmp21, obj5);
    }
    return tmp20Result;
  }
};
