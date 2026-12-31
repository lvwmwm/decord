// Module ID: 12283
// Function ID: 12284
// Name: ConjureConnectedAppsDock
// Dependencies: [19, 17, 5579, 12284, 5302, 5256, 5580, 12286, 21, 575, 5398, 11324, 5581, 5588, 12282, 12287, 504, 12311, 12313, 5917, 7841, 12314, 1419, 12320, 12321, 1114, 4499, 6122, 11326, 5926, 8273, 7107, 12304, 12324, 5549, 1637, 12273, 12326, 12328, 12332, 7160, 2]
// Exports: useConnectedConjureAppsDockHeight

// Module 12283 (ConjureConnectedAppsDock)
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5549 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5588 */;
import useToken from "useToken" /* 5917 */;
import useKeyboardIsOpenDefault from "useKeyboardIsOpen" /* 7160 */;
import VoicePanelDockLayout from "VoicePanelDockLayout" /* 12273 */;
import MainTabsNavigatorPanelContextDefault from "MainTabsNavigatorPanelContext" /* 12282 */;
import QuestDockConstants from "QuestDockConstants" /* 12286 */;
import conjureConnectedAppFrames from "conjureConnectedAppFrames" /* 12287 */;
import closeFrameDefault from "closeFrame" /* 12304 */;
import useIsDockCoveredByActivityDefault from "useIsDockCoveredByActivity" /* 12311 */;
import AppChannelTransition from "AppChannelTransition" /* 12314 */;
import useDrawerWidth from "useDrawerWidth" /* 12324 */;
import useYouBarTotalHeight from "useYouBarTotalHeight" /* 12326 */;
import useYouBarMargins from "useYouBarMargins" /* 12328 */;
import QuestHooks from "QuestHooks" /* 12332 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5579 */;
import QuestDockStore from "QuestDockStore" /* 12284 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import useConjureProjectIcon_mod from "useConjureProjectIcon" /* 11324 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let closure_14;
let closure_4;
let hasOwnProperty;
let map1;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let tmp2;
let useConjureProjectIcon;
const intl5 = tmp2(1114);
function useConnectedConjureAppsChatInset(id) {
  let channelId;
  let isExpandedOnScreen;
  let isInMainTabs;
  let isNavigatorPanelsBesideChannelList;
  let items2;
  let stateFromStores;
  let tmp = id;
  const context = react.useContext(MainTabsNavigatorPanelContextDefault);
  ({ isInMainTabs, isNavigatorPanelsBesideChannelList } = context);
  const obj = stateFromStores(12287);
  const connectedConjureAppFrameIds = obj.useConnectedConjureAppFrameIds();
  const items = [SelectedChannelStore];
  const obj2 = stateFromStores(504);
  stateFromStores = obj2.useStateFromStores(items, () => channelId.getChannelId());
  const items1 = [QuestDockStore];
  const tmp6 = useIsDockCoveredByActivityDefault();
  const obj3 = stateFromStores(504);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => isExpandedOnScreen.isExpandedOnScreen);
  if (id == null) {
    tmp = stateFromStores;
  }
  stateFromStores = tmp;
  if (tmp === StaticChannelRoute.CONJURE_PROJECT) {
    items2 = [];
  } else {
    items2 = connectedConjureAppFrameIds;
    if (null != tmp) {
      items2 = connectedConjureAppFrameIds.filter((item) => {
        const frame = FramesStore.getFrame(item);
        let tmp2 = null != frame;
        if (tmp2) {
          tmp2 = !(frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL && getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId);
          const tmp5 = frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL && getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId;
        }
        return tmp2;
      });
    }
  }
  const useIsConjureConnectedAppsPanelEnabled = tmp4(12313).useIsConjureConnectedAppsPanelEnabled;
  stateFromStores(12313);
  if (isInMainTabs) {
    isInMainTabs = !isNavigatorPanelsBesideChannelList;
  }
  if (isInMainTabs) {
    isInMainTabs = !tmp6;
  }
  if (isInMainTabs) {
    isInMainTabs = !stateFromStores1;
  }
  if (isInMainTabs) {
    isInMainTabs = length > 0;
  }
  let num2 = 0;
  if (useIsConjureConnectedAppsPanelEnabled(isInMainTabs, "ConjureConnectedAppsChatInset", { autoTrackExposure: false })) {
    let num3 = 0;
    if (items2.length > 0) {
      num3 = 40 * length + (length - 1) + 2;
    }
    num2 = num3 + PX_8;
  }
  return num2;
}
function ConnectedAppRow(frameId) {
  let closure_1;
  let deviceMuted;
  let items3;
  let items4;
  let items5;
  let items6;
  let tmp28Result;
  let tmp3Result6;
  frameId = frameId.frameId;
  let rowDivider = frameId.hasDivider;
  let stateFromStores;
  let closure_4;
  let captureOrigin;
  const tmp = closure_17();
  importDefault = tmp;
  const ref = stateFromStores.useRef(null);
  let obj = frameId(ref[16]);
  let items = [FramesStore];
  const items1 = [frameId];
  stateFromStores = obj.useStateFromStores(items, () => asLaunched(FramesStore.getFrame(frameId)), items1);
  let obj2 = frameId(ref[16]);
  const items2 = [FramesStore];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => deviceMuted.isDeviceMuted());
  let applicationId;
  const useGetOrFetchApplication = frameId(ref[20]).useGetOrFetchApplication;
  const tmp7 = frameId(ref[20]);
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  const getOrFetchApplication = useGetOrFetchApplication(applicationId);
  const tmp3Result = frameId(ref[15]);
  const conjureConnectedAppOriginLabel = tmp3Result.useConjureConnectedAppOriginLabel(stateFromStores);
  if (null == stateFromStores) {
    return null;
  } else {
    let IconComponent;
    let formatToPlainStringResult;
    let tmp18;
    let tmp24Result;
    let tmp12 = null;
    if (stateFromStores.surface.type === frameId(ref[12]).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp12 = require("getChannelIdForEmbeddedSurface")(stateFromStores.surface);
    }
    closure_4 = tmp12;
    captureOrigin = function captureOrigin() {
      if (null != closure_4) {
        const obj = AppChannelTransition;
        const result = obj.measureAppChannelTransitionOrigin(tmp, ref.current);
      }
    };
    let str;
    if (getOrFetchApplication != null) {
      str = getOrFetchApplication.name;
    }
    if (str == null) {
      str = "";
    }
    let icon;
    if (getOrFetchApplication != null) {
      icon = getOrFetchApplication.icon;
    }
    let applicationIconURL;
    if (null != icon) {
      const obj3 = { id: null, icon: null, size };
      ({ id: obj5.id, icon: obj5.icon } = getOrFetchApplication);
      const obj4 = require("AvatarUtils");
      applicationIconURL = obj4.getApplicationIconURL(obj3);
    }
    let conjureAppSoundToggle = null;
    const tmp3Result4 = frameId(ref[23]);
    if (tmp3Result4.showsFrameSoundToggle(stateFromStores)) {
      const tmp3Result5 = frameId(ref[24]);
      conjureAppSoundToggle = tmp3Result5.getConjureAppSoundToggle(stateFromStores.id, stateFromStores.data.userMuted, stateFromStores1);
    }
    if (conjureAppSoundToggle != null) {
      IconComponent = conjureAppSoundToggle.IconComponent;
    }
    if (null != conjureConnectedAppOriginLabel) {
      const intl2 = tmp3(tmp4[25]).intl;
      const obj6 = { appName: str, origin: conjureConnectedAppOriginLabel };
      formatToPlainStringResult = intl2.formatToPlainString(require("module_4499").Xn5l1z, obj6);
      tmp18 = importDefault;
    } else {
      const intl = tmp3(tmp4[25]).intl;
      tmp18 = importDefault;
      const obj7 = { appName: str };
      formatToPlainStringResult = intl.formatToPlainString(require("module_4499").MQSMW3, obj7);
    }
    const intl3 = tmp3(tmp4[25]).intl;
    const obj8 = { appName: str };
    const formatToPlainStringResult1 = intl3.formatToPlainString(tmp18(ref[26])["3mrTGA"], obj8);
    if (null != conjureAppSoundToggle) {
      const intl4 = tmp3(tmp4[25]).intl;
      if (!stateFromStores.data.userMuted) {
        let MnGj7G;
        if (!stateFromStores1) {
          MnGj7G = tmp18(tmp4[26]).oKzkvl;
        }
        const obj9 = { appName: str };
        tmp24Result = tmp24(MnGj7G, obj9);
      }
      MnGj7G = tmp18(tmp4[26]).MnGj7G;
    }
    const obj10 = { ref, collapsable: false, style: items3, children: items5 };
    items3 = [tmp.row, ];
    if (rowDivider) {
      rowDivider = tmp.rowDivider;
    }
    items3[1] = rowDivider;
    const obj11 = {
      style(pressed) {
          let appButtonPressed = pressed.pressed;
          const items = [closure_1.appButton, ];
          if (appButtonPressed) {
            appButtonPressed = closure_1.appButtonPressed;
          }
          items[1] = appButtonPressed;
          return items;
        },
      accessibilityRole: "button",
      accessibilityLabel: formatToPlainStringResult,
      onPressIn: captureOrigin,
      onPress() {
          if (typeof captureOrigin === "function") {
            if (null != closure_4) {
              const obj = AppChannelTransition;
              const result = obj.measureAppChannelTransitionOrigin(tmp, ref.current);
            }
            const obj2 = conjureConnectedAppFrames;
            const result1 = obj2.openConnectedConjureAppFrame(stateFromStores);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        },
      children: items4
    };
    const obj12 = { style: tmp.iconFrame, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: tmp28Result };
    const tmp27 = closure_4;
    if (null != applicationIconURL) {
      const obj13 = { source: tmp3Result6.makeSource(applicationIconURL), style: tmp.iconImage };
      const tmp18Result = tmp18(ref[27]);
      tmp3Result6 = frameId(ref[22]);
      tmp28Result = tmp28(tmp18Result, obj13);
    } else {
      const obj14 = { applicationId: stateFromStores.applicationId, name: str, size };
      tmp28Result = tmp28(tmp18(tmp4[28]), obj14);
    }
    items4 = [closure_13(closure_6, obj12), ];
    const obj15 = { variant: "body-xs/semibold", color: "text-strong", lineClamp: 1, style: tmp.appName, children: str };
    items4[1] = closure_13(frameId(ref[29]).Text, obj15);
    items5 = [closure_14(tmp27, obj11), ];
    let tmp28Result2 = null;
    const obj16 = { style: tmp.actions, children: items6 };
    if (null != conjureAppSoundToggle) {
      tmp28Result2 = null;
      if (null != IconComponent) {
        tmp28Result2 = null;
        if (null != tmp24Result) {
          const obj17 = { size: "sm", variant: "tertiary", accessibilityLabel: tmp24Result, icon: closure_13(IconComponent, { size: "sm" }), onPress: conjureAppSoundToggle.onPress };
          const IconButton = tmp3(tmp4[30]).IconButton;
          tmp28Result2 = tmp28(IconButton, obj17);
        }
      }
    }
    items6 = [tmp28Result2, ];
    const obj18 = {
      size: "sm",
      variant: "tertiary",
      accessibilityLabel: formatToPlainStringResult1,
      icon: closure_13(frameId(ref[31]).XSmallIcon, { size: "sm" }),
      onPress() {
          return closeFrameDefault(stateFromStores.id);
        }
    };
    const IconButton2 = tmp3(tmp4[30]).IconButton;
    items6[1] = closure_13(IconButton2, obj18);
    items5[1] = closure_14(closure_6, obj16);
    return closure_14(closure_6, obj10);
  }
}
function ConjureConnectedAppsDockContent(frameIds) {
  let intl;
  let isChannelOpen;
  let items;
  let obj9;
  let placement;
  let sum;
  frameIds = frameIds.frameIds;
  ({ placement, isChannelOpen } = frameIds);
  const tmp = closure_17();
  let obj = useDrawerWidth;
  const drawerWidth = obj.useDrawerWidth({ whileSliding: "wider" });
  let width = useBaseAppContainerDimensionsDefault().width;
  const bottom = useSafeAreaInsetsDefault().bottom;
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const obj3 = VoicePanelDockLayout;
  const voicePanelDockHeight = obj3.useVoicePanelDockHeight();
  const obj4 = useYouBarTotalHeight;
  const youBarTotalHeight = obj4.useYouBarTotalHeight();
  const obj5 = useYouBarMargins;
  const youBarHorizontalMargin = obj5.useYouBarHorizontalMargin();
  const obj6 = QuestHooks;
  const mobileQuestDock = obj6.useMobileQuestDock();
  let tmp13 = tmp12;
  const obj7 = QuestHooks;
  const isMobileQuestDockRenderedBase = obj7.useIsMobileQuestDockRenderedBase(mobileQuestDock);
  if ("channel-list" !== placement) {
    tmp13 = !isChannelOpen;
  }
  if (tmp13) {
    let num = 0;
    if (tmp13) {
      num = 0;
      if (isMobileQuestDockRenderedBase) {
        num = closure_12 + PX_8;
      }
    }
    sum = youBarTotalHeight + num + PX_8;
  } else {
    const _Math = Math;
    sum = Math.max(token, bottom, voicePanelDockHeight);
  }
  let PX_12 = youBarHorizontalMargin;
  if (!tmp13) {
    PX_12 = tmp5(575).space.PX_12;
  }
  if ("channel-list" === placement) {
    width = drawerWidth;
  }
  const obj8 = { style: items, pointerEvents: "box-none", children: map1(metroRequire, obj9) };
  items = [tmp.slot, { width, bottom: sum, paddingHorizontal: PX_12 }];
  obj9 = {
    style: tmp.card,
    accessibilityLabel: intl.string(_modDef4499.Jq7aLs),
    children: frameIds.map((frameId, index) => {
      const obj = { frameId, hasDivider: index > 0 };
      return closure_1_13(ConnectedAppRow, obj, frameId);
    })
  };
  intl = intl5.intl;
  return map1(metroRequire, obj8);
}
({ Pressable: closure_4, StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const asLaunched = FramesConstants.asLaunched;
let closure_12 = QuestDockConstants.QUEST_DOCK_COLLAPSED_HEIGHT;
({ jsx: map1, jsxs: closure_14 } = Fragment);
let c15 = 20;
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { slot: { position: "absolute", left: 0 }, card: obj2, row: obj3, rowDivider: obj4, appButton: obj5, appButtonPressed: { opacity: 0.7 }, iconFrame: size, iconImage: { width: 20, height: 20 }, appName: { flex: 1, minWidth: 0 }, actions: { flexDirection: "row", alignItems: "center", flexShrink: 0 } };
obj2 = { borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, overflow: "hidden" };
createStyles = createStyles.createStyles;
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj3 = { height: 40, flexDirection: "row", alignItems: "center", paddingLeft: nativeDefault.space.PX_10, paddingRight: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4 };
obj4 = { borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
obj5 = { flex: 1, minWidth: 0, height: 40, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
size = { width: 20, height: 20, borderRadius: useConjureProjectIcon.conjureProjectIconMetrics(20).radius, overflow: "hidden", flexShrink: 0 };
useConjureProjectIcon = useConjureProjectIcon_mod;
let closure_17 = createStyles(obj);
const memoResult = react.memo(function ConjureConnectedAppsDock(activeChannelId) {
  let isChannelOpen;
  let isExpandedOnScreen;
  let items1;
  let placement;
  let tmp9Result;
  ({ placement, isChannelOpen } = activeChannelId);
  if (isChannelOpen === undefined) {
    isChannelOpen = false;
  }
  activeChannelId = activeChannelId.activeChannelId;
  const isNavigatorPanelsBesideChannelList = react.useContext(MainTabsNavigatorPanelContextDefault).isNavigatorPanelsBesideChannelList;
  let tmp2 = activeChannelId;
  const obj = activeChannelId(12287);
  const connectedConjureAppFrameIds = obj.useConnectedConjureAppFrameIds();
  const tmp3 = useKeyboardIsOpenDefault({ includeCustomKeyboard: true });
  const items = [QuestDockStore];
  let tmp6 = null;
  const tmp4 = useIsDockCoveredByActivityDefault();
  const obj2 = activeChannelId(504);
  const stateFromStores = obj2.useStateFromStores(items, () => isExpandedOnScreen.isExpandedOnScreen);
  if (isChannelOpen) {
    tmp6 = activeChannelId;
  }
  activeChannelId = tmp6;
  if (tmp6 === StaticChannelRoute.CONJURE_PROJECT) {
    items1 = [];
  } else {
    items1 = connectedConjureAppFrameIds;
    if (null != tmp6) {
      items1 = connectedConjureAppFrameIds.filter((item) => {
        const frame = FramesStore.getFrame(item);
        let tmp2 = null != frame;
        if (tmp2) {
          tmp2 = !(frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL && getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId);
          const tmp5 = frame.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL && getChannelIdForEmbeddedSurfaceDefault(frame.surface) === activeChannelId;
        }
        return tmp2;
      });
    }
  }
  let tmp8 = isNavigatorPanelsBesideChannelList === ("channel-list" === placement);
  const useIsConjureConnectedAppsPanelEnabled = tmp2(12313).useIsConjureConnectedAppsPanelEnabled;
  tmp2(12313);
  if (tmp8) {
    tmp8 = items1.length > 0;
  }
  const obj3 = { style: absoluteFill.absoluteFill, pointerEvents: "box-none", collapsable: false, children: tmp9Result };
  tmp9Result = null;
  const tmp10 = closure_6;
  if (useIsConjureConnectedAppsPanelEnabled(tmp8, "ConjureConnectedAppsDock")) {
    tmp9Result = null;
    if (!tmp3) {
      tmp9Result = null;
      if (!tmp4) {
        tmp9Result = null;
        if (!stateFromStores) {
          const obj4 = { placement, frameIds: items1, isChannelOpen };
          tmp9Result = tmp9(ConjureConnectedAppsDockContent, obj4);
        }
      }
    }
  }
  return closure_13(tmp10, obj3);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/background_frames/native/ConjureConnectedAppsDock.tsx");

export default memoResult;
export { useConnectedConjureAppsChatInset };
export function useConnectedConjureAppsDockHeight(arg0, bottom, id) {
  const obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  const tmp2 = useConnectedConjureAppsChatInset(id);
  let sum = arg0;
  if (tmp2 > 0) {
    const _Math = Math;
    sum = Math.max(token, bottom, arg0) + tmp2;
  }
  return sum;
}
