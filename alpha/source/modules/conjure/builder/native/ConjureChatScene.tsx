// Module ID: 19623
// Function ID: 19624
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 5579, 2127, 8053, 19624, 11050, 8009, 7997, 5552, 8065, 8006, 5256, 5580, 21, 1383, 12281, 1662, 5398, 575, 1509, 11395, 7988, 19625, 1637, 11363, 1651, 1715, 504, 1510, 19626, 7990, 11024, 7836, 11061, 19628, 19629, 11157, 19631, 19632, 5584, 19633, 6117, 5553, 8038, 11344, 11101, 8012, 5837, 19634, 5952, 5937, 5943, 5995, 1189, 8070, 11049, 8037, 19635, 19641, 5835, 11022, 1114, 4499, 12363, 11299, 6116, 11293, 11304, 11292, 19642, 8010, 14467, 19643, 15302, 19644, 19646, 19651, 19665, 11032, 8039, 15648, 12331, 12332, 19666, 15332, 8088, 13066, 9302, 19668, 5926, 5940, 19669, 19670, 19689, 19690, 19697, 19699, 11090, 11204, 19721, 5544, 5543, 7057, 2]
// Exports: default

// Module 19623 (ConjureChatScene)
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
import PortalKeyboardUIStore2 from "PortalKeyboardUIStore" /* 5995 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 7057 */;
import conjurePendingCreateId from "conjurePendingCreateId" /* 7988 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8010 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8012 */;
import releaseConjurePreviewFrame from "releaseConjurePreviewFrame" /* 8037 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 8070 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import ConjureRemix from "ConjureRemix" /* 11024 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 11049 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11292 */;
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 11395 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12281 */;
import restartFrames from "restartFrames" /* 15302 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19632 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19651 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5579 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8053 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19624 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 11050 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8009 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7997 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8065 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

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
({ jsx: closure_25, jsxs: closure_26 } = Fragment);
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
  obj = { content: { flex: 1, paddingBottom }, editorStage: obj2, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, previewClip: { flex: 1, overflow: "hidden" }, stage: { flex: 1 }, dockedStage: { zIndex: -1 }, pane: { flex: 1 }, headerAction: size, headerActionDisabled: { opacity: 0.4 }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  obj2 = { flex: 1, paddingBottom: paddingBottom2 };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  size = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, alignItems: "center", justifyContent: "center" };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_32 = { code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})" };
let closure_33 = { code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_34 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})" };
let size = size_mod;
let result1 = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let InsetFrameCard;
  let MoreHorizontalIcon;
  let PreviewFrame;
  let Provider;
  let Provider2;
  let RefreshIcon;
  let Text3;
  let View;
  let _undefined;
  let _undefined2;
  let bottom;
  let c30;
  let c50;
  let closure_8;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isResolving;
  let items72;
  let items76;
  let items77;
  let items78;
  let items80;
  let items81;
  let items82;
  let items83;
  let items84;
  let items85;
  let items86;
  let items87;
  let items89;
  let items90;
  let items91;
  let items92;
  let obj10;
  let obj16;
  let obj27;
  let obj30;
  let obj34;
  let obj36;
  let obj39;
  let obj41;
  let obj45;
  let obj47;
  let obj48;
  let obj49;
  let obj50;
  let obj53;
  let obj54;
  let obj56;
  let obj57;
  let obj58;
  let onExit;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let str12;
  let str13;
  let sum;
  let tmp12Result13;
  let tmp142;
  let tmp156;
  let tmp157;
  let tmp158;
  let tmp159;
  let tmp160;
  let tmp161;
  let tmp195;
  let tmp225;
  let tmp228Result11;
  let tmp228Result13;
  let tmp245;
  let tmp250;
  let tmp252;
  let tmp27;
  let tmp28;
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
  let tmp77;
  let tmp90;
  let tmp91;
  let tmp93;
  let tmp94;
  let top;
  let widgetApplicationId;
  const f121864 = () => {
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
  let stateFromStores;
  let isFocused;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views;
  let stateFromStores6;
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
  let first2;
  closure_34 = undefined;
  let c36;
  let closure_37;
  let closure_38;
  let closure_39;
  let closure_40;
  let stateFromStores8;
  let conjureAgentNeedsPreview;
  let closure_43;
  let hasItem1;
  let closure_45;
  let result2;
  let memo1;
  let memo2;
  let callback3;
  c50 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let stateFromStores9;
  let stateFromStores10;
  let ref2;
  let memo3;
  let callback12;
  let closure_63;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let user;
  let closure_70;
  let callback16;
  let callback21;
  let key;
  onExit = undefined;
  let callback18;
  let callback19;
  let stateFromStores11;
  let preview;
  let conjurePreviewOpenDestination;
  let memo5;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback20;
  let conjureAppSoundToggle;
  let memo7;
  let closure_89;
  let closure_90;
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
  const tmpResult = tmp(tmp2[24]);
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
    obj = conjurePendingCreateId;
    if (obj.isPendingNativeCreateId(projectId)) {
      return () => {
        obj = guildId(navigation[23]);
        return obj.abandonPendingNativeCreate(projectId);
      };
    }
  }, items1);
  const context = obj4.useContext(projectId(tmp2[25]));
  closure_7 = tmp14;
  ({ top, bottom } = projectId(tmp2[26])());
  const tmp15 = projectId(tmp2[26])();
  const tmp17 = projectId1(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = tmp17[1];
  let tmp20 = c30(bottom, first);
  const tmp21 = projectId(tmp2[27])();
  absoluteFill = tmp21;
  const tmpResult39 = tmp(tmp2[19]);
  sharedValue = tmpResult39.useSharedValue(false);
  const tmpResult40 = tmp(tmp2[19]);
  sharedValue1 = tmpResult40.useSharedValue(false);
  const tmpResult41 = tmp(tmp2[19]);
  sharedValue2 = tmpResult41.useSharedValue(false);
  const items2 = [sharedValue1, sharedValue2];
  const callback = obj4.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items2);
  let tmp26 = projectId1(obj4.useState(0), 2);
  [tmp27, tmp28] = tmp26;
  const items3 = [callback2, sharedValue1, sharedValue2];
  let c0;
  let c1;
  [tmp30, tmp31, tmp32] = items3;
  let obj3 = { onStart: ConjureChatSceneTsx1, onEnd: ConjureChatSceneTsx2 };
  const tmpResult42 = tmp(tmp2[28]);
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
  const items5 = [first2, sharedValue1, sharedValue, sharedValue2, , , ];
  const useKeyboardHandler = tmpResult42.useKeyboardHandler;
  items5[4] = tmp(tmp2[29]).scheduleOnRN;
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
  const items8 = [availability];
  const items9 = [projectId1];
  const tmpResult43 = tmp(tmp2[30]);
  stateFromStores = tmpResult43.useStateFromStores(items8, () => {
    let project = ConjureProjectStore.getProject(projectId1);
    if (project == null) {
      project = null;
    }
    return project;
  }, items9);
  const tmpResult44 = tmp(tmp2[31]);
  isFocused = tmpResult44.useIsFocused();
  let tmp45 = null;
  const useTrackConjureBuilderOpened = tmp(tmp2[32]).useTrackConjureBuilderOpened;
  tmp(tmp2[32]);
  if (isFocused) {
    tmp45 = null;
    if (!result) {
      tmp45 = projectId1;
    }
  }
  const trackConjureBuilderOpened = useTrackConjureBuilderOpened(tmp45, entryPoint, () => isShowingProject(projectId1, guildId, closure_7, navigation));
  const items10 = [tmp41];
  const items11 = [projectId1];
  const tmpResult46 = tmp(tmp2[30]);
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
  const tmpResult47 = tmp(tmp2[30]);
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
  const tmpResult48 = tmp(tmp2[30]);
  const stateFromStores2 = tmpResult48.useStateFromStores(items14, () => {
    let ownedProjectsFetchState;
    if (closure_7) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items15);
  const items16 = [tmp41, stateFromStores6];
  const items17 = [projectId1];
  const tmpResult49 = tmp(tmp2[30]);
  const stateFromStores3 = tmpResult49.useStateFromStores(items16, () => {
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId1);
    const tmp = projectId1;
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    return integrationStatus;
  }, items17);
  let preview_ready;
  if (stateFromStores3 != null) {
    preview_ready = stateFromStores3.preview_ready;
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  const useApplication = tmp(tmp2[35]).useApplication;
  tmp(tmp2[35]);
  isLoading = useApplication(previewAppId).isLoading;
  const items18 = [setMode];
  const items19 = [projectId1];
  const tmpResult51 = tmp(tmp2[30]);
  const stateFromStores4 = tmpResult51.useStateFromStores(items18, () => ConjurePublishStatusStore.getPublishStatus(projectId1), items19);
  const items20 = [activeMode];
  const items21 = [projectId1];
  const tmpResult52 = tmp(tmp2[30]);
  const stateFromStores5 = tmpResult52.useStateFromStores(items20, () => ConjureLastPublishStatusStore.getPublishStatus(projectId1), items21);
  const tmpResult53 = tmp(tmp2[36]);
  const fallbackConjurePublishStatus = tmpResult53.resolveFallbackConjurePublishStatus(stateFromStores4, stateFromStores5, stateFromStores, stateFromStores3);
  previewAppChannels = undefined;
  if (stateFromStores4 != null) {
    previewAppChannels = stateFromStores4.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let preview_app_channels;
    if (stateFromStores3 != null) {
      preview_app_channels = stateFromStores3.preview_app_channels;
    }
    previewAppChannels = preview_app_channels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores5 != null) {
      previewAppChannels1 = stateFromStores5.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  let tmp61;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp61 = views.views;
    }
  }
  views = tmp61;
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  const tmp63 = projectId(tmp2[37])(projectId1);
  const items22 = [views];
  const items23 = [projectId1];
  const tmpResult54 = tmp(tmp2[30]);
  stateFromStores6 = tmpResult54.useStateFromStores(items22, () => ConjurePreviewSurfaceOrderStore.getOrder(projectId1), items23);
  const items24 = [views];
  const items25 = [projectId1];
  const tmpResult55 = tmp(tmp2[30]);
  const stateFromStores7 = tmpResult55.useStateFromStores(items24, () => ConjurePreviewSurfaceOrderStore.hasSynced(projectId1), items25);
  let value = view.get(projectId1);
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
  let obj5 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp61, previewSurfaceOrder: stateFromStores6, previewSurfaceOrderReady: stateFromStores7, initialSelection: value, onSelectionChange: callback1 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[38]).useConjurePreviewMode;
  tmp(tmp2[38]);
  if (stateFromStores3 != null) {
    has_activity = stateFromStores3.has_activity;
  }
  prop = undefined;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  prop1 = undefined;
  if (stateFromStores3 != null) {
    prop1 = stateFromStores3.owner_authorization_revoked;
  }
  prop2 = undefined;
  if (stateFromStores3 != null) {
    prop2 = stateFromStores3.test_app_authorization_missing;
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
  const tmpResult57 = tmp(tmp2[39]);
  const conjurePreviewModeRequests = tmpResult57.useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult58 = tmp(tmp2[40]);
  const conjureTraceRequests = tmpResult58.useConjureTraceRequests(projectId1, () => {
    obj = { projectId: projectId1 };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp77, c30] = projectId1(obj4.useState(null), 2);
  projectId1(obj4.useState(null), 2);
  const tmp16Result7 = projectId1(obj4.useState(null), 2);
  closure_31 = tmp16Result7[1];
  const items27 = [projectId1, tmp14, stateFromStores1, result];
  const first1 = tmp16Result7[0];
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
  }, items27);
  const tmp81 = null != previewAppId && null != projectId(tmp2[42])(previewAppId);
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
            const obj4 = tmp3(navigation[43]);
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
            const open = projectId(navigation[44]).open;
            const tmp7 = projectId(navigation[44]);
            obj2 = tmp3(navigation[43]);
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
  const tmp16Result8 = projectId1(obj4.useState(false), 2);
  first2 = tmp16Result8[0];
  closure_34 = tmp87;
  ref = obj4.useRef(null);
  [tmp90, tmp91] = projectId1(obj4.useState(false), 2);
  projectId1(obj4.useState(false), 2);
  [tmp93, tmp94] = projectId1(obj4.useState(f121864), 2);
  c36 = tmp94;
  let tmp95 = "waiting" === tmp93;
  closure_37 = tmp95;
  projectId1(obj4.useState(f121864), 2);
  const first3 = tmp16(obj4.useState(projectId1), 2)[0];
  projectId1(obj4.useState(projectId1), 2);
  const tmp83 = pendingNativeCreate;
  if (first3 !== projectId1) {
    const tmpResult59 = tmp(tmp2[23]);
    let result1 = tmpResult59.isResolvedPendingNativeCreate(first3, projectId1);
    tmp98(projectId1);
    if (!result1) {
      tmp16Result8[1](false);
      tmp91(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp94(str);
    }
  } else {
    const tmp99 = null == stateFromStores3 || true === preview_ready || tmp95;
    if (!tmp99) {
      tmp94("waiting");
    }
  }
  let tmp106 = 0 === availability.modes.length;
  if (tmp106) {
    let tmp107 = "automod" === surface;
    if (!tmp107) {
      let tmp108 = null == surface;
      if (tmp108) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[45]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp108 = true === hasItem;
      }
      tmp107 = tmp108;
    }
    tmp106 = tmp107;
  }
  const tmp111 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp106);
  closure_38 = tmp111;
  let tmp112 = null == stateFromStores3 && first1 !== projectId1;
  if (!tmp112) {
    tmp112 = tmp82 && null != previewAppId && isResolving;
  }
  let tmp114 = tmp95;
  if (!tmp114) {
    tmp114 = !tmp111 && !tmp112;
  }
  closure_39 = tmp114;
  closure_40 = tmp116;
  const items29 = [previewAppChannels];
  const items30 = [projectId1];
  const tmpResult60 = tmp(tmp2[30]);
  stateFromStores8 = tmpResult60.useStateFromStores(items29, () => ConjurePreviewPauseStore.isPaused(projectId1), items30);
  const tmpResult61 = tmp(tmp2[46]);
  conjureAgentNeedsPreview = tmpResult61.useConjureAgentNeedsPreview(projectId1);
  const tmpResult62 = tmp(tmp2[47]);
  const conjureMoveSettlingState = tmpResult62.useConjureMoveSettlingState(projectId1);
  const tmp120 = projectId(tmp2[43])(stateFromStores, stateFromStores3, activeMode);
  closure_43 = tmp120;
  hasItem1 = tmp111 && tmp81;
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
  let tmp122 = hasItem1 && !stateFromStores8;
  let tmp124 = tmp123 && !tmp95;
  closure_45 = tmp124;
  if (tmp122) {
    tmp122 = tmp90 || tmp123 || conjureAgentNeedsPreview;
  }
  const tmp126 = tmp122 && !tmp90;
  if (tmp126) {
    tmp91(true);
  }
  let obj6 = { installScope: install_scope, previewReady: tmp82, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[48]).previewBotInstallBlocksMode;
  tmp(tmp2[48]);
  if (stateFromStores3 != null) {
    prop3 = stateFromStores3.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  result2 = previewBotInstallBlocksMode(activeMode, obj6);
  const items31 = [tmp120, result2, callback2, isLoading];
  const items32 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp61, stateFromStores6];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result2) {
      tmp = { onAddBot: callback2, loading: isLoading || closure_43 };
      obj = { onAddBot: callback2, loading: isLoading || closure_43 };
    }
    return tmp;
  }, items31);
  memo1 = obj4.useMemo(() => {
    const orderPreviewTargets = conjurePreviewTargets.orderPreviewTargets;
    conjurePreviewTargets;
    obj = conjurePreviewTargets;
    return orderPreviewTargets(obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views), stateFromStores6);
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
          obj = guildId(navigation[49]);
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
  const items36 = [tmp95];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined(arg0);
    const tmp2 = closure_37;
    if (tmp2) {
      closure_34(false);
    }
  }, items36);
  const first4 = memo1[0];
  let mode;
  if (first4 != null) {
    mode = first4.mode;
  }
  if (mode == null) {
    mode = availability.modes[0];
  }
  if (tmp95) {
    tmp95 = tmp111;
  }
  if (tmp95) {
    if (null != mode) {
      if (activeMode !== mode) {
        setMode(mode);
      }
    }
    const tmp138 = "frame" === mode && tmp81;
    if (!tmp138) {
      callback5("loaded");
    }
  }
  [tmp142, c50] = projectId1(obj4.useState(top + tmp(tmp2[51]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  projectId1(obj4.useState(top + tmp(tmp2[51]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp114) {
    sum = top + closure_31;
  }
  if (tmp114) {
    num = 1;
  } else {
    num = 0;
  }
  const tmpResult64 = tmp(tmp2[19]);
  sharedValue3 = tmpResult64.useSharedValue(num);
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
    closure_53.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_34(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items38);
  callback8 = obj4.useCallback(() => {
    closure_34(true);
  }, []);
  const items39 = [first2];
  const effect4 = obj4.useEffect(() => {
    const tmp = first2;
    if (tmp) {
      const PortalKeyboardUIStore = PortalKeyboardUIStore2.PortalKeyboardUIStore;
      const field = PortalKeyboardUIStore.getField("keyboard");
      if (field != null) {
        const current = field.chatInputRef.current;
        if (current != null) {
          current.closeCustomKeyboard();
        }
      }
    }
  }, items39);
  const items40 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items40);
  const items41 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    const tmp = arg0;
    if (!tmp) {
      callback9();
    }
    closure_34(arg0);
  }, items41);
  const items42 = [callback10];
  callback11 = obj4.useCallback(() => callback10(false), items42);
  const items43 = [sharedValue1, sharedValue2, tmp114 || first2, sharedValue, tmp21];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(closure_40);
    if (!closure_40) {
      const result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        result2 = sharedValue2.set(false);
      }
    }
  }, items43);
  const items44 = [closure_34, tmp114 || first2, , , , ];
  let tmp155 = tmp111;
  const useAnimatedStyle = tmp(tmp2[19]).useAnimatedStyle;
  tmp(tmp2[19]);
  if (tmp111) {
    tmp155 = "bot" === activeMode;
  }
  if (tmp155) {
    tmp155 = setAppChannel;
  }
  items44[2] = tmp155;
  items44[3] = sharedValue2;
  items44[4] = tmp21;
  items44[5] = first;
  [tmp156, tmp157, tmp158, tmp159, tmp160, tmp161] = items44;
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
  const items45 = [tmp157, tmp158, tmp159, tmp160, tmp161];
  ConjureChatSceneTsx3.__closure = items45;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp156;
  let num2 = 0;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx3);
  if (tmp114 || first2) {
    num2 = tmp27;
  }
  const items46 = [hasItem1, projectId1];
  const effect5 = obj4.useEffect(() => {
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
        obj = guildId(navigation[58]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items47);
  const items48 = [sharedValue2];
  const tmpResult66 = tmp(tmp2[30]);
  stateFromStores9 = tmpResult66.useStateFromStores(items48, () => "active" === sharedValue2.getState(), []);
  const items49 = [sharedValue2];
  const tmpResult67 = tmp(tmp2[30]);
  stateFromStores10 = tmpResult67.useStateFromStores(items49, () => "background" !== sharedValue2.getState(), []);
  ref2 = obj4.useRef(Symbol("ConjureChatScene"));
  const items50 = [conjureAgentNeedsPreview, stateFromStores10, isFocused, previewAppId, projectId1];
  const effect6 = obj4.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      const tmp3 = isFocused;
      if (!tmp3) {
        const tmp5 = conjureAgentNeedsPreview;
        if (!tmp5) {
          obj = guildId(navigation[59]);
          result = obj.releaseConjurePreviewFrameHold(tmp, projectId1, current);
        }
        return () => {
          obj = releaseConjurePreviewFrame;
          result = obj.releaseConjurePreviewFrameHold(previewAppId, projectId1, current);
        };
      }
      const obj2 = guildId(navigation[59]);
      const result1 = obj2.acquireConjurePreviewFrameHold(tmp, current);
    }
  }, items50);
  const tmp168 = projectId(tmp2[60])(projectId1, guildId);
  const tmp169 = projectId(tmp2[61])(projectId1);
  const items51 = [guildId, navigation, tmp14];
  memo3 = obj4.useMemo(() => {
    let openHere;
    const tmp = closure_7;
    if (tmp) {
      openHere = function openHere(projectId) {
        obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[41]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        obj = guildId(navigation[41]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items51);
  const items52 = [guildId, memo3, stateFromStores];
  callback12 = obj4.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: setFrameSurface(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo3 };
      showActionSheet(obj);
    }
  }, items52);
  closure_63 = obj4.useRef(false);
  const useCallback = obj4.useCallback;
  _require = tmp83(function*(arg0, value) {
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
        const obj6 = { text: intl2.string(projectId(navigation[65]).qqlUiW), icon: closure_0(navigation[66]).UndoIcon };
        const open = projectId(navigation[44]).open;
        const tmp40 = projectId(navigation[44]);
        intl2 = closure_0(navigation[64]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_4, closure_0.sha), done: false };
        obj7 = closure_0(navigation[67]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[68]).presentError;
      const tmp23 = closure_0(navigation[68]);
      const intl = closure_0(navigation[64]).intl;
      presentError(intl.string(projectId(navigation[65])["PSdo+w"]));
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
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[66]).UndoIcon };
          const open2 = projectId(navigation[44]).open;
          const tmp73 = projectId(navigation[44]);
          const intl3 = closure_0(navigation[64]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[65]).Z4n6LX;
          obj15 = closure_0(navigation[69]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_4, c1), done: false };
            obj2 = closure_0(navigation[70]);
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
          const obj12 = closure_0(navigation[68]);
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
  const tmpResult68 = tmp(tmp2[72]);
  conjureDebugPaneEnabled = tmpResult68.useConjureDebugPaneEnabled();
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
  const memo4 = obj4.useMemo(() => {
    obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items56);
  const tmp178 = projectId(tmp2[74])(previewAppId, memo4);
  user = tmp178;
  const tmp180 = frameSurfaceOptions(tmp178);
  closure_70 = tmp180;
  let id;
  const tmp12Result = projectId(tmp2[75]);
  const tmp179 = frameSurfaceOptions;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp183 = null;
  if (tmp111) {
    tmp183 = previewAppId;
  }
  tmp12Result(id, tmp183);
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
  if (tmp178 != null) {
    id1 = tmp178.id;
  }
  const items59 = [id1, stateFromStores8, projectId1];
  callback21 = useCallback2(() => {
    obj = ConjurePreviewActionCreators;
    if (stateFromStores8) {
      obj.resumeConjurePreview(projectId1);
    } else {
      let id;
      const pauseConjurePreview = obj.pauseConjurePreview;
      const tmp = projectId1;
      if (user != null) {
        id = user.id;
      }
      pauseConjurePreview(tmp, id);
    }
  }, items59);
  const tmpResult69 = tmp(tmp2[31]);
  key = tmpResult69.useRoute().key;
  let tmp189;
  const tmpResult70 = tmp(tmp2[31]);
  if (tmpResult70.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp189 = onExit;
  }
  onExit = tmp189;
  const items60 = [tmp189, navigation, tmp8, projectId];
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
  const tmpResult71 = tmp(tmp2[30]);
  stateFromStores11 = tmpResult71.useStateFromStores(items62, () => ConjureProjectStore.isProjectDeleting(projectId1), items63);
  const items64 = [stateFromStores11, callback19, projectId1, guildId, tmp14, navigation];
  const effect7 = obj4.useEffect(() => {
    const tmp = stateFromStores11 && isShowingProject(projectId1, guildId, closure_7, navigation);
    if (tmp) {
      callback19();
    }
  }, items64);
  let obj7 = {
    projectId: projectId1,
    home: tmp195,
    isShowing() {
      return isShowingProject(projectId1, guildId, closure_7, navigation);
    },
    onBack: callback18,
    onClose: callback19
  };
  tmp195 = null;
  const tmp12Result8 = projectId(tmp2[77]);
  if (null == context) {
    tmp195 = guildId;
  }
  tmp12Result8(obj7);
  const tmp197 = projectId(tmp2[78])({ projectId: projectId1 });
  preview = tmp197;
  const effect8 = obj4.useEffect(() => () => {
    obj = projectId(navigation[62]);
    return obj.hideActionSheet(guildId(navigation[79]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult72 = tmp(tmp2[80]);
  conjurePreviewOpenDestination = tmpResult72.useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items65 = [conjurePreviewOpenDestination];
  memo5 = obj4.useMemo(() => {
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
  }, items65);
  active = isLoading(projectId1).active;
  const tmpResult73 = tmp(tmp2[82]);
  conjureControlActive = tmpResult73.useConjureControlActive(projectId1);
  const items66 = [sharedValue1];
  let tmp203 = null;
  const tmpResult74 = tmp(tmp2[30]);
  const stateFromStores12 = tmpResult74.useStateFromStores(items66, () => sharedValue1.isDeviceMuted());
  if (!tmp114) {
    tmp203 = null;
    if (tmp111) {
      tmp203 = null;
      if ("widget" === activeMode) {
        tmp203 = null;
        if ("available" === availability.profileState) {
          tmp203 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp203;
  const tmp204 = projectId(tmp2[83])(tmp203);
  pending = tmp204.pending;
  refresh = tmp204.refresh;
  const items67 = [active, projectId1];
  callback20 = obj4.useCallback(() => {
    const tmp = active;
    if (tmp) {
      stateFromStores1(projectId1);
    } else {
      gesture(projectId1);
    }
  }, items67);
  conjureAppSoundToggle = null;
  if (!tmp114) {
    conjureAppSoundToggle = null;
    if (tmp111) {
      conjureAppSoundToggle = null;
      if ("frame" === activeMode) {
        conjureAppSoundToggle = null;
        if (!stateFromStores8) {
          conjureAppSoundToggle = null;
          if (tmp179(tmp178)) {
            conjureAppSoundToggle = null;
            const tmpResult75 = tmp(tmp2[84]);
            if (tmpResult75.showsFrameSoundToggle(tmp178)) {
              const tmpResult76 = tmp(tmp2[85]);
              conjureAppSoundToggle = tmpResult76.getConjureAppSoundToggle(tmp178.id, tmp178.data.userMuted, stateFromStores12);
            }
          }
        }
      }
    }
  }
  const items68 = [activeMode, tmp114, callback16, tmp111, tmp180, stateFromStores8, refresh, tmp203, pending];
  const memo6 = obj4.useMemo(() => {
    let intl;
    let intl2;
    let tmp = null;
    if (!closure_39) {
      tmp = null;
      if (closure_38) {
        const tmp3 = activeMode;
        if ("frame" === activeMode) {
          const tmp4 = closure_70;
          if (tmp4) {
            const tmp5 = stateFromStores8;
            if (!tmp5) {
              obj = { accessibilityLabel: intl.string(_modDef4499.FZIHQN), disabled: false, onPress: callback16 };
              intl = intl7.intl;
            }
            tmp = obj;
          }
        }
        let tmp11 = null;
        if ("widget" === tmp3) {
          tmp11 = null;
          if (null != widgetApplicationId) {
            const obj2 = { accessibilityLabel: intl2.string(_modDef4499["/nOi5n"]), disabled: pending, onPress: refresh };
            intl2 = intl7.intl;
            tmp11 = obj2;
          }
        }
        obj = tmp11;
      }
    }
    return tmp;
  }, items68);
  const items69 = [activeMode, conjureControlActive, active, tmp114, tmp124, callback20, tmp111];
  memo7 = obj4.useMemo(() => {
    let tmp = null;
    if (!closure_39) {
      tmp = null;
      if (closure_38) {
        tmp = null;
        if ("frame" === activeMode) {
          tmp = null;
          if (closure_45) {
            const intl = intl7.intl;
            const string = intl.string;
            const tmp8 = _modDef4499;
            tmp = { accessibilityLabel: string(conjureControlActive ? tmp8.agwlrD : tmp8["XWU+XF"]), active, disabled: conjureControlActive, onPress: callback20 };
            obj = { accessibilityLabel: string(conjureControlActive ? tmp8.agwlrD : tmp8["XWU+XF"]), active, disabled: conjureControlActive, onPress: callback20 };
          }
        }
      }
    }
    return tmp;
  }, items69);
  const items70 = [activeMode, memo7, hasItem1, tmp114, conjureDebugPaneEnabled, guildId, memo5, callback15, callback14, callback12, callback8, callback21, previewAppId, tmp111, , , , , , ];
  let id2;
  const useCallback3 = obj4.useCallback;
  if (tmp178 != null) {
    id2 = tmp178.id;
  }
  items70[14] = id2;
  items70[15] = tmp180;
  items70[16] = tmp197;
  items70[17] = stateFromStores8;
  items70[18] = stateFromStores;
  items70[19] = conjureAppSoundToggle;
  const callback31 = useCallback3(() => {
    let id;
    let obj4;
    let tmp11;
    let tmp2;
    let tmp20;
    let tmp26;
    let tmp28;
    let tmp4;
    let tmp6;
    if (null != stateFromStores) {
      const obj3 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: tmp26(tmp28, obj4) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj4 = { project: tmp, guildId, openChat: callback8, onOpenChannel: memo5, annotate: tmp2, soundToggle: tmp4, pausePreview: tmp6, presence: tmp11, onHistory: callback14, onMakeCopy: callback12, onDebug: tmp20, preview };
      tmp2 = null;
      tmp26 = closure_25;
      tmp28 = ConjureProjectMoreSheetDefault;
      const tmp32 = memo7;
      if (null != memo7) {
        obj = { label: null, disabled: null, onPress: null };
        ({ accessibilityLabel: obj.label, disabled: obj.disabled, onPress: obj.onPress } = tmp32);
        tmp2 = obj;
      }
      tmp4 = null;
      const tmp3 = conjureAppSoundToggle;
      if (null != conjureAppSoundToggle) {
        const obj5 = { label: null, IconComponent: null, onPress: null };
        ({ accessibilityLabel: obj2.label, IconComponent: obj2.IconComponent, onPress: obj2.onPress } = tmp3);
        tmp4 = obj5;
      }
      tmp6 = null;
      if ("frame" === activeMode) {
        tmp6 = null;
        if (hasItem1) {
          tmp6 = { paused: stateFromStores8, onToggle: callback21 };
          const obj6 = { paused: stateFromStores8, onToggle: callback21 };
        }
      }
      tmp11 = null;
      if (!closure_39) {
        tmp11 = null;
        if (closure_38) {
          tmp11 = null;
          if (null != previewAppId) {
            const obj11 = { previewApplicationId: tmp13, previewFrameId: id };
            id = null;
            if (closure_70) {
              id = user.id;
            }
            tmp11 = obj11;
          }
        }
      }
      tmp20 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp20 = callback15;
      }
      showActionSheet(obj3);
    }
  }, items70);
  closure_89 = tmp211;
  const items71 = [tmp189, callback11, first2 && !tmp114];
  let tmp213 = "guild" === install_scope;
  const callback22 = obj4.useCallback(() => {
    let flag;
    const tmp = closure_89;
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
  }, items71);
  if (tmp213) {
    const publish = tmp168.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp213 = true === adds;
  }
  if (tmp213) {
    const status = tmp168.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp213 = true !== safetyHold;
  }
  if (tmp213) {
    tmp213 = !tmp168.publish.awaitingApproval;
  }
  let tmp217Result = null;
  if (!tmp114) {
    tmp217Result = null;
    if (tmp111) {
      tmp217Result = null;
      if (null != stateFromStores) {
        tmp217Result = null;
        if (memo1.length > 1) {
          let obj8 = { targets: memo1, activeTarget: memo2, projectName, onSelect: callback3, onSwipe: callback4 };
          const tmp12Result9 = projectId(tmp2[86]);
          const tmp217 = setFrameSurface;
          if (projectName == null) {
            projectName = "";
          }
          tmp217Result = tmp217(tmp12Result9, obj8);
        }
      }
    }
  }
  if (null != stateFromStores) {
    let tmp221;
    let obj19;
    if (!tmp169) {
      let obj9 = { style: tmp20.headerAction, hitSlop: tmp12(tmp2[21]).space.PX_4 / 2, onPress: callback31, accessibilityRole: "button", accessibilityLabel: intl.string(tmp(tmp2[64]).t["UKOtz+"]), children: setFrameSurface(MoreHorizontalIcon, obj10) };
      const tmp12Result10 = projectId(tmp2[87]);
      intl = tmp(tmp2[64]).intl;
      obj10 = { size: "md", color: tmp12(tmp2[21]).colors.INTERACTIVE_ICON_DEFAULT };
      MoreHorizontalIcon = tmp(tmp2[88]).MoreHorizontalIcon;
      tmp221 = setFrameSurface(tmp12Result10, obj9);
    }
    let obj11 = { onLayout: callback6, children: items72 };
    let obj12 = { onBackPress: callback22 };
    items72 = [setFrameSurface(c36, obj12), ];
    let obj13 = { onBack: callback18, center: tmp217Result, rightAction: tmp221 };
    items72[1] = setFrameSurface(projectId(tmp2[51]), obj13);
    const tmp230 = appChannel(sharedValue, obj11);
    let tmp228Result = null;
    if (projectId(tmp2[90])()) {
      tmp228Result = tmp228(tmp12(tmp2[91]), {});
    }
    const items73 = [stateFromStores9, result, isFocused, projectId1];
    const effect9 = obj4.useEffect(() => {
      const tmp = isFocused;
      if (tmp) {
        const tmp2 = stateFromStores9;
        if (tmp2) {
          const tmp3 = c5;
          if (!tmp3) {
            return map1(projectId1);
          }
        }
      }
    }, items73);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_90 = tmp234;
    const items74 = [true === routeFocused && isFocused && !result, projectId1];
    const effect10 = obj4.useEffect(() => {
      if (closure_90) {
        obj = ConjureActionCreators;
        const globalChatProject = obj.selectGlobalChatProject(projectId1);
        return () => {
          obj = guildId(navigation[33]);
          return obj.clearGlobalChatProject(projectId1);
        };
      }
    }, items74);
    const items75 = [guildId, projectId1, tmp14, result, isFocused];
    const effect11 = obj4.useEffect(() => {
      const tmp = closure_7;
      if (!tmp) {
        const tmp2 = isFocused;
        if (tmp2) {
          const tmp3 = c5;
          if (!tmp3) {
            obj = ConjureActionCreators;
            result = obj.setSelectedProjectForGuild(guildId, projectId1);
            return () => {
              obj = guildId(navigation[33]);
              return obj.setSelectedProjectForGuild(closure_1_0, null);
            };
          }
        }
      }
    }, items75);
    if (null != tmp8) {
      let obj14 = { style: tmp20.contentBare, children: items76 };
      items76 = [tmp228Result, tmp230, ];
      let obj15 = { style: items77, children: appChannel(sharedValue, obj16) };
      items77 = [, ];
      ({ content: arr93[0], centered: arr93[1] } = tmp20);
      obj16 = { style: tmp20.listError, children: items78 };
      const obj17 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
      items78 = [setFrameSurface(tmp(tmp2[92]).Text, obj17), ];
      const obj18 = { variant: "secondary", size: "sm", text: intl6.string(projectId(tmp2[65])["WFJ/vb"]), onPress: tmp8.retry };
      const Button2 = tmp(tmp2[93]).Button;
      intl6 = tmp(tmp2[64]).intl;
      items78[1] = setFrameSurface(Button2, obj18);
      items76[2] = setFrameSurface(sharedValue, obj15);
      obj19 = obj14;
    } else {
      let obj25;
      if (!projectExists) {
        if (!result) {
          if (tmp77 !== projectId1) {
            if (!tmp169) {
              obj19 = { style: tmp20.contentBare, children: null };
              const items79 = [tmp228Result, tmp230, ];
              const obj20 = { style: items80, children: null };
              items80 = [, ];
              ({ content: arr79[0], centered: arr79[1] } = tmp20);
              if (!stateFromStores2) {
                let tmp228Result7;
                if (!stateFromStores1) {
                  const obj21 = { style: tmp20.listError, children: items81 };
                  const obj22 = { variant: "heading-lg/semibold", color: "text-default", children: intl2.string(projectId(tmp2[65]).G1WwgK) };
                  const Text = tmp(tmp2[92]).Text;
                  intl2 = tmp(tmp2[64]).intl;
                  items81 = [setFrameSurface(Text, obj22), , ];
                  const obj23 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(projectId(tmp2[65]).fINulo) };
                  const Text2 = tmp(tmp2[92]).Text;
                  intl3 = tmp(tmp2[64]).intl;
                  items81[1] = setFrameSurface(Text2, obj23);
                  const obj24 = {
                    variant: "secondary",
                    size: "sm",
                    text: intl4.string(projectId(tmp2[65])["WFJ/vb"]),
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
                  intl4 = tmp(tmp2[64]).intl;
                  items81[2] = setFrameSurface(Button, obj24);
                  tmp228Result7 = tmp226(tmp227, obj21);
                }
                obj20.children = tmp228Result7;
                items79[2] = setFrameSurface(sharedValue, obj20);
                obj19.children = items79;
              }
              tmp228Result7 = tmp228(pendingNativeCreate, {});
            }
          }
        }
      }
      if (null != tmp63) {
        if (!tmp169) {
          if (projectExists) {
            obj25 = { style: tmp20.contentBare, children: items82 };
            items82 = [tmp228Result, tmp230, ];
            const obj26 = { style: items83, children: appChannel(sharedValue, obj27) };
            items83 = [, ];
            ({ content: arr82[0], centered: arr82[1] } = tmp20);
            obj27 = { style: tmp20.externalAppPanel, children: items84 };
            const obj28 = { variant: "heading-lg/semibold", color: "text-default", children: tmp63.title };
            items84 = [setFrameSurface(tmp(tmp2[92]).Text, obj28), ];
            const obj29 = { variant: "body-md/normal", color: "text-muted", children: tmp63.body };
            items84[1] = setFrameSurface(tmp(tmp2[92]).Text, obj29);
            items82[2] = setFrameSurface(sharedValue, obj26);
          }
          obj19 = obj25;
        }
      }
      if (!tmp169) {
        if (!projectExists) {
          obj25 = obj30;
        }
        obj30 = { style: tmp20.editor, children: items90 };
        const obj32 = { style: items85, pointerEvents: "none", children: tmp228Result };
        items85 = [tmp20.contentBare, absoluteFill.absoluteFill];
        const obj31 = { style: tmp20.editorStage, children: items86 };
        items86 = [setFrameSurface(sharedValue, obj32), tmp230, ];
        const obj33 = { style: tmp20.previewClip, children: setFrameSurface(View, obj34) };
        obj34 = { style: items87, children: tmp228Result11 };
        items87 = [tmp20.editor, animatedStyle];
        View = tmp12(tmp2[19]).View;
        if (!tmp114) {
          const items88 = [tmp20.stage, ];
          const tmp241 = tmp114 && tmp20.dockedStage;
          items88[1] = tmp241;
          const obj35 = { style: items88, children: appChannel(InsetFrameCard, obj36) };
          let tmp228Result8 = null;
          obj36 = { bare: tmp114, children: items89 };
          InsetFrameCard = tmp(tmp2[94]).InsetFrameCard;
          if (tmp112) {
            const obj37 = { style: tmp20.centered, children: setFrameSurface(pendingNativeCreate, {}) };
            tmp228Result8 = tmp228(tmp227, obj37);
          }
          items89 = [tmp228Result8, , ];
          let tmp228Result9 = null;
          if (tmp122) {
            tmp228Result9 = null;
            if (null != previewAppId) {
              const obj38 = { style: tmp122 && "frame" === activeMode ? tmp20.pane : tmp20.paneBackstage, pointerEvents: str12, accessibilityElementsHidden: !tmp124, importantForAccessibility: str13, children: setFrameSurface(PreviewFrame, obj39) };
              str12 = "none";
              if (tmp124) {
                str12 = "auto";
              }
              str13 = "no-hide-descendants";
              if (tmp124) {
                str13 = "auto";
              }
              obj39 = { applicationId: previewAppId, projectId: projectId1, frameSurface, launch: frameLaunchParams, onLoadEnd: tmp245, visible: tmp124, canLaunch: isFocused && stateFromStores10 || conjureAgentNeedsPreview, moved: "settled" === conjureMoveSettlingState };
              tmp245 = undefined;
              PreviewFrame = tmp(tmp2[95]).PreviewFrame;
              if ("loaded" !== tmp93) {
                if (tmp122 && "frame" === activeMode) {
                  tmp245 = callback5;
                }
              }
              if (tmp124) {
                tmp124 = !first2;
              }
              if (tmp124) {
                tmp124 = isFocused;
              }
              if (tmp124) {
                tmp124 = stateFromStores10;
              }
              tmp228Result9 = tmp228(tmp227, obj38);
            }
          }
          items89[1] = tmp228Result9;
          let tmp228Result10 = null;
          if (tmp111) {
            tmp228Result10 = null;
            if (null != previewAppId) {
              tmp228Result10 = null;
              if (!(tmp122 && "frame" === activeMode)) {
                const obj40 = { style: tmp20.pane, children: setFrameSurface(projectId(tmp2[95]), obj41) };
                obj41 = { projectId: projectId1, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp81, botInstall: memo, waitingForPreviewBot: tmp120, moveSettling: conjureMoveSettlingState, paused: stateFromStores8, onResume: callback17 };
                tmp228Result10 = tmp228(tmp227, obj40);
              }
            }
          }
          items89[2] = tmp228Result10;
          tmp228Result11 = tmp228(tmp227, obj35);
        } else {
          tmp228Result11 = null;
        }
        items86[2] = setFrameSurface(sharedValue, obj33);
        items90 = [appChannel(sharedValue, obj31), , ];
        let tmp228Result12 = null;
        if (!tmp114) {
          tmp228Result12 = null;
          if (!tmp112) {
            tmp228Result12 = null;
            if (first > 0) {
              const obj42 = { projectId: projectId1, bottomOffset: first + projectId(tmp2[21]).space.PX_20, chatOpen: tmp114 || first2, hidden: tmp114 || first2 || !isFocused || !stateFromStores9, onOpenChat: callback8 };
              const tmp12Result11 = projectId(tmp2[96]);
              tmp228Result12 = tmp228(tmp12Result11, obj42, projectId1);
            }
          }
        }
        items90[1] = tmp228Result12;
        const obj43 = { projectId: projectId1, guildId: projectGuildId, progress: sharedValue3, open: first2, docked: tmp114, top: sum, keyboardHeight: tmp21, themeGradient: tmp228Result, onOpenChange: callback10, onDragDismissKeyboard: callback9, onClose: callback11, onRestingHeightChange: tmp19, onSwipeSurface: tmp250, bar: setFrameSurface(tmp12Result13, obj45), children: setFrameSurface(sharedValue, obj47) };
        const tmp12Result12 = projectId(tmp2[97]);
        if (projectGuildId == null) {
          projectGuildId = guildId;
        }
        tmp250 = undefined;
        if (memo1.length > 1) {
          tmp250 = callback4;
        }
        obj45 = { projectId: projectId1, paused: tmp252, annotateAction: memo7, publishAction: tmp228Result13, onOpenMenu: callback31, onOpenChat: callback7 };
        tmp252 = tmp116;
        tmp12Result13 = projectId(tmp2[98]);
        if (!(tmp114 || first2)) {
          tmp252 = !isFocused;
        }
        if (!tmp252) {
          tmp252 = !stateFromStores9;
        }
        tmp228Result13 = null;
        if (null != stateFromStores) {
          tmp228Result13 = null;
          if (!tmp169) {
            tmp228Result13 = null;
            if (null == tmp63) {
              if (!tmp213) {
                const obj46 = { project: stateFromStores, button: tmp168 };
                tmp228Result13 = tmp228(tmp12(tmp2[99]), obj46);
              } else {
                tmp228Result13 = null;
                if (true === preview_ready) {
                  tmp228Result13 = null;
                  if (!tmp112) {
                    if (availability.modes.length > 0 || tmp106) {
                      tmp228Result13 = null;
                    }
                  }
                }
              }
            }
          }
        }
        obj47 = { style: tmp20.chatPane, children: setFrameSurface(Provider, obj48) };
        obj48 = { value: tmp168.publishOptions, children: setFrameSurface(Provider2, obj49) };
        Provider = tmp(tmp2[100]).ConjurePublishActionContext.Provider;
        obj49 = { value: projectId1, children: setFrameSurface(projectId(tmp2[102]), obj50) };
        Provider2 = tmp(tmp2[101]).ConjureFileMentionProjectContext.Provider;
        obj50 = { projectId: projectId1, transcriptTopInset: num2, onRestoreVersion: callback13, hidden: !(tmp114 || first2), composerRef: ref, onComposerFocusChange: callback };
        items90[2] = setFrameSurface(tmp12Result12, obj43);
      }
      const obj51 = { style: tmp20.contentBare, children: items91 };
      items91 = [tmp228Result, tmp230, ];
      const obj52 = { style: items92, children: setFrameSurface(sharedValue, obj53) };
      items92 = [, ];
      ({ content: arr91[0], centered: arr91[1] } = tmp20);
      obj53 = { style: tmp20.listError, children: setFrameSurface(Text3, obj54) };
      obj54 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(projectId(tmp2[65]).Y2sGrh) };
      Text3 = tmp(tmp2[92]).Text;
      intl5 = tmp(tmp2[64]).intl;
      items91[2] = setFrameSurface(sharedValue, obj52);
      obj30 = obj51;
    }
    return appChannel(sharedValue, obj19);
  }
  let tmp223Result = null;
  if (null != memo6) {
    const obj55 = { style: tmp20.headerAction, hitSlop: projectId(tmp2[21]).space.PX_4 / 2, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: obj56, children: setFrameSurface(tmp225, obj57) };
    ({ onPress: obj44.onPress, disabled: obj44.disabled, accessibilityLabel: obj44.accessibilityLabel } = memo6);
    let headerActionDisabled = memo6.disabled;
    obj56 = { disabled: memo6.disabled };
    const tmp12Result14 = projectId(tmp2[87]);
    tmp225 = sharedValue;
    if (headerActionDisabled) {
      headerActionDisabled = tmp20.headerActionDisabled;
    }
    obj57 = { style: headerActionDisabled, children: setFrameSurface(RefreshIcon, obj58) };
    obj58 = { size: "md", color: projectId(tmp2[21]).colors.INTERACTIVE_ICON_DEFAULT };
    RefreshIcon = tmp(tmp2[89]).RefreshIcon;
    tmp223Result = tmp223(tmp12Result14, obj55);
  }
  tmp221 = tmp223Result;
};
