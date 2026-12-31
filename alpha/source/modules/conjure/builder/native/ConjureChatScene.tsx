// Module ID: 19609
// Function ID: 19610
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 5579, 2127, 8052, 19610, 11048, 8008, 7996, 5552, 8064, 8005, 7994, 5256, 5580, 21, 1383, 12270, 1662, 5398, 575, 19611, 1509, 11391, 19612, 1637, 11359, 1651, 1715, 504, 1510, 19613, 7989, 11022, 7836, 11059, 19615, 19616, 11155, 19618, 19619, 5584, 19620, 6117, 5553, 8037, 11342, 11099, 8011, 5837, 19621, 19622, 5952, 5937, 5943, 1189, 8069, 11047, 8036, 19629, 19635, 5835, 11020, 1114, 4499, 12352, 11297, 6116, 11291, 11302, 11290, 19636, 8009, 14454, 19637, 19062, 15288, 19638, 19640, 19645, 19658, 11050, 11030, 11042, 11043, 8038, 15634, 12320, 12321, 13055, 19659, 19661, 19662, 9300, 19684, 5926, 5940, 19685, 19704, 19705, 19707, 19708, 19709, 11088, 11202, 19717, 5544, 5543, 7057, 2]
// Exports: default

// Module 19609 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import _mod1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import HapticUtils from "HapticUtils" /* 5837 */;
import spring_spring from "spring/spring" /* 5937 */;
import springPresets from "springPresets" /* 5943 */;
import timing_timing from "timing/timing" /* 5952 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 7057 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7989 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8009 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8011 */;
import releaseConjurePreviewFrame from "releaseConjurePreviewFrame" /* 8036 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 8069 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11020 */;
import ConjureRemix from "ConjureRemix" /* 11022 */;
import PinUprightIcon from "PinUprightIcon" /* 11043 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 11047 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11290 */;
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 11391 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12270 */;
import RefreshIcon from "RefreshIcon" /* 13055 */;
import restartFrames from "restartFrames" /* 15288 */;
import InsetFrame from "InsetFrame" /* 19611 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19619 */;
import ConjureEditorChatSheet from "ConjureEditorChatSheet" /* 19622 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19645 */;
import ExperimentalDirectSelectIcon from "ExperimentalDirectSelectIcon" /* 19659 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5579 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19610 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 11048 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8008 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7996 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8064 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;
let _require, absoluteFill, c5, c6, set;

let Easing;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_26;
let closure_27;
let closure_28;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function isShowingProject(projectId1, guildId, arg2, navigation) {
  let findLastResult;
  let index;
  let routes;
  obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  let rootState;
  if (rootNavigationRef != null) {
    rootState = rootNavigationRef.getRootState();
  }
  if (rootState != null) {
    const routes1 = rootState.routes;
    const substr = routes1.slice(0, rootState.index + 1);
    findLastResult = substr.findLast((name) => "modal" !== name.name);
  }
  if (arg2) {
    let name;
    if (findLastResult != null) {
      name = findLastResult.name;
    }
    const tmp20 = "conjure" === name && navigation.isFocused();
    return tmp20;
  } else {
    const tmpResult = NavigationRouteUtils;
    const coerceMainRouteResult = tmpResult.coerceMainRoute(findLastResult);
    let state;
    if (coerceMainRouteResult != null) {
      state = coerceMainRouteResult.state;
    }
    let tmp8;
    const coerceChannelRoute = NavigationRouteUtils.coerceChannelRoute;
    NavigationRouteUtils;
    if (state != null) {
      ({ index, routes } = state);
      if (index == null) {
        index = 0;
      }
      tmp8 = routes[index];
    }
    const coerceChannelRouteResult = coerceChannelRoute(tmp8);
    let params;
    if (coerceChannelRouteResult != null) {
      params = coerceChannelRouteResult.params;
    }
    let subRouteId;
    if (params != null) {
      subRouteId = params.subRouteId;
    }
    let tmp13 = subRouteId === projectId1;
    if (!tmp13) {
      guildId = undefined;
      if (params != null) {
        guildId = params.guildId;
      }
      let isFocusedResult = guildId === guildId;
      if (isFocusedResult) {
        let channelId;
        if (params != null) {
          channelId = params.channelId;
        }
        isFocusedResult = channelId === StaticChannelRoute.CONJURE;
      }
      if (isFocusedResult) {
        isFocusedResult = navigation.isFocused();
      }
      tmp13 = isFocusedResult;
    }
    return tmp13;
  }
}
function BackPressHandler(onBackPress) {
  onBackPress = onBackPress.onBackPress;
  obj = useNavigatorBackPressHandler;
  obj.useNavigatorBackPressHandler(onBackPress);
  return null;
}
let react = react_mod;
({ ActivityIndicator: metroRequire, Keyboard: metroImportDefault, StyleSheet: metroImportAll, View: c9 } = react_native);
({ closeConnection: closure_12, openConjureBuilder: map1 } = ConjureConnectionStore);
({ enterConjureDesignFeedback: closure_14, exitConjureDesignFeedback: closure_15, useConjureDesignFeedback: closure_16 } = conjureDesignFeedbackStore);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_26, jsxs: closure_27, Fragment: closure_28 } = Fragment);
let PlatformUtils = PlatformUtils_mod;
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  const _module5 = AnimatedKeyboardExperiment;
  result = _module5.isAnimatedAndroidKeyboard();
}
const map = new Map();
let obj = { duration: 260, easing: Easing.bezier(0.38, 0.7, 0.125, 1) };
Easing = _mod1662.Easing;
let closure_32 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  let obj2;
  obj = { content: { flex: 1, paddingBottom }, editorStage: obj2, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, previewClip: { flex: 1, overflow: "hidden" }, stage: InsetFrame.insetFrameStage, dockedStage: { zIndex: -1 }, pane: { flex: 1 }, previewControlsRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 }, previewControlsCentered: { justifyContent: "center" }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  obj2 = { flex: 1, paddingBottom: paddingBottom2 };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_4 });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_34 = { code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})" };
let closure_35 = { code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_36 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})" };
let result1 = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let InsetFrameCard;
  let PreviewFrame;
  let Provider;
  let Provider2;
  let Text3;
  let View;
  let _undefined;
  let _undefined2;
  let bottom;
  let c31;
  let c52;
  let closure_8;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let id3;
  let id4;
  let id5;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isResolving;
  let items73;
  let items77;
  let items78;
  let items79;
  let items80;
  let items81;
  let items82;
  let items83;
  let items84;
  let items85;
  let items86;
  let items87;
  let items88;
  let items90;
  let items91;
  let items94;
  let items96;
  let items97;
  let items98;
  let obj13;
  let obj16;
  let obj24;
  let obj27;
  let obj31;
  let obj33;
  let obj36;
  let obj38;
  let obj51;
  let obj52;
  let obj53;
  let obj54;
  let obj55;
  let obj58;
  let obj59;
  let onExit;
  let onPress;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let str13;
  let str14;
  let str18;
  let sum;
  let tmp12Result14;
  let tmp12Result22;
  let tmp147;
  let tmp160;
  let tmp161;
  let tmp162;
  let tmp163;
  let tmp164;
  let tmp165;
  let tmp201;
  let tmp227Result;
  let tmp227Result16;
  let tmp230;
  let tmp247;
  let tmp271;
  let tmp273;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp78;
  let tmp91;
  let tmp92;
  let tmp94;
  let tmp95;
  let top;
  let widgetApplicationId;
  const f121745 = () => {
    let str = "loaded";
    if (c5) {
      str = "waiting";
    }
    return str;
  };
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
  react = undefined;
  let closure_7;
  absoluteFill = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let first1;
  let stateFromStores;
  let isFocused;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views;
  let stateFromStores5;
  let availability;
  let activeMode;
  let setMode;
  let frameSurface;
  let frameSurfaceOptions;
  let setFrameSurface;
  let appChannel;
  let setAppChannel;
  let view;
  let setView;
  c31 = undefined;
  closure_32 = undefined;
  let callback2;
  let first3;
  closure_35 = undefined;
  let c37;
  let closure_38;
  let closure_39;
  let closure_40;
  let closure_41;
  let stateFromStores7;
  let conjureAgentNeedsPreview;
  let closure_44;
  let hasItem1;
  let closure_46;
  let result2;
  let first5;
  let memo1;
  let memo2;
  let callback3;
  c52 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let stateFromStores8;
  let stateFromStores9;
  let ref2;
  let memo4;
  let callback12;
  let closure_65;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let id;
  let closure_72;
  let callback16;
  let callback21;
  let key;
  onExit = undefined;
  let callback18;
  let callback19;
  let stateFromStores10;
  let preview;
  let conjurePreviewOpenDestination;
  let id2;
  let stateFromStores11;
  let result3;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback20;
  let conjureAppSoundToggle;
  let closure_92;
  let closure_93;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  obj = guildId(navigation[24]);
  navigation = obj.useNavigation();
  let obj2 = guildId(navigation[25]);
  let pendingNativeCreate = obj2.usePendingNativeCreate(projectId);
  let projectId1;
  if (pendingNativeCreate != null) {
    projectId1 = pendingNativeCreate.projectId;
  }
  if (projectId1 == null) {
    projectId1 = projectId;
  }
  const tmpResult = tmp(tmp2[25]);
  result = tmpResult.isPendingNativeCreateId(projectId1);
  react = result;
  let status1;
  if (pendingNativeCreate != null) {
    status1 = pendingNativeCreate.status;
  }
  let tmp8 = null;
  if ("failed" === status1) {
    tmp8 = pendingNativeCreate;
  }
  pendingNativeCreate = tmp8;
  let obj4 = react;
  let items = [navigation, , ];
  let projectId2;
  const useEffect = react.useEffect;
  if (pendingNativeCreate != null) {
    projectId2 = pendingNativeCreate.projectId;
  }
  items[1] = projectId2;
  items[2] = projectId;
  const effect = useEffect(() => {
    projectId = undefined;
    if (pendingNativeCreate != null) {
      projectId = tmp.projectId;
    }
    const tmp3 = null != projectId && projectId !== tmp.projectId;
    if (tmp3) {
      obj = { projectId: pendingNativeCreate.projectId };
      navigation.setParams(obj);
    }
  }, items);
  const items1 = [projectId];
  const effect1 = obj4.useEffect(() => {
    obj = conjurePendingNativeCreate;
    if (obj.isPendingNativeCreateId(projectId)) {
      return () => {
        obj = guildId(navigation[25]);
        return obj.abandonPendingNativeCreate(projectId);
      };
    }
  }, items1);
  const context = obj4.useContext(projectId(tmp2[26]));
  const tmp14 = null != context;
  closure_7 = tmp14;
  let tmp15 = projectId(tmp2[27])();
  ({ top, bottom } = tmp15);
  let tmp16 = projectId1;
  let tmp17 = projectId1(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = tmp17[1];
  const tmp20 = closure_32(bottom, first);
  const tmp21 = projectId(tmp2[28])();
  absoluteFill = tmp21;
  const tmpResult43 = tmp(tmp2[20]);
  sharedValue = tmpResult43.useSharedValue(false);
  const tmpResult44 = tmp(tmp2[20]);
  sharedValue1 = tmpResult44.useSharedValue(false);
  const tmpResult45 = tmp(tmp2[20]);
  sharedValue2 = tmpResult45.useSharedValue(false);
  const items2 = [sharedValue1, sharedValue2];
  const callback = obj4.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items2);
  let tmp26 = projectId1(obj4.useState(0), 2);
  first1 = tmp26[0];
  const items3 = [first3, sharedValue1, sharedValue2];
  let c0;
  let c1;
  const tmp28 = tmp26[1];
  [tmp30, tmp31, tmp32] = items3;
  let obj3 = { onStart: ConjureChatSceneTsx1, onEnd: ConjureChatSceneTsx2 };
  const tmpResult46 = tmp(tmp2[29]);
  class ConjureChatSceneTsx1 {
    constructor(height) {
      const tmp = height.height > 0 && !_undefined.get();
      if (tmp) {
        result = _undefined2.set(false);
      }
    }
  }
  const items4 = [tmp31, tmp32];
  ConjureChatSceneTsx1.__closure = items4;
  ConjureChatSceneTsx1.__workletHash = 543192859245;
  ConjureChatSceneTsx1.__initData = tmp30;
  const items5 = [closure_35, sharedValue1, sharedValue, sharedValue2, , , ];
  const useKeyboardHandler = tmpResult46.useKeyboardHandler;
  items5[4] = tmp(tmp2[30]).scheduleOnRN;
  items5[5] = tmp28;
  items5[6] = bottom;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  react = undefined;
  [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39] = items5;
  class ConjureChatSceneTsx2 {
    constructor(height) {
      const value = _undefined.get();
      let tmp2 = !value;
      if (tmp2) {
        const value2 = height.height <= 0 || _undefined2.get();
        tmp2 = value2;
      }
      if (tmp2) {
        result = _undefined3.set(false);
      }
      _undefined4(c4, Math.max(0, height.height - c5));
    }
  }
  const items6 = [tmp34, tmp35, tmp36, tmp37, tmp38, tmp39];
  ConjureChatSceneTsx2.__closure = items6;
  ConjureChatSceneTsx2.__workletHash = 10313113607729;
  ConjureChatSceneTsx2.__initData = tmp33;
  const items7 = [sharedValue1, sharedValue2, sharedValue, bottom];
  useKeyboardHandler(obj3, items7);
  const items8 = [stateFromStores5];
  const items9 = [projectId1];
  const tmpResult47 = tmp(tmp2[31]);
  stateFromStores = tmpResult47.useStateFromStores(items8, () => {
    let project = ConjureProjectStore.getProject(projectId1);
    if (project == null) {
      project = null;
    }
    return project;
  }, items9);
  const tmpResult48 = tmp(tmp2[32]);
  isFocused = tmpResult48.useIsFocused();
  let tmp45 = null;
  const useTrackConjureBuilderOpened = tmp(tmp2[33]).useTrackConjureBuilderOpened;
  tmp(tmp2[33]);
  if (isFocused) {
    tmp45 = null;
    if (!result) {
      tmp45 = projectId1;
    }
  }
  const trackConjureBuilderOpened = useTrackConjureBuilderOpened(tmp45, entryPoint, () => isShowingProject(projectId1, guildId, closure_7, navigation));
  const items10 = [tmp41];
  const items11 = [projectId1];
  const tmpResult50 = tmp(tmp2[31]);
  const stateFromStoresObject = tmpResult50.useStateFromStoresObject(items10, () => {
    let guild_id;
    let name;
    let prop;
    const project = ConjureProjectStore.getProject(projectId1);
    const obj2 = { projectExists: null != project, projectUnavailable: result, projectName: name, projectGuildId: guild_id, previewAppId: prop };
    const obj3 = ConjureActionCreators;
    result = obj3.isConjureProjectUnavailable(projectId1);
    obj = ConjureProjectStore;
    const tmp = projectId1;
    if (!result) {
      result = "failed" === obj.getProjectLoadStatus(tmp);
    }
    name = undefined;
    if (project != null) {
      name = project.name;
    }
    if (name == null) {
      name = null;
    }
    guild_id = undefined;
    if (project != null) {
      guild_id = project.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    prop = undefined;
    if (project != null) {
      prop = project.preview_application_id;
    }
    if (prop == null) {
      prop = null;
    }
    return obj2;
  }, items11);
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const projectUnavailable = stateFromStoresObject.projectUnavailable;
  const items12 = [tmp41];
  const items13 = [projectId1];
  const tmpResult51 = tmp(tmp2[31]);
  stateFromStores1 = tmpResult51.useStateFromStores(items12, () => {
    result = null == ConjureProjectStore.getProject(projectId1);
    const tmp = projectId1;
    if (result) {
      obj = ConjureRemix;
      result = obj.isConjureRemixCreating(tmp);
    }
    return result;
  }, items13);
  const items14 = [tmp41];
  const items15 = [guildId, tmp14];
  const tmpResult52 = tmp(tmp2[31]);
  let tmp49 = tmpResult52.useStateFromStores(items14, () => {
    let ownedProjectsFetchState;
    if (closure_7) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items15) || stateFromStores1;
  if (!tmp49) {
    tmp49 = tmp14 && !projectExists && !projectUnavailable;
    const tmp50 = tmp14 && !projectExists && !projectUnavailable;
  }
  const items16 = [tmp41, views];
  const items17 = [projectId1];
  const tmpResult53 = tmp(tmp2[31]);
  const stateFromStores2 = tmpResult53.useStateFromStores(items16, () => {
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId1);
    const tmp = projectId1;
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    return integrationStatus;
  }, items17);
  let preview_ready;
  if (stateFromStores2 != null) {
    preview_ready = stateFromStores2.preview_ready;
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  let tmp55 = previewAppId;
  const useApplication = tmp(tmp2[36]).useApplication;
  tmp(tmp2[36]);
  isLoading = useApplication(tmp55).isLoading;
  const items18 = [activeMode];
  const items19 = [projectId1];
  const tmpResult55 = tmp(tmp2[31]);
  const stateFromStores3 = tmpResult55.useStateFromStores(items18, () => ConjurePublishStatusStore.getPublishStatus(projectId1), items19);
  const items20 = [availability];
  const items21 = [projectId1];
  const tmpResult56 = tmp(tmp2[31]);
  const stateFromStores4 = tmpResult56.useStateFromStores(items20, () => ConjureLastPublishStatusStore.getPublishStatus(projectId1), items21);
  const tmpResult57 = tmp(tmp2[37]);
  const fallbackConjurePublishStatus = tmpResult57.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
  previewAppChannels = undefined;
  if (stateFromStores3 != null) {
    previewAppChannels = stateFromStores3.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let preview_app_channels;
    if (stateFromStores2 != null) {
      preview_app_channels = stateFromStores2.preview_app_channels;
    }
    previewAppChannels = preview_app_channels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores4 != null) {
      previewAppChannels1 = stateFromStores4.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  let tmp62;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp62 = views.views;
    }
  }
  views = tmp62;
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  const tmp64 = projectId(tmp2[38])(projectId1);
  const items22 = [previewAppChannels];
  const items23 = [projectId1];
  const tmpResult58 = tmp(tmp2[31]);
  stateFromStores5 = tmpResult58.useStateFromStores(items22, () => ConjurePreviewSurfaceOrderStore.getOrder(projectId1), items23);
  const items24 = [previewAppChannels];
  const items25 = [projectId1];
  const tmpResult59 = tmp(tmp2[31]);
  const stateFromStores6 = tmpResult59.useStateFromStores(items24, () => ConjurePreviewSurfaceOrderStore.hasSynced(projectId1), items25);
  let value = setView.get(projectId1);
  if (value == null) {
    value = null;
  }
  const items26 = [projectId1];
  const callback1 = obj4.useCallback((mode) => {
    if (map.has(projectId1)) {
      map.delete(projectId1);
    }
    result = obj.set(tmp, mode);
    if (map.size > 50) {
      const iter = map.keys();
      const value = iter.next().value;
      if (null != value) {
        map.delete(value);
      }
    }
  }, items26);
  let obj5 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp62, previewSurfaceOrder: stateFromStores5, previewSurfaceOrderReady: stateFromStores6, initialSelection: value, onSelectionChange: callback1 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[39]).useConjurePreviewMode;
  tmp(tmp2[39]);
  if (stateFromStores2 != null) {
    has_activity = stateFromStores2.has_activity;
  }
  prop = undefined;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  prop1 = undefined;
  if (stateFromStores2 != null) {
    prop1 = stateFromStores2.owner_authorization_revoked;
  }
  prop2 = undefined;
  if (stateFromStores2 != null) {
    prop2 = stateFromStores2.test_app_authorization_missing;
  }
  const conjurePreviewMode = useConjurePreviewMode(obj5);
  availability = conjurePreviewMode.availability;
  activeMode = conjurePreviewMode.activeMode;
  setMode = conjurePreviewMode.setMode;
  frameSurface = conjurePreviewMode.frameSurface;
  frameSurfaceOptions = conjurePreviewMode.frameSurfaceOptions;
  setFrameSurface = conjurePreviewMode.setFrameSurface;
  appChannel = conjurePreviewMode.appChannel;
  setAppChannel = conjurePreviewMode.setAppChannel;
  view = conjurePreviewMode.view;
  setView = conjurePreviewMode.setView;
  ({ frameLaunchParams, widgetApplicationId, isResolving } = conjurePreviewMode);
  const tmpResult61 = tmp(tmp2[40]);
  const conjurePreviewModeRequests = tmpResult61.useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult62 = tmp(tmp2[41]);
  const conjureTraceRequests = tmpResult62.useConjureTraceRequests(projectId1, () => {
    obj = { projectId: projectId1 };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp78, c31] = tmp16(obj4.useState(null), 2);
  tmp16(obj4.useState(null), 2);
  const tmp16Result8 = tmp16(obj4.useState(null), 2);
  closure_32 = tmp16Result8[1];
  const items27 = [projectId1, tmp14, stateFromStores1, result];
  const first2 = tmp16Result8[0];
  const effect2 = obj4.useEffect(() => {
    const tmp = stateFromStores1 || c5;
    if (!tmp) {
      const tmp2 = closure_7;
      if (tmp2) {
        const tmp4 = projectId1;
        if (null == ConjureProjectStore.getProject(projectId1)) {
          const obj2 = ConjureActionCreators;
          const missingConjureProjectNow = obj2.fetchMissingConjureProjectNow(tmp4);
        }
      }
      obj = ConjureActionCreators;
      const project = obj.getProject(projectId1);
      project.then(() => closure_1_31(projectId1), () => closure_1_32(projectId1));
    }
  }, items27);
  const tmp82 = null != previewAppId && null != projectId(tmp2[43])(previewAppId);
  const items28 = [projectId1, guildId];
  callback2 = obj4.useCallback(pendingNativeCreate(function*(arg0, value) {
    let c2;
    let closure_0;
    let obj2;
    let v1;
    if (navigation === 2) {
      navigation = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        navigation = 2;
        if (0 === projectId) {
          if (arg0 === 1) {
            navigation = 3;
            throw value;
          } else if (arg0 === 2) {
            navigation = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            projectId = 1;
            const obj4 = tmp3(navigation[44]);
            navigation = 1;
            const obj6 = { value: obj4.retryConjurePreviewBot(projectId1, guildId), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          navigation = 3;
          throw value;
        } else if (arg0 === 2) {
          navigation = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          if (!value) {
            obj = { text: obj2.conjurePreviewBotInstallFailedMessage(closure_128_4, closure_128_0), variant: "critical" };
            const open = projectId(navigation[45]).open;
            const tmp7 = projectId(navigation[45]);
            obj2 = tmp3(navigation[44]);
            open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj);
          }
          navigation = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp17) {
        navigation = 3;
        throw tmp17;
      }
    }
  }), items28);
  const tmp16Result9 = tmp16(obj4.useState("closed"), 2);
  first3 = tmp16Result9[0];
  closure_35 = tmp88;
  ref = obj4.useRef(null);
  [tmp91, tmp92] = tmp16(obj4.useState(false), 2);
  tmp16(obj4.useState(false), 2);
  [tmp94, tmp95] = tmp16(obj4.useState(f121745), 2);
  c37 = tmp95;
  let tmp96 = "waiting" === tmp94;
  closure_38 = tmp96;
  tmp16(obj4.useState(f121745), 2);
  const first4 = tmp16(obj4.useState(projectId1), 2)[0];
  tmp16(obj4.useState(projectId1), 2);
  const tmp84 = pendingNativeCreate;
  if (first4 !== projectId1) {
    const tmpResult63 = tmp(tmp2[25]);
    let result1 = tmpResult63.isResolvedPendingNativeCreate(first4, projectId1);
    tmp99(projectId1);
    if (!result1) {
      tmp16Result9[1]("closed");
      tmp92(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp95(str);
    }
  } else {
    const tmp100 = null == stateFromStores2 || true === preview_ready || tmp96;
    if (!tmp100) {
      tmp95("waiting");
    }
  }
  let tmp107 = 0 === availability.modes.length;
  if (tmp107) {
    let tmp108 = "automod" === surface;
    if (!tmp108) {
      let tmp109 = null == surface;
      if (tmp109) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[46]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp109 = true === hasItem;
      }
      tmp108 = tmp109;
    }
    tmp107 = tmp108;
  }
  const tmp112 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp107);
  closure_39 = tmp112;
  let tmp113 = null == stateFromStores2 && first2 !== projectId1;
  if (!tmp113) {
    tmp113 = true === preview_ready && null != previewAppId && isResolving;
  }
  let tmp115 = tmp96;
  if (!tmp115) {
    tmp115 = !tmp112 && !tmp113;
  }
  let tmp117 = "closed" !== first3;
  closure_40 = tmp115;
  closure_41 = tmp118;
  const items29 = [isLoading];
  const items30 = [projectId1];
  const tmpResult64 = tmp(tmp2[31]);
  stateFromStores7 = tmpResult64.useStateFromStores(items29, () => ConjurePreviewPauseStore.isPaused(projectId1), items30);
  const tmpResult65 = tmp(tmp2[47]);
  conjureAgentNeedsPreview = tmpResult65.useConjureAgentNeedsPreview(projectId1);
  const tmpResult66 = tmp(tmp2[48]);
  const conjureMoveSettlingState = tmpResult66.useConjureMoveSettlingState(projectId1);
  const tmp122 = projectId(tmp2[44])(stateFromStores, stateFromStores2, activeMode);
  closure_44 = tmp122;
  hasItem1 = tmp112 && tmp82;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp122;
  }
  let tmp124 = hasItem1 && !stateFromStores7;
  let tmp126 = tmp125 && !tmp96;
  closure_46 = tmp126;
  if (tmp124) {
    tmp124 = tmp91 || tmp125 || conjureAgentNeedsPreview;
  }
  const tmp128 = tmp124 && !tmp91;
  if (tmp128) {
    tmp92(true);
  }
  let obj6 = { installScope: install_scope, previewReady: tmp83, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[49]).previewBotInstallBlocksMode;
  tmp(tmp2[49]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  result2 = previewBotInstallBlocksMode(activeMode, obj6);
  const items31 = [tmp122, result2, callback2, isLoading];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result2) {
      tmp = { onAddBot: callback2, loading: isLoading || closure_44 };
      obj = { onAddBot: callback2, loading: isLoading || closure_44 };
    }
    return tmp;
  }, items31);
  const tmp16Result13 = tmp16(obj4.useState(0), 2);
  first5 = tmp16Result13[0];
  const items32 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp62, stateFromStores5];
  const tmp136 = tmp16Result13[1];
  memo1 = obj4.useMemo(() => {
    const orderPreviewTargets = conjurePreviewTargets.orderPreviewTargets;
    conjurePreviewTargets;
    obj = conjurePreviewTargets;
    return orderPreviewTargets(obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views), stateFromStores5);
  }, items32);
  const items33 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj4.useMemo(() => {
    obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items33);
  const items34 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj4.useCallback((mode) => {
    obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items34);
  const items35 = [memo2, callback3, memo1];
  const callback4 = obj4.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        const obj2 = conjurePreviewTargets;
        let closure_0 = obj2.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => {
          obj = guildId(navigation[50]);
          return obj.previewTargetKey(item) === closure_0;
        });
        if (-1 !== findIndexResult) {
          const sum = findIndexResult + arg0;
          const tmp3 = sum < 0 || sum >= memo1.length;
          if (!tmp3) {
            const tmp9Result = HapticUtils;
            result = tmp9Result.triggerHapticFeedback(tmp9(5837).HapticFeedbackTypes.SELECTION);
            callback3(memo1[sum]);
          }
        }
      }
    }
  }, items35);
  const items36 = [tmp96];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined(arg0);
    const tmp2 = closure_38;
    if (tmp2) {
      closure_35("closed");
    }
  }, items36);
  const first6 = memo1[0];
  let mode;
  if (first6 != null) {
    mode = first6.mode;
  }
  if (mode == null) {
    mode = availability.modes[0];
  }
  if (tmp96) {
    tmp96 = tmp112;
  }
  if (tmp96) {
    if (null != mode) {
      if (activeMode !== mode) {
        setMode(mode);
      }
    }
    const tmp143 = "frame" === mode && tmp82;
    if (!tmp143) {
      callback5("loaded");
    }
  }
  [tmp147, c52] = tmp16(obj4.useState(top + tmp(tmp2[52]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  tmp16(obj4.useState(top + tmp(tmp2[52]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp115) {
    sum = top + callback2;
  }
  num = 1;
  if (!tmp115) {
    const tmpResult68 = tmp(tmp2[53]);
    num = tmpResult68.sheetProgressForSnap(first3);
  }
  const tmpResult69 = tmp(tmp2[20]);
  sharedValue3 = tmpResult69.useSharedValue(num);
  ref = obj4.useRef(false);
  const items37 = [num, sharedValue3];
  const effect3 = obj4.useEffect(() => {
    let withTimingResult;
    ref.current = false;
    set = sharedValue3.set;
    if (ref.current) {
      const tmp2Result = timing_timing;
      withTimingResult = tmp2Result.withTiming(num, obj);
    } else {
      const tmp2Result2 = spring_spring;
      withTimingResult = tmp2Result2.withSpring(num, springPresets.springStandard);
    }
    result = set(withTimingResult);
  }, items37);
  const items38 = [sharedValue1, sharedValue2];
  const callback7 = obj4.useCallback(() => {
    closure_55.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_35("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items38);
  callback8 = obj4.useCallback(() => {
    closure_35((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items39 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items39);
  const items40 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    if ("closed" === arg0) {
      callback9();
    }
    closure_35(arg0);
  }, items40);
  const items41 = [callback10];
  callback11 = obj4.useCallback(() => callback10("closed"), items41);
  const items42 = [sharedValue1, sharedValue2, tmp115 || tmp117, sharedValue, tmp21];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(closure_41);
    if (!closure_41) {
      const result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        result2 = sharedValue2.set(false);
      }
    }
  }, items42);
  const items43 = [ref, tmp115 || tmp117, , , , ];
  let tmp159 = tmp112;
  const useAnimatedStyle = tmp(tmp2[20]).useAnimatedStyle;
  tmp(tmp2[20]);
  if (tmp112) {
    tmp159 = "bot" === activeMode;
  }
  if (tmp159) {
    tmp159 = view;
  }
  items43[2] = tmp159;
  items43[3] = sharedValue2;
  items43[4] = tmp21;
  items43[5] = first;
  [tmp160, tmp161, tmp162, tmp163, tmp164, tmp165] = items43;
  class ConjureChatSceneTsx3 {
    constructor() {
      let items;
      num = 0;
      if (!guildId) {
        num = 0;
        if (!projectId) {
          num = 0;
          if (!navigation.get()) {
            const _Math = Math;
            num = Math.max(0, pendingNativeCreate.get() - projectId1);
          }
        }
      }
      obj = { transform: items };
      items = [];
      const obj2 = { translateY: -num };
      items[0] = obj2;
      return obj;
    }
  }
  const items44 = [tmp161, tmp162, tmp163, tmp164, tmp165];
  ConjureChatSceneTsx3.__closure = items44;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp160;
  const items45 = [tmp115, first1, first3, first5];
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx3);
  let num2 = 0;
  const memo3 = obj4.useMemo(() => {
    const tmp = closure_40;
    if (!tmp) {
      if ("full" !== first3) {
        if (first5 > 0) {
          result = (1 - ConjureEditorChatSheet.CONJURE_CHAT_SHEET_PEEK_PROGRESS) * tmp6;
          let num2 = 0;
          if ("peek" === tmp2) {
            const _Math = Math;
            num2 = Math.min(result, 0.72 * first1);
          }
          const _Math2 = Math;
          const _Math3 = Math;
          return Math.max(0, Math.round(result - num2));
        }
      }
    }
    return 0;
  }, items45);
  if (tmp115 || tmp117) {
    num2 = first1;
  }
  const items46 = [hasItem1, projectId1];
  const sum1 = num2 + memo3;
  const effect4 = obj4.useEffect(() => {
    if (hasItem1) {
      obj = ConjurePlatformUtils;
      return obj.registerNativeConjurePreviewHost(projectId1);
    }
  }, items46);
  const items47 = [previewAppId];
  const layoutEffect1 = obj4.useLayoutEffect(() => {
    if (null != previewAppId) {
      obj = ConjurePreviewActionCreators;
      result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        obj = guildId(navigation[59]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items47);
  const items48 = [sharedValue2];
  const tmpResult71 = tmp(tmp2[31]);
  stateFromStores8 = tmpResult71.useStateFromStores(items48, () => "active" === sharedValue2.getState(), []);
  const items49 = [sharedValue2];
  const tmpResult72 = tmp(tmp2[31]);
  stateFromStores9 = tmpResult72.useStateFromStores(items49, () => "background" !== sharedValue2.getState(), []);
  ref2 = obj4.useRef(Symbol("ConjureChatScene"));
  const items50 = [conjureAgentNeedsPreview, stateFromStores9, isFocused, previewAppId, projectId1];
  const effect5 = obj4.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      const tmp3 = isFocused;
      if (!tmp3) {
        const tmp5 = conjureAgentNeedsPreview;
        if (!tmp5) {
          obj = guildId(navigation[60]);
          result = obj.releaseConjurePreviewFrameHold(tmp, projectId1, current);
        }
        return () => {
          obj = releaseConjurePreviewFrame;
          result = obj.releaseConjurePreviewFrameHold(previewAppId, projectId1, current);
        };
      }
      const obj2 = guildId(navigation[60]);
      const result1 = obj2.acquireConjurePreviewFrameHold(tmp, current);
    }
  }, items50);
  const tmp174 = projectId(tmp2[61])(projectId1, guildId);
  const tmp175 = projectId(tmp2[62])(projectId1);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items51 = [guildId, navigation, tmp14];
  memo4 = obj4.useMemo(() => {
    let openHere;
    const tmp = closure_7;
    if (tmp) {
      openHere = function openHere(projectId) {
        obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[42]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        obj = guildId(navigation[42]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items51);
  const items52 = [guildId, memo4, stateFromStores];
  callback12 = obj4.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: setFrameSurface(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo4 };
      showActionSheet(obj);
    }
  }, items52);
  closure_65 = obj4.useRef(false);
  const useCallback = obj4.useCallback;
  _require = tmp84(function*(arg0, value) {
    let Z4n6LX;
    let closure_3;
    let formatToPlainString;
    let intl2;
    let obj13;
    let obj15;
    let obj2;
    let obj7;
    closure_0 = arg0;
    let closure_1 = value;
    if (1 === c6) {
      if (arg0 === 1) {
        let c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else if (!ref.current) {
        ref.current = true;
        const obj6 = { text: intl2.string(projectId(navigation[66]).qqlUiW), icon: closure_0(navigation[67]).UndoIcon };
        const open = projectId(navigation[45]).open;
        const tmp40 = projectId(navigation[45]);
        intl2 = closure_0(navigation[65]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_4, closure_0.sha), done: false };
        obj7 = closure_0(navigation[68]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[69]).presentError;
      const tmp23 = closure_0(navigation[69]);
      const intl = closure_0(navigation[65]).intl;
      presentError(intl.string(projectId(navigation[66])["PSdo+w"]));
      c5 = 0;
      ref.current = false;
      c7 = 3;
      const obj9 = { value: undefined, done: true };
      return obj9;
    } else {
      if (4 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          ref.current = false;
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c5 = 1;
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[67]).UndoIcon };
          const open2 = projectId(navigation[45]).open;
          const tmp73 = projectId(navigation[45]);
          const intl3 = closure_0(navigation[65]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[66]).Z4n6LX;
          obj15 = closure_0(navigation[70]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_4, c1), done: false };
            obj2 = closure_0(navigation[71]);
            return obj14;
          }
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        ref.current = false;
        c7 = 3;
        obj = { value, done: true };
        return obj;
      } else {
        let closure_2 = value;
        if (null != closure_2) {
          const obj12 = closure_0(navigation[69]);
          obj12.presentError(closure_2);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield "JSON";
    closure_2 = tmp4;
    let tmp55 = closure_1;
    if (closure_1 === undefined) {
      tmp55 = null;
    }
    c1 = tmp55;
    return "formatToPlainString";
  });
  const items53 = [projectId1];
  callback13 = useCallback(function() {
    return closure_0(...arguments);
  }, items53);
  const items54 = [callback13, projectId1];
  callback14 = obj4.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: setFrameSurface(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId: projectId1, onRestoreVersion: callback13 };
    showActionSheet(obj);
  }, items54);
  const tmpResult73 = tmp(tmp2[73]);
  conjureDebugPaneEnabled = tmpResult73.useConjureDebugPaneEnabled();
  const items55 = [navigation, projectId1];
  callback15 = obj4.useCallback(() => {
    obj = { projectId: projectId1 };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items55);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items56 = [frameSurface, customId];
  const memo5 = obj4.useMemo(() => {
    obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items56);
  const tmp184 = projectId(tmp2[75])(previewAppId, memo5);
  const tmp186 = frameSurfaceOptions(tmp184);
  closure_72 = tmp186;
  id = undefined;
  const tmp12Result = projectId(tmp2[76]);
  const tmp185 = frameSurfaceOptions;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp189 = null;
  if (tmp112) {
    tmp189 = previewAppId;
  }
  tmp12Result(id, tmp189);
  const tmpResult74 = tmp(tmp2[77]);
  const hasAny = tmpResult74.useConjurePreviewPresences(projectId1, previewAppId).hasAny;
  const items57 = [previewAppId];
  callback16 = obj4.useCallback(() => {
    if (null != previewAppId) {
      obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items57);
  const items58 = [projectId1];
  let id1;
  const callback17 = obj4.useCallback(() => {
    obj = ConjurePreviewActionCreators;
    obj.resumeConjurePreview(projectId1);
  }, items58);
  const useCallback2 = obj4.useCallback;
  if (tmp184 != null) {
    id1 = tmp184.id;
  }
  const items59 = [id1, stateFromStores7, projectId1];
  callback21 = useCallback2(() => {
    obj = ConjurePreviewActionCreators;
    if (stateFromStores7) {
      obj.resumeConjurePreview(projectId1);
    } else {
      id = undefined;
      const pauseConjurePreview = obj.pauseConjurePreview;
      const tmp = projectId1;
      if (id != null) {
        id = id.id;
      }
      pauseConjurePreview(tmp, id);
    }
  }, items59);
  const tmpResult75 = tmp(tmp2[32]);
  key = tmpResult75.useRoute().key;
  let tmp195;
  const tmpResult76 = tmp(tmp2[32]);
  if (tmpResult76.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp195 = onExit;
  }
  onExit = tmp195;
  const items60 = [tmp195, navigation, tmp8, projectId];
  callback18 = obj4.useCallback(() => {
    if (null != pendingNativeCreate) {
      obj = conjurePendingNativeCreate;
      result = obj.abandonPendingNativeCreate(projectId);
    }
    if (null != onExit) {
      tmp5();
    } else {
      navigation.goBack();
    }
  }, items60);
  const items61 = [callback18, projectId1];
  callback19 = obj4.useCallback(() => {
    authStore2(projectId1);
    callback18();
  }, items61);
  const items62 = [tmp41];
  const items63 = [projectId1];
  const tmpResult77 = tmp(tmp2[31]);
  stateFromStores10 = tmpResult77.useStateFromStores(items62, () => ConjureProjectStore.isProjectDeleting(projectId1), items63);
  const items64 = [stateFromStores10, callback19, projectId1, guildId, tmp14, navigation];
  const effect6 = obj4.useEffect(() => {
    const tmp = stateFromStores10 && isShowingProject(projectId1, guildId, closure_7, navigation);
    if (tmp) {
      callback19();
    }
  }, items64);
  let obj7 = {
    projectId: projectId1,
    home: tmp201,
    isShowing() {
      return isShowingProject(projectId1, guildId, closure_7, navigation);
    },
    onBack: callback18,
    onClose: callback19
  };
  tmp201 = null;
  const tmp12Result12 = projectId(tmp2[79]);
  if (!tmp14) {
    tmp201 = guildId;
  }
  tmp12Result12(obj7);
  const tmp203 = projectId(tmp2[80])({ projectId: projectId1 });
  preview = tmp203;
  const effect7 = obj4.useEffect(() => () => {
    obj = projectId(navigation[63]);
    return obj.hideActionSheet(guildId(navigation[81]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult78 = tmp(tmp2[82]);
  conjurePreviewOpenDestination = tmpResult78.useConjurePreviewOpenDestination(stateFromStores, memo2);
  id2 = undefined;
  if (stateFromStores != null) {
    id2 = stateFromStores.id;
  }
  const items65 = [setMode];
  const items66 = [id2];
  const tmpResult79 = tmp(tmp2[31]);
  stateFromStores11 = tmpResult79.useStateFromStores(items65, () => ConjurePinnedAppsStore.isPinned(id2), items66);
  result3 = tmp208 || "bot" === activeMode;
  if (result3) {
    const tmpResult80 = tmp(tmp2[83]);
    result3 = tmpResult80.canPinConjureProjectToRail(stateFromStores, true);
  }
  const items67 = [conjurePreviewOpenDestination, result3, stateFromStores, stateFromStores11];
  const memo6 = obj4.useMemo(() => {
    let intl;
    let intl2;
    let tmp3;
    let user;
    function onPress() {
      obj = guildId(navigation[84]);
      return obj.openConjureDestination(conjurePreviewOpenDestination);
    }
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    if ("app_channel" === type) {
      tmp3 = { onPress, label: "t", IconComponent: "default" };
      const obj2 = { onPress, label: "t", IconComponent: "default" };
    } else if (result3) {
      if (null != stateFromStores) {
        const tmp4 = stateFromStores11;
        if (tmp4) {
          const obj3 = {
            onPress() {
                    obj = guildId(navigation[85]);
                    return obj.openConjurePinnedAppNative(user.id);
                  },
            label: intl2.string(_modDef4499.g9lhyb),
            IconComponent: "t"
          };
          intl2 = intl7.intl;
          obj = obj3;
        } else {
          obj = {
            onPress() {
                    obj = guildId(navigation[85]);
                    return obj.pinConjureApp(user.id, user.name);
                  },
            label: intl.string(_modDef4499.srLfk0),
            IconComponent: PinUprightIcon.PinUprightIcon
          };
          intl = intl7.intl;
        }
        tmp3 = obj;
      }
    }
    return tmp3;
  }, items67);
  if (memo6 != null) {
    onPress = memo6.onPress;
  }
  active = stateFromStores1(projectId1).active;
  const tmpResult81 = tmp(tmp2[87]);
  conjureControlActive = tmpResult81.useConjureControlActive(projectId1);
  const items68 = [sharedValue1];
  let tmp213 = null;
  const tmpResult82 = tmp(tmp2[31]);
  const stateFromStores12 = tmpResult82.useStateFromStores(items68, () => sharedValue1.isDeviceMuted());
  if (!tmp115) {
    tmp213 = null;
    if (tmp112) {
      tmp213 = null;
      if ("widget" === activeMode) {
        tmp213 = null;
        if ("available" === availability.profileState) {
          tmp213 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp213;
  const tmp214 = projectId(tmp2[88])(tmp213);
  pending = tmp214.pending;
  refresh = tmp214.refresh;
  const items69 = [active, projectId1];
  callback20 = obj4.useCallback(() => {
    const tmp = active;
    if (tmp) {
      previewAppId(projectId1);
    } else {
      gesture(projectId1);
    }
  }, items69);
  conjureAppSoundToggle = null;
  if (!tmp115) {
    conjureAppSoundToggle = null;
    if (tmp112) {
      conjureAppSoundToggle = null;
      if ("frame" === activeMode) {
        conjureAppSoundToggle = null;
        if (!stateFromStores7) {
          conjureAppSoundToggle = null;
          if (tmp185(tmp184)) {
            conjureAppSoundToggle = null;
            const tmpResult83 = tmp(tmp2[89]);
            if (tmpResult83.showsFrameSoundToggle(tmp184)) {
              const tmpResult84 = tmp(tmp2[90]);
              conjureAppSoundToggle = tmpResult84.getConjureAppSoundToggle(tmp184.id, tmp184.data.userMuted, stateFromStores12);
            }
          }
        }
      }
    }
  }
  const items70 = [activeMode, conjureControlActive, active, tmp115, tmp126, callback16, callback20, tmp112, tmp186, stateFromStores7, refresh, conjureAppSoundToggle, tmp213, pending];
  const items71 = [activeMode, hasItem1, conjureDebugPaneEnabled, guildId, callback15, callback14, callback12, callback8, callback21, tmp203, stateFromStores7, stateFromStores];
  const memo7 = obj4.useMemo(() => {
    let intl;
    let intl2;
    let string;
    let tmp34;
    const tmp = closure_40;
    if (!tmp) {
      const tmp2 = closure_39;
      if (tmp2) {
        const items = [];
        if ("frame" === activeMode) {
          const tmp16 = closure_72 && !stateFromStores7;
          if (tmp16) {
            const push2 = items.push;
            const obj2 = { key: "reload", IconComponent: RefreshIcon.RefreshIcon, accessibilityLabel: intl2.string(_modDef4499.FZIHQN), onPress: callback16 };
            intl2 = intl7.intl;
            push2(obj2);
          }
          const tmp26 = closure_46;
          if (tmp26) {
            const push3 = items.push;
            const obj3 = { key: "annotate", IconComponent: ExperimentalDirectSelectIcon.ExperimentalDirectSelectIcon, accessibilityLabel: string(conjureControlActive ? tmp34.agwlrD : tmp34["XWU+XF"]), active, disabled: conjureControlActive, onPress: callback20 };
            const intl3 = intl7.intl;
            string = intl3.string;
            tmp34 = _modDef4499;
            push3(obj3);
          }
          const tmp38 = conjureAppSoundToggle;
          if (null != conjureAppSoundToggle) {
            const obj7 = { key: "sound", IconComponent: null, accessibilityLabel: null, onPress: null };
            ({ IconComponent: obj4.IconComponent, accessibilityLabel: obj4.accessibilityLabel, onPress: obj4.onPress } = tmp38);
            items.push(obj7);
          }
        } else {
          const tmp6 = "widget" === tmp3 && null != widgetApplicationId;
          if (tmp6) {
            const push = items.push;
            obj = { key: "refresh-widget", IconComponent: RefreshIcon.RefreshIcon, accessibilityLabel: intl.string(_modDef4499["/nOi5n"]), disabled: pending, onPress: refresh };
            intl = intl7.intl;
            push(obj);
          }
        }
        return items;
      }
    }
    return [];
  }, items70);
  const callback22 = obj4.useCallback(() => {
    let obj3;
    let tmp15;
    let tmp17;
    let tmp3;
    let tmp9;
    if (null != stateFromStores) {
      const obj2 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: tmp15(tmp17, obj3) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj3 = { project: tmp, guildId, openChat: callback8, pausePreview: tmp3, onHistory: callback14, onMakeCopy: callback12, onDebug: tmp9, preview };
      tmp3 = null;
      tmp15 = closure_26;
      tmp17 = ConjureProjectMoreSheetDefault;
      if ("frame" === activeMode) {
        tmp3 = null;
        if (hasItem1) {
          tmp3 = { paused: stateFromStores7, onToggle: callback21 };
          obj = { paused: stateFromStores7, onToggle: callback21 };
        }
      }
      tmp9 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp9 = callback15;
      }
      showActionSheet(obj2);
    }
  }, items71);
  let tmp220Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[65]).intl;
    if (!projectExists) {
      if (!tmp49) {
        if (!result) {
          let uk6jhJ;
          if (tmp78 !== projectId1) {
            uk6jhJ = tmp12(tmp2[66]).G1WwgK;
          }
          tmp220Result = tmp220(uk6jhJ);
        }
      }
    }
    uk6jhJ = tmp12(tmp2[66]).uk6jhJ;
  }
  if (tmp117) {
    tmp117 = !tmp115;
  }
  closure_92 = tmp117;
  const items72 = [tmp195, callback11, tmp117];
  let tmp222 = "guild" === install_scope;
  const callback23 = obj4.useCallback(() => {
    let flag;
    const tmp = closure_92;
    if (tmp) {
      callback11();
      flag = true;
    } else {
      flag = null != onExit;
      if (flag) {
        tmp2();
        flag = true;
      }
    }
    return flag;
  }, items72);
  if (tmp222) {
    const publish = tmp174.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp222 = true === adds;
  }
  if (tmp222) {
    const status = tmp174.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp222 = true !== safetyHold;
  }
  if (tmp222) {
    tmp222 = !tmp174.publish.awaitingApproval;
  }
  let obj8 = { onLayout: callback6, children: items73 };
  items73 = [setFrameSurface(closure_38, { onBackPress: callback23 }), ];
  let obj9 = { onBack: callback18, title: setFrameSurface(tmp12Result14, { project: tmp230, title: tmp220Result, onPress: callback22 }), actions: tmp227Result };
  tmp230 = null;
  const tmp12Result13 = projectId(tmp2[52]);
  tmp12Result14 = projectId(tmp2[93]);
  if (!tmp175) {
    tmp230 = stateFromStores;
  }
  tmp227Result = null;
  if (null != stateFromStores) {
    tmp227Result = null;
    if (!tmp175) {
      tmp227Result = null;
      if (null == tmp64) {
        if (!tmp222) {
          let obj10 = { project: stateFromStores, button: tmp174 };
          tmp227Result = tmp227(tmp12(tmp2[94]), obj10);
        } else {
          tmp227Result = null;
          if (true === preview_ready) {
            tmp227Result = null;
            if (!tmp113) {
              if (availability.modes.length > 0 || tmp107) {
                tmp227Result = null;
              }
            }
          }
        }
      }
    }
  }
  items73[1] = setFrameSurface(tmp12Result13, obj9);
  const tmp225Result = appChannel(sharedValue, obj8);
  let tmp227Result15 = null;
  if (projectId(tmp2[95])()) {
    tmp227Result15 = tmp227(tmp12(tmp2[96]), {});
  }
  const items74 = [stateFromStores8, result, isFocused, projectId1];
  const effect8 = obj4.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores8;
      if (tmp2) {
        const tmp3 = c5;
        if (!tmp3) {
          return map1(projectId1);
        }
      }
    }
  }, items74);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_93 = tmp236;
  const items75 = [true === routeFocused && isFocused && !result, projectId1];
  const effect9 = obj4.useEffect(() => {
    if (closure_93) {
      obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId1);
      return () => {
        obj = guildId(navigation[34]);
        return obj.clearGlobalChatProject(projectId1);
      };
    }
  }, items75);
  const items76 = [guildId, projectId1, tmp14, result, isFocused];
  const effect10 = obj4.useEffect(() => {
    const tmp = closure_7;
    if (!tmp) {
      const tmp2 = isFocused;
      if (tmp2) {
        const tmp3 = c5;
        if (!tmp3) {
          obj = ConjureActionCreators;
          result = obj.setSelectedProjectForGuild(guildId, projectId1);
          return () => {
            obj = guildId(navigation[34]);
            return obj.setSelectedProjectForGuild(closure_1_0, null);
          };
        }
      }
    }
  }, items76);
  if (null != tmp8) {
    let obj11 = { style: tmp20.contentBare, children: items77 };
    items77 = [tmp227Result15, tmp225Result, ];
    let obj12 = { style: items78, children: appChannel(sharedValue, obj13) };
    items78 = [, ];
    ({ content: arr99[0], centered: arr99[1] } = tmp20);
    obj13 = { style: tmp20.listError, children: items79 };
    let obj14 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
    items79 = [setFrameSurface(tmp(tmp2[97]).Text, obj14), ];
    let obj15 = { variant: "secondary", size: "sm", text: intl6.string(tmp12(tmp2[66])["WFJ/vb"]), onPress: tmp8.retry };
    const Button2 = tmp(tmp2[98]).Button;
    intl6 = tmp(tmp2[65]).intl;
    items79[1] = setFrameSurface(Button2, obj15);
    items77[2] = setFrameSurface(sharedValue, obj12);
    obj16 = obj11;
  } else {
    let obj22;
    if (!projectExists) {
      if (!result) {
        if (tmp78 !== projectId1) {
          if (!tmp175) {
            obj16 = { style: tmp20.contentBare, children: items80 };
            items80 = [tmp227Result15, tmp225Result, ];
            const obj17 = { style: items81, children: tmp227Result16 };
            items81 = [, ];
            ({ content: arr80[0], centered: arr80[1] } = tmp20);
            if (tmp49) {
              tmp227Result16 = tmp227(pendingNativeCreate, {});
            } else {
              const obj18 = { style: tmp20.listError, children: items82 };
              const obj19 = { variant: "heading-lg/semibold", color: "text-default", children: intl2.string(projectId(tmp2[66]).G1WwgK) };
              const Text = tmp(tmp2[97]).Text;
              intl2 = tmp(tmp2[65]).intl;
              items82 = [setFrameSurface(Text, obj19), , ];
              const obj20 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(projectId(tmp2[66]).fINulo) };
              const Text2 = tmp(tmp2[97]).Text;
              intl3 = tmp(tmp2[65]).intl;
              items82[1] = setFrameSurface(Text2, obj20);
              const obj21 = {
                variant: "secondary",
                size: "sm",
                text: intl4.string(projectId(tmp2[66])["WFJ/vb"]),
                onPress() {
                              let missingConjureProjectNow;
                              obj = ConjureActionCreators;
                              if (closure_7) {
                                missingConjureProjectNow = obj.fetchMissingConjureProjectNow(projectId1);
                              } else {
                                missingConjureProjectNow = obj.listGuildProjects(guildId);
                              }
                              return missingConjureProjectNow;
                            }
              };
              const Button = tmp(tmp2[98]).Button;
              intl4 = tmp(tmp2[65]).intl;
              items82[2] = setFrameSurface(Button, obj21);
              tmp227Result16 = tmp225(tmp226, obj18);
            }
            items80[2] = setFrameSurface(sharedValue, obj17);
          }
        }
      }
    }
    if (null != tmp64) {
      if (!tmp175) {
        if (projectExists) {
          obj22 = { style: tmp20.contentBare, children: items83 };
          items83 = [tmp227Result15, tmp225Result, ];
          const obj23 = { style: items84, children: appChannel(sharedValue, obj24) };
          items84 = [, ];
          ({ content: arr83[0], centered: arr83[1] } = tmp20);
          obj24 = { style: tmp20.externalAppPanel, children: items85 };
          const obj25 = { variant: "heading-lg/semibold", color: "text-default", children: tmp64.title };
          items85 = [setFrameSurface(tmp(tmp2[97]).Text, obj25), ];
          const obj26 = { variant: "body-md/normal", color: "text-muted", children: tmp64.body };
          items85[1] = setFrameSurface(tmp(tmp2[97]).Text, obj26);
          items83[2] = setFrameSurface(sharedValue, obj23);
        }
        obj16 = obj22;
      }
    }
    if (!tmp175) {
      let tmp227Result20;
      if (!projectExists) {
        obj22 = obj27;
      }
      obj27 = { style: tmp20.editor, children: items96 };
      const obj29 = { style: items86, pointerEvents: "none", children: tmp227Result15 };
      items86 = [tmp20.contentBare, absoluteFill.absoluteFill];
      const obj28 = { style: tmp20.editorStage, children: items87 };
      items87 = [setFrameSurface(sharedValue, obj29), tmp225Result, ];
      const obj30 = { style: tmp20.previewClip, children: appChannel(View, obj31) };
      obj31 = { style: items88, children: items91 };
      items88 = [tmp20.editor, animatedStyle];
      View = tmp12(tmp2[20]).View;
      if (!tmp115) {
        const items89 = [tmp20.stage, ];
        const tmp243 = tmp115 && tmp20.dockedStage;
        items89[1] = tmp243;
        const obj32 = { style: items89, children: appChannel(InsetFrameCard, obj33) };
        let tmp227Result17 = null;
        obj33 = { bare: tmp115, children: items90 };
        InsetFrameCard = tmp(tmp2[23]).InsetFrameCard;
        if (tmp113) {
          const obj34 = { style: tmp20.centered, children: setFrameSurface(pendingNativeCreate, {}) };
          tmp227Result17 = tmp227(tmp226, obj34);
        }
        items90 = [tmp227Result17, , ];
        let tmp227Result18 = null;
        if (tmp124) {
          tmp227Result18 = null;
          if (null != previewAppId) {
            const obj35 = { style: tmp124 && "frame" === activeMode ? tmp20.pane : tmp20.paneBackstage, pointerEvents: str13, accessibilityElementsHidden: !tmp126, importantForAccessibility: str14, children: setFrameSurface(PreviewFrame, obj36) };
            str13 = "none";
            if (tmp126) {
              str13 = "auto";
            }
            str14 = "no-hide-descendants";
            if (tmp126) {
              str14 = "auto";
            }
            obj36 = { applicationId: previewAppId, projectId: projectId1, frameSurface, launch: frameLaunchParams, onLoadEnd: tmp247, visible: tmp126, canLaunch: isFocused && stateFromStores9 || conjureAgentNeedsPreview, moved: "settled" === conjureMoveSettlingState };
            tmp247 = undefined;
            PreviewFrame = tmp(tmp2[99]).PreviewFrame;
            if ("loaded" !== tmp94) {
              if (tmp124 && "frame" === activeMode) {
                tmp247 = callback5;
              }
            }
            if (tmp126) {
              tmp126 = "full" !== first3;
            }
            if (tmp126) {
              tmp126 = isFocused;
            }
            if (tmp126) {
              tmp126 = stateFromStores9;
            }
            tmp227Result18 = tmp227(tmp226, obj35);
          }
        }
        items90[1] = tmp227Result18;
        let tmp227Result19 = null;
        if (tmp112) {
          tmp227Result19 = null;
          if (null != previewAppId) {
            tmp227Result19 = null;
            if (!(tmp124 && "frame" === activeMode)) {
              const obj37 = { style: tmp20.pane, children: setFrameSurface(projectId(tmp2[99]), obj38) };
              obj38 = { projectId: projectId1, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp82, botInstall: memo, waitingForPreviewBot: tmp122, moveSettling: conjureMoveSettlingState, paused: stateFromStores7, onResume: callback17 };
              tmp227Result19 = tmp227(tmp226, obj37);
            }
          }
        }
        items90[2] = tmp227Result19;
        tmp227Result20 = tmp227(tmp226, obj32);
      } else {
        tmp227Result20 = null;
      }
      items91 = [tmp227Result20, ];
      let tmp225Result4 = null;
      if (!tmp115) {
        tmp225Result4 = null;
        if (tmp112) {
          tmp225Result4 = null;
          if (null != stateFromStores) {
            let num4;
            let tmp225Result3;
            let tmp227Result21 = null;
            if (memo1.length > 1) {
              tmp227Result21 = null;
              if (hasAny) {
                tmp227Result21 = null;
                if (null != onPress) {
                  const obj39 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id3 };
                  id3 = null;
                  const tmp12Result15 = projectId(tmp2[100]);
                  if (tmp186) {
                    id3 = tmp184.id;
                  }
                  tmp227Result21 = tmp227(tmp12Result15, obj39);
                }
              }
            }
            const items92 = [tmp227Result21, ];
            let num3 = 0;
            if (memo1.length > 1) {
              num3 = 1;
            }
            if (!hasAny) {
              num4 = 0;
            } else {
              num4 = 1;
              if (memo1.length > 1) {
                num4 = 1;
              }
            }
            let num5 = 0;
            if (null != onPress) {
              num5 = 1;
            }
            if (1 < num3 + num4 + num5) {
              const items93 = [tmp20.previewControlsRow, ];
              const obj40 = { style: items93, children: items94 };
              const tmp261 = memo1.length <= 1 && tmp20.previewControlsCentered;
              items93[1] = tmp261;
              let tmp227Result22 = null;
              if (memo1.length > 1) {
                const obj41 = { targets: memo1, activeTarget: memo2, projectName, onSelect: callback3, onSwipe: callback4, inline: true };
                const tmp12Result16 = projectId(tmp2[101]);
                if (projectName == null) {
                  projectName = "";
                }
                tmp227Result22 = tmp227(tmp12Result16, obj41);
              }
              items94 = [tmp227Result22, , ];
              let tmp227Result23 = null;
              if (hasAny) {
                if (memo1.length <= 1) {
                  const obj42 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id4, inline: true };
                  id4 = null;
                  const tmp12Result17 = projectId(tmp2[100]);
                  if (tmp186) {
                    id4 = tmp184.id;
                  }
                  tmp227Result23 = tmp227(tmp12Result17, obj42);
                } else {
                  tmp227Result23 = null;
                }
              }
              items94[1] = tmp227Result23;
              let tmp227Result24 = null;
              if (null != memo6) {
                const obj43 = { onPress: null, label: null, IconComponent: null, inline: true };
                ({ onPress: obj79.onPress, label: obj79.label, IconComponent: obj79.IconComponent } = memo6);
                tmp227Result24 = tmp227(tmp12(tmp2[102]), obj43);
              }
              items94[2] = tmp227Result24;
              tmp225Result3 = tmp225(tmp226, obj40);
            } else {
              let tmp227Result25 = null;
              if (hasAny) {
                const obj44 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id5 };
                id5 = null;
                const tmp12Result18 = projectId(tmp2[100]);
                if (tmp186) {
                  id5 = tmp184.id;
                }
                tmp227Result25 = tmp227(tmp12Result18, obj44);
              }
              const items95 = [tmp227Result25, , ];
              let tmp227Result26 = null;
              if (memo1.length > 1) {
                const obj45 = { targets: memo1, activeTarget: memo2, projectName: str18, onSelect: callback3, onSwipe: callback4 };
                str18 = projectName;
                const tmp12Result19 = projectId(tmp2[101]);
                if (projectName == null) {
                  str18 = "";
                }
                tmp227Result26 = tmp227(tmp12Result19, obj45);
              }
              items95[1] = tmp227Result26;
              let tmp227Result27 = null;
              if (null != memo6) {
                const obj46 = { onPress: null, label: null, IconComponent: null };
                ({ onPress: obj74.onPress, label: obj74.label, IconComponent: obj74.IconComponent } = memo6);
                tmp227Result27 = tmp227(tmp12(tmp2[102]), obj46);
              }
              const obj47 = { children: items95 };
              items95[2] = tmp227Result27;
              tmp225Result3 = tmp225(tmp250, obj47);
            }
            const obj48 = { children: items92 };
            items92[1] = tmp225Result3;
            tmp225Result4 = tmp225(tmp250, obj48);
          }
        }
      }
      items91[1] = tmp225Result4;
      items87[2] = setFrameSurface(sharedValue, obj30);
      items96 = [appChannel(sharedValue, obj28), , ];
      let tmp227Result28 = null;
      if (!tmp115) {
        tmp227Result28 = null;
        if (first > 0) {
          let _Math = Math;
          const obj49 = { projectId: projectId1, bottomOffset: Math.max(0, first - projectId(tmp2[22]).space.PX_12), chatOpen: tmp115 || tmp117, hidden: tmp115 || tmp117 || !isFocused || !stateFromStores8, onOpenChat: callback8 };
          const tmp12Result20 = projectId(tmp2[103]);
          tmp227Result28 = tmp227(tmp12Result20, obj49, projectId1);
        }
      }
      items96[1] = tmp227Result28;
      const obj50 = { projectId: projectId1, guildId: projectGuildId, progress: sharedValue3, snap: first3, docked: tmp115, top: sum, keyboardHeight: tmp21, themeGradient: tmp227Result15, onSnapChange: callback10, onDragDismissKeyboard: callback9, onClose: callback11, onRestingHeightChange: tmp19, onTravelChange: tmp136, onSwipeSurface: tmp271, bar: setFrameSurface(tmp12Result22, obj51), children: setFrameSurface(sharedValue, obj52) };
      tmp271 = undefined;
      const tmp12Result21 = projectId(tmp2[53]);
      if (memo1.length > 1) {
        tmp271 = callback4;
      }
      obj51 = { projectId: projectId1, guildId: projectGuildId, paused: tmp273, surfaceActions: memo7, onOpenMenu: callback22, onOpenChat: callback7 };
      tmp273 = tmp118;
      tmp12Result22 = projectId(tmp2[104]);
      if (!(tmp115 || tmp117)) {
        tmp273 = !isFocused;
      }
      if (!tmp273) {
        tmp273 = !stateFromStores8;
      }
      obj52 = { style: tmp20.chatPane, children: setFrameSurface(Provider, obj53) };
      obj53 = { value: tmp174.publishOptions, children: setFrameSurface(Provider2, obj54) };
      Provider = tmp(tmp2[105]).ConjurePublishActionContext.Provider;
      obj54 = { value: projectId1, children: setFrameSurface(projectId(tmp2[107]), obj55) };
      Provider2 = tmp(tmp2[106]).ConjureFileMentionProjectContext.Provider;
      obj55 = { projectId: projectId1, transcriptTopInset: sum1, onRestoreVersion: callback13, hidden: !(tmp115 || tmp117), composerRef: ref, onComposerFocusChange: callback };
      items96[2] = setFrameSurface(tmp12Result21, obj50);
    }
    const obj56 = { style: tmp20.contentBare, children: items97 };
    items97 = [tmp227Result15, tmp225Result, ];
    const obj57 = { style: items98, children: setFrameSurface(sharedValue, obj58) };
    items98 = [, ];
    ({ content: arr97[0], centered: arr97[1] } = tmp20);
    obj58 = { style: tmp20.listError, children: setFrameSurface(Text3, obj59) };
    obj59 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(projectId(tmp2[66]).Y2sGrh) };
    Text3 = tmp(tmp2[97]).Text;
    intl5 = tmp(tmp2[65]).intl;
    items97[2] = setFrameSurface(sharedValue, obj57);
    obj27 = obj56;
  }
  return appChannel(sharedValue, obj16);
};
