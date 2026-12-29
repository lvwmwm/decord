// Module ID: 19535
// Function ID: 19536
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 5579, 2127, 8040, 19536, 8071, 7992, 5552, 8052, 8000, 5256, 5580, 21, 1383, 12138, 1662, 5398, 575, 19537, 1509, 19538, 19547, 1637, 19548, 1651, 1715, 504, 1510, 19549, 7987, 11024, 7836, 11050, 19551, 19552, 15616, 19554, 19555, 5584, 19556, 6117, 5553, 8025, 11323, 11086, 19557, 5837, 19559, 19560, 5952, 5937, 5943, 1189, 8072, 8070, 8024, 19567, 19573, 5835, 11022, 1114, 4499, 12215, 11277, 6116, 11271, 11282, 11270, 19574, 8003, 14353, 19575, 18990, 15189, 19576, 19578, 19583, 19596, 11030, 8026, 15533, 12182, 12183, 12926, 19597, 19599, 19600, 9303, 19625, 5926, 5940, 19626, 19646, 19647, 19649, 19650, 19652, 11075, 11180, 19665, 5544, 5543, 7057, 2]
// Exports: default

// Module 19535 (ConjureChatScene)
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
import ConjureActionCreators from "ConjureActionCreators" /* 7987 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8003 */;
import releaseConjurePreviewFrame from "releaseConjurePreviewFrame" /* 8024 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 8070 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 8072 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import ConjureRemix from "ConjureRemix" /* 11024 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11270 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12138 */;
import RefreshIcon from "RefreshIcon" /* 12926 */;
import restartFrames from "restartFrames" /* 15189 */;
import InsetFrame from "InsetFrame" /* 19537 */;
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 19538 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19555 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19557 */;
import ConjureEditorChatSheet from "ConjureEditorChatSheet" /* 19560 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19583 */;
import ExperimentalDirectSelectIcon from "ExperimentalDirectSelectIcon" /* 19597 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5579 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8040 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19536 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 8071 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7992 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8052 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8000 */;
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
let closure_24;
let closure_25;
let closure_26;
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
({ jsx: closure_24, jsxs: closure_25, Fragment: closure_26 } = Fragment);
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
let closure_30 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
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
let closure_32 = { code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})" };
let closure_33 = { code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_34 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})" };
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
  let c30;
  let c51;
  let closure_8;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let id2;
  let id3;
  let id4;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isResolving;
  let items67;
  let items71;
  let items72;
  let items73;
  let items74;
  let items75;
  let items76;
  let items77;
  let items78;
  let items79;
  let items80;
  let items81;
  let items82;
  let items84;
  let items85;
  let items88;
  let items90;
  let items91;
  let items92;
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
  let tmp144;
  let tmp157;
  let tmp158;
  let tmp159;
  let tmp160;
  let tmp161;
  let tmp162;
  let tmp198;
  let tmp220Result;
  let tmp220Result16;
  let tmp223;
  let tmp240;
  let tmp264;
  let tmp266;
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
  let tmp76;
  let tmp89;
  let tmp90;
  let tmp92;
  let tmp93;
  let top;
  let widgetApplicationId;
  const f121180 = () => {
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
  c30 = undefined;
  let closure_31;
  let callback2;
  let first3;
  closure_34 = undefined;
  let c36;
  let closure_37;
  let closure_38;
  let closure_39;
  let closure_40;
  let stateFromStores5;
  let conjureAgentNeedsPreview;
  let closure_43;
  let hasItem1;
  let closure_45;
  let result2;
  let first5;
  let memo1;
  let memo2;
  let callback3;
  c51 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let stateFromStores6;
  let stateFromStores7;
  let ref2;
  let memo4;
  let callback12;
  let closure_64;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let id;
  let closure_71;
  let callback16;
  let callback21;
  let key;
  onExit = undefined;
  let callback18;
  let callback19;
  let stateFromStores8;
  let preview;
  let conjurePreviewOpenDestination;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback20;
  let conjureAppSoundToggle;
  let closure_88;
  let closure_89;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  obj = guildId(navigation[22]);
  navigation = obj.useNavigation();
  let obj2 = guildId(navigation[23]);
  let pendingNativeCreate = obj2.usePendingNativeCreate(projectId);
  let projectId1;
  if (pendingNativeCreate != null) {
    projectId1 = pendingNativeCreate.projectId;
  }
  if (projectId1 == null) {
    projectId1 = projectId;
  }
  const tmpResult = tmp(tmp2[23]);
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
        obj = guildId(navigation[23]);
        return obj.abandonPendingNativeCreate(projectId);
      };
    }
  }, items1);
  const context = obj4.useContext(projectId(tmp2[24]));
  const tmp14 = null != context;
  closure_7 = tmp14;
  let tmp15 = projectId(tmp2[25])();
  ({ top, bottom } = tmp15);
  let tmp16 = projectId1;
  let tmp17 = projectId1(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = tmp17[1];
  const tmp20 = c30(bottom, first);
  const tmp21 = projectId(tmp2[26])();
  absoluteFill = tmp21;
  const tmpResult39 = tmp(tmp2[18]);
  sharedValue = tmpResult39.useSharedValue(false);
  const tmpResult40 = tmp(tmp2[18]);
  sharedValue1 = tmpResult40.useSharedValue(false);
  const tmpResult41 = tmp(tmp2[18]);
  sharedValue2 = tmpResult41.useSharedValue(false);
  const items2 = [sharedValue1, sharedValue2];
  const callback = obj4.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items2);
  let tmp26 = projectId1(obj4.useState(0), 2);
  first1 = tmp26[0];
  const items3 = [callback2, sharedValue1, sharedValue2];
  let c0;
  let c1;
  const tmp28 = tmp26[1];
  [tmp30, tmp31, tmp32] = items3;
  let obj3 = { onStart: ConjureChatSceneTsx1, onEnd: ConjureChatSceneTsx2 };
  const tmpResult42 = tmp(tmp2[27]);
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
  const items5 = [first3, sharedValue1, sharedValue, sharedValue2, , , ];
  const useKeyboardHandler = tmpResult42.useKeyboardHandler;
  items5[4] = tmp(tmp2[28]).scheduleOnRN;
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
  const items8 = [views];
  const items9 = [projectId1];
  const tmpResult43 = tmp(tmp2[29]);
  stateFromStores = tmpResult43.useStateFromStores(items8, () => {
    let project = ConjureProjectStore.getProject(projectId1);
    if (project == null) {
      project = null;
    }
    return project;
  }, items9);
  const tmpResult44 = tmp(tmp2[30]);
  isFocused = tmpResult44.useIsFocused();
  let tmp45 = null;
  const useTrackConjureBuilderOpened = tmp(tmp2[31]).useTrackConjureBuilderOpened;
  tmp(tmp2[31]);
  if (isFocused) {
    tmp45 = null;
    if (!result) {
      tmp45 = projectId1;
    }
  }
  const trackConjureBuilderOpened = useTrackConjureBuilderOpened(tmp45, entryPoint, () => isShowingProject(projectId1, guildId, closure_7, navigation));
  const items10 = [tmp41];
  const items11 = [projectId1];
  const tmpResult46 = tmp(tmp2[29]);
  const stateFromStoresObject = tmpResult46.useStateFromStoresObject(items10, () => {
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
  const tmpResult47 = tmp(tmp2[29]);
  stateFromStores1 = tmpResult47.useStateFromStores(items12, () => {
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
  const tmpResult48 = tmp(tmp2[29]);
  let tmp49 = tmpResult48.useStateFromStores(items14, () => {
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
  const items16 = [tmp41, previewAppChannels];
  const items17 = [projectId1];
  const tmpResult49 = tmp(tmp2[29]);
  const stateFromStores2 = tmpResult49.useStateFromStores(items16, () => {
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
  const useApplication = tmp(tmp2[34]).useApplication;
  tmp(tmp2[34]);
  isLoading = useApplication(tmp55).isLoading;
  const items18 = [activeMode];
  const items19 = [projectId1];
  const tmpResult51 = tmp(tmp2[29]);
  const stateFromStores3 = tmpResult51.useStateFromStores(items18, () => ConjurePublishStatusStore.getPublishStatus(projectId1), items19);
  const items20 = [availability];
  const items21 = [projectId1];
  const tmpResult52 = tmp(tmp2[29]);
  const stateFromStores4 = tmpResult52.useStateFromStores(items20, () => ConjureLastPublishStatusStore.getPublishStatus(projectId1), items21);
  const tmpResult53 = tmp(tmp2[35]);
  const fallbackConjurePublishStatus = tmpResult53.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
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
  const tmp64 = projectId(tmp2[36])(projectId1);
  let value = view.get(projectId1);
  if (value == null) {
    value = null;
  }
  const items22 = [projectId1];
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
  }, items22);
  let obj5 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp62, initialSelection: value, onSelectionChange: callback1 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[37]).useConjurePreviewMode;
  tmp(tmp2[37]);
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
  const tmpResult55 = tmp(tmp2[38]);
  const conjurePreviewModeRequests = tmpResult55.useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult56 = tmp(tmp2[39]);
  const conjureTraceRequests = tmpResult56.useConjureTraceRequests(projectId1, () => {
    obj = { projectId: projectId1 };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp76, c30] = tmp16(obj4.useState(null), 2);
  tmp16(obj4.useState(null), 2);
  const tmp16Result8 = tmp16(obj4.useState(null), 2);
  closure_31 = tmp16Result8[1];
  const items23 = [projectId1, tmp14, stateFromStores1, result];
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
      project.then(() => closure_1_30(projectId1), () => closure_1_31(projectId1));
    }
  }, items23);
  const tmp80 = null != previewAppId && null != projectId(tmp2[41])(previewAppId);
  const items24 = [projectId1, guildId];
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
            const obj4 = tmp3(navigation[42]);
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
            const open = projectId(navigation[43]).open;
            const tmp7 = projectId(navigation[43]);
            obj2 = tmp3(navigation[42]);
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
  }), items24);
  const tmp16Result9 = tmp16(obj4.useState("closed"), 2);
  first3 = tmp16Result9[0];
  closure_34 = tmp86;
  ref = obj4.useRef(null);
  [tmp89, tmp90] = tmp16(obj4.useState(false), 2);
  tmp16(obj4.useState(false), 2);
  [tmp92, tmp93] = tmp16(obj4.useState(f121180), 2);
  c36 = tmp93;
  let tmp94 = "waiting" === tmp92;
  closure_37 = tmp94;
  tmp16(obj4.useState(f121180), 2);
  const first4 = tmp16(obj4.useState(projectId1), 2)[0];
  tmp16(obj4.useState(projectId1), 2);
  const tmp82 = pendingNativeCreate;
  if (first4 !== projectId1) {
    const tmpResult57 = tmp(tmp2[23]);
    let result1 = tmpResult57.isResolvedPendingNativeCreate(first4, projectId1);
    tmp97(projectId1);
    if (!result1) {
      tmp16Result9[1]("closed");
      tmp90(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp93(str);
    }
  } else {
    const tmp98 = null == stateFromStores2 || true === preview_ready || tmp94;
    if (!tmp98) {
      tmp93("waiting");
    }
  }
  let tmp105 = 0 === availability.modes.length;
  if (tmp105) {
    let tmp106 = "automod" === surface;
    if (!tmp106) {
      let tmp107 = null == surface;
      if (tmp107) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[44]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp107 = true === hasItem;
      }
      tmp106 = tmp107;
    }
    tmp105 = tmp106;
  }
  const tmp110 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp105);
  closure_38 = tmp110;
  let tmp111 = null == stateFromStores2 && first2 !== projectId1;
  if (!tmp111) {
    tmp111 = tmp81 && null != previewAppId && isResolving;
  }
  let tmp113 = tmp94;
  if (!tmp113) {
    tmp113 = !tmp110 && !tmp111;
  }
  let tmp115 = "closed" !== first3;
  closure_39 = tmp113;
  closure_40 = tmp116;
  const items25 = [isLoading];
  const items26 = [projectId1];
  const tmpResult58 = tmp(tmp2[29]);
  stateFromStores5 = tmpResult58.useStateFromStores(items25, () => ConjurePreviewPauseStore.isPaused(projectId1), items26);
  const tmpResult59 = tmp(tmp2[45]);
  conjureAgentNeedsPreview = tmpResult59.useConjureAgentNeedsPreview(projectId1);
  const tmpResult60 = tmp(tmp2[46]);
  const conjureMoveSettlingState = tmpResult60.useConjureMoveSettlingState(projectId1);
  const tmp120 = projectId(tmp2[42])(stateFromStores, stateFromStores2, activeMode);
  closure_43 = tmp120;
  hasItem1 = tmp110 && tmp80;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp120;
  }
  let tmp122 = hasItem1 && !stateFromStores5;
  let tmp124 = tmp123 && !tmp94;
  closure_45 = tmp124;
  if (tmp122) {
    tmp122 = tmp89 || tmp123 || conjureAgentNeedsPreview;
  }
  const tmp126 = tmp122 && !tmp89;
  if (tmp126) {
    tmp90(true);
  }
  let obj6 = { installScope: install_scope, previewReady: tmp81, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[47]).previewBotInstallBlocksMode;
  tmp(tmp2[47]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  result2 = previewBotInstallBlocksMode(activeMode, obj6);
  const items27 = [tmp120, result2, callback2, isLoading];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result2) {
      tmp = { onAddBot: callback2, loading: isLoading || closure_43 };
      obj = { onAddBot: callback2, loading: isLoading || closure_43 };
    }
    return tmp;
  }, items27);
  const tmp16Result13 = tmp16(obj4.useState(0), 2);
  first5 = tmp16Result13[0];
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp62];
  const tmp134 = tmp16Result13[1];
  memo1 = obj4.useMemo(() => {
    obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views);
  }, items28);
  const items29 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj4.useMemo(() => {
    obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items29);
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj4.useCallback((mode) => {
    obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items30);
  const items31 = [memo2, callback3, memo1];
  const callback4 = obj4.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        const obj2 = conjurePreviewTargets;
        let closure_0 = obj2.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => {
          obj = guildId(navigation[48]);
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
  }, items31);
  const items32 = [tmp94];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined(arg0);
    const tmp2 = closure_37;
    if (tmp2) {
      closure_34("closed");
    }
  }, items32);
  const first6 = availability.modes[0];
  if (tmp94) {
    tmp94 = tmp110;
  }
  if (tmp94) {
    if (null != first6) {
      if (activeMode !== first6) {
        setMode(first6);
      }
    }
    const tmp140 = "frame" === first6 && tmp80;
    if (!tmp140) {
      callback5("loaded");
    }
  }
  [tmp144, c51] = tmp16(obj4.useState(top + tmp(tmp2[50]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  tmp16(obj4.useState(top + tmp(tmp2[50]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp113) {
    sum = top + closure_31;
  }
  num = 1;
  if (!tmp113) {
    const tmpResult62 = tmp(tmp2[51]);
    num = tmpResult62.sheetProgressForSnap(first3);
  }
  const tmpResult63 = tmp(tmp2[18]);
  sharedValue3 = tmpResult63.useSharedValue(num);
  ref = obj4.useRef(false);
  const items33 = [num, sharedValue3];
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
  }, items33);
  const items34 = [sharedValue1, sharedValue2];
  const callback7 = obj4.useCallback(() => {
    closure_54.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_34("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items34);
  callback8 = obj4.useCallback(() => {
    closure_34((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items35 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items35);
  const items36 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    if ("closed" === arg0) {
      callback9();
    }
    closure_34(arg0);
  }, items36);
  const items37 = [callback10];
  callback11 = obj4.useCallback(() => callback10("closed"), items37);
  const items38 = [sharedValue1, sharedValue2, tmp113 || tmp115, sharedValue, tmp21];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(closure_40);
    if (!closure_40) {
      const result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        result2 = sharedValue2.set(false);
      }
    }
  }, items38);
  const items39 = [closure_34, tmp113 || tmp115, , , , ];
  let tmp156 = tmp110;
  const useAnimatedStyle = tmp(tmp2[18]).useAnimatedStyle;
  tmp(tmp2[18]);
  if (tmp110) {
    tmp156 = "bot" === activeMode;
  }
  if (tmp156) {
    tmp156 = setAppChannel;
  }
  items39[2] = tmp156;
  items39[3] = sharedValue2;
  items39[4] = tmp21;
  items39[5] = first;
  [tmp157, tmp158, tmp159, tmp160, tmp161, tmp162] = items39;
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
  const items40 = [tmp158, tmp159, tmp160, tmp161, tmp162];
  ConjureChatSceneTsx3.__closure = items40;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp157;
  const items41 = [tmp113, first1, first3, first5];
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx3);
  let num2 = 0;
  const memo3 = obj4.useMemo(() => {
    const tmp = closure_39;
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
  }, items41);
  if (tmp113 || tmp115) {
    num2 = first1;
  }
  const items42 = [hasItem1, projectId1];
  const sum1 = num2 + memo3;
  const effect4 = obj4.useEffect(() => {
    if (hasItem1) {
      obj = ConjurePlatformUtils;
      return obj.registerNativeConjurePreviewHost(projectId1);
    }
  }, items42);
  const items43 = [previewAppId];
  const layoutEffect1 = obj4.useLayoutEffect(() => {
    if (null != previewAppId) {
      obj = ConjurePreviewActionCreators;
      result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        obj = guildId(navigation[57]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items43);
  const items44 = [sharedValue2];
  const tmpResult65 = tmp(tmp2[29]);
  stateFromStores6 = tmpResult65.useStateFromStores(items44, () => "active" === sharedValue2.getState(), []);
  const items45 = [sharedValue2];
  const tmpResult66 = tmp(tmp2[29]);
  stateFromStores7 = tmpResult66.useStateFromStores(items45, () => "background" !== sharedValue2.getState(), []);
  ref2 = obj4.useRef(Symbol("ConjureChatScene"));
  const items46 = [conjureAgentNeedsPreview, stateFromStores7, isFocused, previewAppId, projectId1];
  const effect5 = obj4.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      const tmp3 = isFocused;
      if (!tmp3) {
        const tmp5 = conjureAgentNeedsPreview;
        if (!tmp5) {
          obj = guildId(navigation[58]);
          result = obj.releaseConjurePreviewFrameHold(tmp, projectId1, current);
        }
        return () => {
          obj = releaseConjurePreviewFrame;
          result = obj.releaseConjurePreviewFrameHold(previewAppId, projectId1, current);
        };
      }
      const obj2 = guildId(navigation[58]);
      const result1 = obj2.acquireConjurePreviewFrameHold(tmp, current);
    }
  }, items46);
  const tmp171 = projectId(tmp2[59])(projectId1, guildId);
  const tmp172 = projectId(tmp2[60])(projectId1);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items47 = [guildId, navigation, tmp14];
  memo4 = obj4.useMemo(() => {
    let openHere;
    const tmp = closure_7;
    if (tmp) {
      openHere = function openHere(projectId) {
        obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[40]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        obj = guildId(navigation[40]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items47);
  const items48 = [guildId, memo4, stateFromStores];
  callback12 = obj4.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: frameSurfaceOptions(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo4 };
      showActionSheet(obj);
    }
  }, items48);
  closure_64 = obj4.useRef(false);
  const useCallback = obj4.useCallback;
  _require = tmp82(function*(arg0, value) {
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
        const obj6 = { text: intl2.string(projectId(navigation[64]).qqlUiW), icon: closure_0(navigation[65]).UndoIcon };
        const open = projectId(navigation[43]).open;
        const tmp40 = projectId(navigation[43]);
        intl2 = closure_0(navigation[63]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_4, closure_0.sha), done: false };
        obj7 = closure_0(navigation[66]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[67]).presentError;
      const tmp23 = closure_0(navigation[67]);
      const intl = closure_0(navigation[63]).intl;
      presentError(intl.string(projectId(navigation[64])["PSdo+w"]));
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
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[65]).UndoIcon };
          const open2 = projectId(navigation[43]).open;
          const tmp73 = projectId(navigation[43]);
          const intl3 = closure_0(navigation[63]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[64]).Z4n6LX;
          obj15 = closure_0(navigation[68]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_4, c1), done: false };
            obj2 = closure_0(navigation[69]);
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
          const obj12 = closure_0(navigation[67]);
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
  const items49 = [projectId1];
  callback13 = useCallback(function() {
    return closure_0(...arguments);
  }, items49);
  const items50 = [callback13, projectId1];
  callback14 = obj4.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: frameSurfaceOptions(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId: projectId1, onRestoreVersion: callback13 };
    showActionSheet(obj);
  }, items50);
  const tmpResult67 = tmp(tmp2[71]);
  conjureDebugPaneEnabled = tmpResult67.useConjureDebugPaneEnabled();
  const items51 = [navigation, projectId1];
  callback15 = obj4.useCallback(() => {
    obj = { projectId: projectId1 };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items51);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items52 = [frameSurface, customId];
  const memo5 = obj4.useMemo(() => {
    obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items52);
  const tmp181 = projectId(tmp2[73])(previewAppId, memo5);
  const tmp183 = frameSurface(tmp181);
  closure_71 = tmp183;
  id = undefined;
  const tmp12Result = projectId(tmp2[74]);
  const tmp182 = frameSurface;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp186 = null;
  if (tmp110) {
    tmp186 = previewAppId;
  }
  tmp12Result(id, tmp186);
  const tmpResult68 = tmp(tmp2[75]);
  const hasAny = tmpResult68.useConjurePreviewPresences(projectId1, previewAppId).hasAny;
  const items53 = [previewAppId];
  callback16 = obj4.useCallback(() => {
    if (null != previewAppId) {
      obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items53);
  const items54 = [projectId1];
  let id1;
  const callback17 = obj4.useCallback(() => {
    obj = ConjurePreviewActionCreators;
    obj.resumeConjurePreview(projectId1);
  }, items54);
  const useCallback2 = obj4.useCallback;
  if (tmp181 != null) {
    id1 = tmp181.id;
  }
  const items55 = [id1, stateFromStores5, projectId1];
  callback21 = useCallback2(() => {
    obj = ConjurePreviewActionCreators;
    if (stateFromStores5) {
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
  }, items55);
  const tmpResult69 = tmp(tmp2[30]);
  key = tmpResult69.useRoute().key;
  let tmp192;
  const tmpResult70 = tmp(tmp2[30]);
  if (tmpResult70.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp192 = onExit;
  }
  onExit = tmp192;
  const items56 = [tmp192, navigation, tmp8, projectId];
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
  }, items56);
  const items57 = [callback18, projectId1];
  callback19 = obj4.useCallback(() => {
    authStore2(projectId1);
    callback18();
  }, items57);
  const items58 = [tmp41];
  const items59 = [projectId1];
  const tmpResult71 = tmp(tmp2[29]);
  stateFromStores8 = tmpResult71.useStateFromStores(items58, () => ConjureProjectStore.isProjectDeleting(projectId1), items59);
  const items60 = [stateFromStores8, callback19, projectId1, guildId, tmp14, navigation];
  const effect6 = obj4.useEffect(() => {
    const tmp = stateFromStores8 && isShowingProject(projectId1, guildId, closure_7, navigation);
    if (tmp) {
      callback19();
    }
  }, items60);
  let obj7 = {
    projectId: projectId1,
    home: tmp198,
    isShowing() {
      return isShowingProject(projectId1, guildId, closure_7, navigation);
    },
    onBack: callback18,
    onClose: callback19
  };
  tmp198 = null;
  const tmp12Result12 = projectId(tmp2[77]);
  if (!tmp14) {
    tmp198 = guildId;
  }
  tmp12Result12(obj7);
  const tmp200 = projectId(tmp2[78])({ projectId: projectId1 });
  preview = tmp200;
  const effect7 = obj4.useEffect(() => () => {
    obj = projectId(navigation[61]);
    return obj.hideActionSheet(guildId(navigation[79]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult72 = tmp(tmp2[80]);
  conjurePreviewOpenDestination = tmpResult72.useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items61 = [conjurePreviewOpenDestination];
  const memo6 = obj4.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => {
        obj = guildId(navigation[81]);
        return obj.openConjureDestination(conjurePreviewOpenDestination);
      };
    }
    return fn;
  }, items61);
  active = stateFromStores1(projectId1).active;
  const tmpResult73 = tmp(tmp2[82]);
  conjureControlActive = tmpResult73.useConjureControlActive(projectId1);
  const items62 = [sharedValue1];
  let tmp206 = null;
  const tmpResult74 = tmp(tmp2[29]);
  const stateFromStores9 = tmpResult74.useStateFromStores(items62, () => sharedValue1.isDeviceMuted());
  if (!tmp113) {
    tmp206 = null;
    if (tmp110) {
      tmp206 = null;
      if ("widget" === activeMode) {
        tmp206 = null;
        if ("available" === availability.profileState) {
          tmp206 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp206;
  const tmp207 = projectId(tmp2[83])(tmp206);
  pending = tmp207.pending;
  refresh = tmp207.refresh;
  const items63 = [active, projectId1];
  callback20 = obj4.useCallback(() => {
    const tmp = active;
    if (tmp) {
      previewAppId(projectId1);
    } else {
      gesture(projectId1);
    }
  }, items63);
  conjureAppSoundToggle = null;
  if (!tmp113) {
    conjureAppSoundToggle = null;
    if (tmp110) {
      conjureAppSoundToggle = null;
      if ("frame" === activeMode) {
        conjureAppSoundToggle = null;
        if (!stateFromStores5) {
          conjureAppSoundToggle = null;
          if (tmp182(tmp181)) {
            conjureAppSoundToggle = null;
            const tmpResult75 = tmp(tmp2[84]);
            if (tmpResult75.showsFrameSoundToggle(tmp181)) {
              const tmpResult76 = tmp(tmp2[85]);
              conjureAppSoundToggle = tmpResult76.getConjureAppSoundToggle(tmp181.id, tmp181.data.userMuted, stateFromStores9);
            }
          }
        }
      }
    }
  }
  const items64 = [activeMode, conjureControlActive, active, tmp113, tmp124, callback16, callback20, tmp110, tmp183, stateFromStores5, refresh, conjureAppSoundToggle, tmp206, pending];
  const items65 = [activeMode, hasItem1, conjureDebugPaneEnabled, guildId, callback15, callback14, callback12, callback8, callback21, tmp200, stateFromStores5, stateFromStores];
  const memo7 = obj4.useMemo(() => {
    let intl;
    let intl2;
    let string;
    let tmp34;
    const tmp = closure_39;
    if (!tmp) {
      const tmp2 = closure_38;
      if (tmp2) {
        const items = [];
        if ("frame" === activeMode) {
          const tmp16 = closure_71 && !stateFromStores5;
          if (tmp16) {
            const push2 = items.push;
            const obj2 = { key: "reload", IconComponent: RefreshIcon.RefreshIcon, accessibilityLabel: intl2.string(_modDef4499.FZIHQN), onPress: callback16 };
            intl2 = intl7.intl;
            push2(obj2);
          }
          const tmp26 = closure_45;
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
  }, items64);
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
      tmp15 = closure_24;
      tmp17 = ConjureProjectMoreSheetDefault;
      if ("frame" === activeMode) {
        tmp3 = null;
        if (hasItem1) {
          tmp3 = { paused: stateFromStores5, onToggle: callback21 };
          obj = { paused: stateFromStores5, onToggle: callback21 };
        }
      }
      tmp9 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp9 = callback15;
      }
      showActionSheet(obj2);
    }
  }, items65);
  let tmp213Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[63]).intl;
    if (!projectExists) {
      if (!tmp49) {
        if (!result) {
          let uk6jhJ;
          if (tmp76 !== projectId1) {
            uk6jhJ = tmp12(tmp2[64]).G1WwgK;
          }
          tmp213Result = tmp213(uk6jhJ);
        }
      }
    }
    uk6jhJ = tmp12(tmp2[64]).uk6jhJ;
  }
  if (tmp115) {
    tmp115 = !tmp113;
  }
  closure_88 = tmp115;
  const items66 = [tmp192, callback11, tmp115];
  let tmp215 = "guild" === install_scope;
  const callback23 = obj4.useCallback(() => {
    let flag;
    const tmp = closure_88;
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
  }, items66);
  if (tmp215) {
    const publish = tmp171.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp215 = true === adds;
  }
  if (tmp215) {
    const status = tmp171.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp215 = true !== safetyHold;
  }
  if (tmp215) {
    tmp215 = !tmp171.publish.awaitingApproval;
  }
  let obj8 = { onLayout: callback6, children: items67 };
  items67 = [frameSurfaceOptions(c36, { onBackPress: callback23 }), ];
  let obj9 = { onBack: callback18, title: frameSurfaceOptions(tmp12Result14, { project: tmp223, title: tmp213Result, onPress: callback22 }), actions: tmp220Result };
  tmp223 = null;
  const tmp12Result13 = projectId(tmp2[50]);
  tmp12Result14 = projectId(tmp2[88]);
  if (!tmp172) {
    tmp223 = stateFromStores;
  }
  tmp220Result = null;
  if (null != stateFromStores) {
    tmp220Result = null;
    if (!tmp172) {
      tmp220Result = null;
      if (null == tmp64) {
        if (!tmp215) {
          let obj10 = { project: stateFromStores, button: tmp171 };
          tmp220Result = tmp220(tmp12(tmp2[89]), obj10);
        } else {
          tmp220Result = null;
          if (true === preview_ready) {
            tmp220Result = null;
            if (!tmp111) {
              if (availability.modes.length > 0 || tmp105) {
                tmp220Result = null;
              }
            }
          }
        }
      }
    }
  }
  items67[1] = frameSurfaceOptions(tmp12Result13, obj9);
  const tmp218Result = setFrameSurface(sharedValue, obj8);
  let tmp220Result15 = null;
  if (projectId(tmp2[90])()) {
    tmp220Result15 = tmp220(tmp12(tmp2[91]), {});
  }
  const items68 = [stateFromStores6, result, isFocused, projectId1];
  const effect8 = obj4.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores6;
      if (tmp2) {
        const tmp3 = c5;
        if (!tmp3) {
          return map1(projectId1);
        }
      }
    }
  }, items68);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_89 = tmp229;
  const items69 = [true === routeFocused && isFocused && !result, projectId1];
  const effect9 = obj4.useEffect(() => {
    if (closure_89) {
      obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId1);
      return () => {
        obj = guildId(navigation[32]);
        return obj.clearGlobalChatProject(projectId1);
      };
    }
  }, items69);
  const items70 = [guildId, projectId1, tmp14, result, isFocused];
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
            obj = guildId(navigation[32]);
            return obj.setSelectedProjectForGuild(closure_1_0, null);
          };
        }
      }
    }
  }, items70);
  if (null != tmp8) {
    let obj11 = { style: tmp20.contentBare, children: items71 };
    items71 = [tmp220Result15, tmp218Result, ];
    let obj12 = { style: items72, children: setFrameSurface(sharedValue, obj13) };
    items72 = [, ];
    ({ content: arr93[0], centered: arr93[1] } = tmp20);
    obj13 = { style: tmp20.listError, children: items73 };
    let obj14 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
    items73 = [frameSurfaceOptions(tmp(tmp2[92]).Text, obj14), ];
    let obj15 = { variant: "secondary", size: "sm", text: intl6.string(tmp12(tmp2[64])["WFJ/vb"]), onPress: tmp8.retry };
    const Button2 = tmp(tmp2[93]).Button;
    intl6 = tmp(tmp2[63]).intl;
    items73[1] = frameSurfaceOptions(Button2, obj15);
    items71[2] = frameSurfaceOptions(sharedValue, obj12);
    obj16 = obj11;
  } else {
    let obj22;
    if (!projectExists) {
      if (!result) {
        if (tmp76 !== projectId1) {
          if (!tmp172) {
            obj16 = { style: tmp20.contentBare, children: items74 };
            items74 = [tmp220Result15, tmp218Result, ];
            const obj17 = { style: items75, children: tmp220Result16 };
            items75 = [, ];
            ({ content: arr74[0], centered: arr74[1] } = tmp20);
            if (tmp49) {
              tmp220Result16 = tmp220(pendingNativeCreate, {});
            } else {
              const obj18 = { style: tmp20.listError, children: items76 };
              const obj19 = { variant: "heading-lg/semibold", color: "text-default", children: intl2.string(projectId(tmp2[64]).G1WwgK) };
              const Text = tmp(tmp2[92]).Text;
              intl2 = tmp(tmp2[63]).intl;
              items76 = [frameSurfaceOptions(Text, obj19), , ];
              const obj20 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(projectId(tmp2[64]).fINulo) };
              const Text2 = tmp(tmp2[92]).Text;
              intl3 = tmp(tmp2[63]).intl;
              items76[1] = frameSurfaceOptions(Text2, obj20);
              const obj21 = {
                variant: "secondary",
                size: "sm",
                text: intl4.string(projectId(tmp2[64])["WFJ/vb"]),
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
              const Button = tmp(tmp2[93]).Button;
              intl4 = tmp(tmp2[63]).intl;
              items76[2] = frameSurfaceOptions(Button, obj21);
              tmp220Result16 = tmp218(tmp219, obj18);
            }
            items74[2] = frameSurfaceOptions(sharedValue, obj17);
          }
        }
      }
    }
    if (null != tmp64) {
      if (!tmp172) {
        if (projectExists) {
          obj22 = { style: tmp20.contentBare, children: items77 };
          items77 = [tmp220Result15, tmp218Result, ];
          const obj23 = { style: items78, children: setFrameSurface(sharedValue, obj24) };
          items78 = [, ];
          ({ content: arr77[0], centered: arr77[1] } = tmp20);
          obj24 = { style: tmp20.externalAppPanel, children: items79 };
          const obj25 = { variant: "heading-lg/semibold", color: "text-default", children: tmp64.title };
          items79 = [frameSurfaceOptions(tmp(tmp2[92]).Text, obj25), ];
          const obj26 = { variant: "body-md/normal", color: "text-muted", children: tmp64.body };
          items79[1] = frameSurfaceOptions(tmp(tmp2[92]).Text, obj26);
          items77[2] = frameSurfaceOptions(sharedValue, obj23);
        }
        obj16 = obj22;
      }
    }
    if (!tmp172) {
      let tmp220Result20;
      if (!projectExists) {
        obj22 = obj27;
      }
      obj27 = { style: tmp20.editor, children: items90 };
      const obj29 = { style: items80, pointerEvents: "none", children: tmp220Result15 };
      items80 = [tmp20.contentBare, absoluteFill.absoluteFill];
      const obj28 = { style: tmp20.editorStage, children: items81 };
      items81 = [frameSurfaceOptions(sharedValue, obj29), tmp218Result, ];
      const obj30 = { style: tmp20.previewClip, children: setFrameSurface(View, obj31) };
      obj31 = { style: items82, children: items85 };
      items82 = [tmp20.editor, animatedStyle];
      View = tmp12(tmp2[18]).View;
      if (!tmp113) {
        const items83 = [tmp20.stage, ];
        const tmp236 = tmp113 && tmp20.dockedStage;
        items83[1] = tmp236;
        const obj32 = { style: items83, children: setFrameSurface(InsetFrameCard, obj33) };
        let tmp220Result17 = null;
        obj33 = { bare: tmp113, children: items84 };
        InsetFrameCard = tmp(tmp2[21]).InsetFrameCard;
        if (tmp111) {
          const obj34 = { style: tmp20.centered, children: frameSurfaceOptions(pendingNativeCreate, {}) };
          tmp220Result17 = tmp220(tmp219, obj34);
        }
        items84 = [tmp220Result17, , ];
        let tmp220Result18 = null;
        if (tmp122) {
          tmp220Result18 = null;
          if (null != previewAppId) {
            const obj35 = { style: tmp122 && "frame" === activeMode ? tmp20.pane : tmp20.paneBackstage, pointerEvents: str13, accessibilityElementsHidden: !tmp124, importantForAccessibility: str14, children: frameSurfaceOptions(PreviewFrame, obj36) };
            str13 = "none";
            if (tmp124) {
              str13 = "auto";
            }
            str14 = "no-hide-descendants";
            if (tmp124) {
              str14 = "auto";
            }
            obj36 = { applicationId: previewAppId, projectId: projectId1, frameSurface, launch: frameLaunchParams, onLoadEnd: tmp240, visible: tmp124, canLaunch: isFocused && stateFromStores7 || conjureAgentNeedsPreview, moved: "settled" === conjureMoveSettlingState };
            tmp240 = undefined;
            PreviewFrame = tmp(tmp2[94]).PreviewFrame;
            if ("loaded" !== tmp92) {
              if (tmp122 && "frame" === activeMode) {
                tmp240 = callback5;
              }
            }
            if (tmp124) {
              tmp124 = "full" !== first3;
            }
            if (tmp124) {
              tmp124 = isFocused;
            }
            if (tmp124) {
              tmp124 = stateFromStores7;
            }
            tmp220Result18 = tmp220(tmp219, obj35);
          }
        }
        items84[1] = tmp220Result18;
        let tmp220Result19 = null;
        if (tmp110) {
          tmp220Result19 = null;
          if (null != previewAppId) {
            tmp220Result19 = null;
            if (!(tmp122 && "frame" === activeMode)) {
              const obj37 = { style: tmp20.pane, children: frameSurfaceOptions(projectId(tmp2[94]), obj38) };
              obj38 = { projectId: projectId1, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp80, botInstall: memo, waitingForPreviewBot: tmp120, moveSettling: conjureMoveSettlingState, paused: stateFromStores5, onResume: callback17 };
              tmp220Result19 = tmp220(tmp219, obj37);
            }
          }
        }
        items84[2] = tmp220Result19;
        tmp220Result20 = tmp220(tmp219, obj32);
      } else {
        tmp220Result20 = null;
      }
      items85 = [tmp220Result20, ];
      let tmp218Result4 = null;
      if (!tmp113) {
        tmp218Result4 = null;
        if (tmp110) {
          tmp218Result4 = null;
          if (null != stateFromStores) {
            let num4;
            let tmp218Result3;
            let tmp220Result21 = null;
            if (memo1.length > 1) {
              tmp220Result21 = null;
              if (hasAny) {
                tmp220Result21 = null;
                if (null != memo6) {
                  const obj39 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id2 };
                  id2 = null;
                  const tmp12Result15 = projectId(tmp2[95]);
                  if (tmp183) {
                    id2 = tmp181.id;
                  }
                  tmp220Result21 = tmp220(tmp12Result15, obj39);
                }
              }
            }
            const items86 = [tmp220Result21, ];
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
            if (null != memo6) {
              num5 = 1;
            }
            if (1 < num3 + num4 + num5) {
              const items87 = [tmp20.previewControlsRow, ];
              const obj40 = { style: items87, children: items88 };
              const tmp254 = memo1.length <= 1 && tmp20.previewControlsCentered;
              items87[1] = tmp254;
              let tmp220Result22 = null;
              if (memo1.length > 1) {
                const obj41 = { targets: memo1, activeTarget: memo2, projectName, onSelect: callback3, onSwipe: callback4, inline: true };
                const tmp12Result16 = projectId(tmp2[96]);
                if (projectName == null) {
                  projectName = "";
                }
                tmp220Result22 = tmp220(tmp12Result16, obj41);
              }
              items88 = [tmp220Result22, , ];
              let tmp220Result23 = null;
              if (hasAny) {
                if (memo1.length <= 1) {
                  const obj42 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id3, inline: true };
                  id3 = null;
                  const tmp12Result17 = projectId(tmp2[95]);
                  if (tmp183) {
                    id3 = tmp181.id;
                  }
                  tmp220Result23 = tmp220(tmp12Result17, obj42);
                } else {
                  tmp220Result23 = null;
                }
              }
              items88[1] = tmp220Result23;
              let tmp220Result24 = null;
              if (null != memo6) {
                const obj43 = { onPress: memo6, inline: true };
                tmp220Result24 = tmp220(tmp12(tmp2[97]), obj43);
              }
              items88[2] = tmp220Result24;
              tmp218Result3 = tmp218(tmp219, obj40);
            } else {
              let tmp220Result25 = null;
              if (hasAny) {
                const obj44 = { project: stateFromStores, previewApplicationId: previewAppId, previewFrameId: id4 };
                id4 = null;
                const tmp12Result18 = projectId(tmp2[95]);
                if (tmp183) {
                  id4 = tmp181.id;
                }
                tmp220Result25 = tmp220(tmp12Result18, obj44);
              }
              const items89 = [tmp220Result25, , ];
              let tmp220Result26 = null;
              if (memo1.length > 1) {
                const obj45 = { targets: memo1, activeTarget: memo2, projectName: str18, onSelect: callback3, onSwipe: callback4 };
                str18 = projectName;
                const tmp12Result19 = projectId(tmp2[96]);
                if (projectName == null) {
                  str18 = "";
                }
                tmp220Result26 = tmp220(tmp12Result19, obj45);
              }
              items89[1] = tmp220Result26;
              let tmp220Result27 = null;
              if (null != memo6) {
                const obj46 = { onPress: memo6 };
                tmp220Result27 = tmp220(tmp12(tmp2[97]), obj46);
              }
              const obj47 = { children: items89 };
              items89[2] = tmp220Result27;
              tmp218Result3 = tmp218(tmp243, obj47);
            }
            const obj48 = { children: items86 };
            items86[1] = tmp218Result3;
            tmp218Result4 = tmp218(tmp243, obj48);
          }
        }
      }
      items85[1] = tmp218Result4;
      items81[2] = frameSurfaceOptions(sharedValue, obj30);
      items90 = [setFrameSurface(sharedValue, obj28), , ];
      let tmp220Result28 = null;
      if (!tmp113) {
        tmp220Result28 = null;
        if (first > 0) {
          let _Math = Math;
          const obj49 = { projectId: projectId1, bottomOffset: Math.max(0, first - projectId(tmp2[20]).space.PX_12), chatOpen: tmp113 || tmp115, hidden: tmp113 || tmp115 || !isFocused || !stateFromStores6, onOpenChat: callback8 };
          const tmp12Result20 = projectId(tmp2[98]);
          tmp220Result28 = tmp220(tmp12Result20, obj49, projectId1);
        }
      }
      items90[1] = tmp220Result28;
      const obj50 = { projectId: projectId1, guildId: projectGuildId, progress: sharedValue3, snap: first3, docked: tmp113, top: sum, keyboardHeight: tmp21, themeGradient: tmp220Result15, onSnapChange: callback10, onDragDismissKeyboard: callback9, onClose: callback11, onRestingHeightChange: tmp19, onTravelChange: tmp134, onSwipeSurface: tmp264, bar: frameSurfaceOptions(tmp12Result22, obj51), children: frameSurfaceOptions(sharedValue, obj52) };
      tmp264 = undefined;
      const tmp12Result21 = projectId(tmp2[51]);
      if (memo1.length > 1) {
        tmp264 = callback4;
      }
      obj51 = { projectId: projectId1, guildId: projectGuildId, paused: tmp266, surfaceActions: memo7, onOpenMenu: callback22, onOpenChat: callback7 };
      tmp266 = tmp116;
      tmp12Result22 = projectId(tmp2[99]);
      if (!(tmp113 || tmp115)) {
        tmp266 = !isFocused;
      }
      if (!tmp266) {
        tmp266 = !stateFromStores6;
      }
      obj52 = { style: tmp20.chatPane, children: frameSurfaceOptions(Provider, obj53) };
      obj53 = { value: tmp171.publishOptions, children: frameSurfaceOptions(Provider2, obj54) };
      Provider = tmp(tmp2[100]).ConjurePublishActionContext.Provider;
      obj54 = { value: projectId1, children: frameSurfaceOptions(projectId(tmp2[102]), obj55) };
      Provider2 = tmp(tmp2[101]).ConjureFileMentionProjectContext.Provider;
      obj55 = { projectId: projectId1, transcriptTopInset: sum1, onRestoreVersion: callback13, hidden: !(tmp113 || tmp115), composerRef: ref, onComposerFocusChange: callback };
      items90[2] = frameSurfaceOptions(tmp12Result21, obj50);
    }
    const obj56 = { style: tmp20.contentBare, children: items91 };
    items91 = [tmp220Result15, tmp218Result, ];
    const obj57 = { style: items92, children: frameSurfaceOptions(sharedValue, obj58) };
    items92 = [, ];
    ({ content: arr91[0], centered: arr91[1] } = tmp20);
    obj58 = { style: tmp20.listError, children: frameSurfaceOptions(Text3, obj59) };
    obj59 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(projectId(tmp2[64]).Y2sGrh) };
    Text3 = tmp(tmp2[92]).Text;
    intl5 = tmp(tmp2[63]).intl;
    items91[2] = frameSurfaceOptions(sharedValue, obj57);
    obj27 = obj56;
  }
  return setFrameSurface(sharedValue, obj16);
};
