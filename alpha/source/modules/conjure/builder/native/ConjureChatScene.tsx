// Module ID: 19512
// Function ID: 19513
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 2127, 8040, 8071, 7991, 5552, 8052, 7999, 5580, 21, 1383, 12139, 1662, 5398, 575, 19513, 1509, 19514, 1637, 19515, 1651, 1715, 504, 19516, 7986, 11024, 7835, 11050, 19517, 19518, 15565, 19520, 19521, 5583, 19522, 6116, 5553, 8024, 11324, 11086, 19523, 5836, 19525, 19526, 5951, 5936, 5942, 8072, 8070, 1510, 8023, 19535, 19541, 5834, 11022, 1114, 4499, 17703, 11278, 6115, 11272, 11283, 11271, 19542, 8002, 14286, 15135, 19543, 19545, 19550, 19566, 11030, 19567, 19568, 9303, 19593, 5925, 5939, 19594, 19614, 19616, 19618, 11075, 11180, 19631, 5544, 5543, 7056, 2]
// Exports: default

// Module 19512 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import spring_spring from "spring/spring" /* 5936 */;
import springPresets from "springPresets" /* 5942 */;
import timing_timing from "timing/timing" /* 5951 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 7056 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7986 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import releaseConjurePreviewFrame from "releaseConjurePreviewFrame" /* 8023 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 8070 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 8072 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11022 */;
import ConjureRemix from "ConjureRemix" /* 11024 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11271 */;
import AnimatedKeyboardExperiment from "AnimatedKeyboardExperiment" /* 12139 */;
import restartFrames from "restartFrames" /* 15135 */;
import InsetFrame from "InsetFrame" /* 19513 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19521 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19523 */;
import ConjureEditorChatSheet from "ConjureEditorChatSheet" /* 19526 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19550 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8040 */;
import ConjurePreviewPauseStore from "ConjurePreviewPauseStore" /* 8071 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7991 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8052 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;
let _require, c6, c7, closure_3, closure_4, navigation, set;

let Easing;
let c10;
let closure_18;
let closure_19;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
function isShowingProject(arg0, isFocused) {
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
  if (null != isFocused) {
    let name;
    if (findLastResult != null) {
      name = findLastResult.name;
    }
    const tmp13 = "conjure" === name && isFocused.isFocused();
    return tmp13;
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
    let subRouteId;
    if (coerceChannelRouteResult != null) {
      subRouteId = coerceChannelRouteResult.params.subRouteId;
    }
    return subRouteId === arg0;
  }
}
function BackPressHandler(onBackPress) {
  onBackPress = onBackPress.onBackPress;
  obj = useNavigatorBackPressHandler;
  obj.useNavigatorBackPressHandler(onBackPress);
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ ActivityIndicator: metroRequire, StyleSheet: metroImportDefault, View: metroImportAll } = react_native);
({ closeConnection: c10, openConjureBuilder: unpackModuleId } = ConjureConnectionStore);
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_18, jsxs: closure_19 } = Fragment);
let PlatformUtils = PlatformUtils_mod;
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  const _module4 = AnimatedKeyboardExperiment;
  result = _module4.isAnimatedAndroidKeyboard();
}
const map = new Map();
let obj = { duration: 260, easing: Easing.bezier(0.38, 0.7, 0.125, 1) };
Easing = _mod1662.Easing;
let closure_23 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  let obj2;
  obj = { content: { flex: 1, paddingBottom }, editorStage: obj2, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, previewClip: { flex: 1, overflow: "hidden" }, stage: InsetFrame.insetFrameStage, dockedStage: { zIndex: -1 }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  obj2 = { flex: 1, paddingBottom: paddingBottom2 };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_25 = { code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})" };
let closure_26 = { code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_27 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})" };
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
  let c25;
  let c45;
  let entryPoint;
  let first;
  let first1;
  let frameLaunchParams;
  let has_activity;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let isResolving;
  let items58;
  let items62;
  let items63;
  let items64;
  let items65;
  let items66;
  let items67;
  let items68;
  let items69;
  let items70;
  let items72;
  let items73;
  let items74;
  let items75;
  let items76;
  let obj14;
  let obj20;
  let obj22;
  let obj29;
  let obj31;
  let obj34;
  let obj36;
  let obj40;
  let obj41;
  let obj42;
  let obj43;
  let obj44;
  let obj47;
  let obj48;
  let onExit;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let str8;
  let str9;
  let sum;
  let tmp11;
  let tmp130;
  let tmp141;
  let tmp142;
  let tmp143;
  let tmp144;
  let tmp145;
  let tmp146;
  let tmp176;
  let tmp179;
  let tmp193Result;
  let tmp193Result10;
  let tmp196;
  let tmp20;
  let tmp213;
  let tmp22;
  let tmp220;
  let tmp222;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp4Result10;
  let tmp4Result14;
  let tmp65;
  let tmp78;
  let tmp79;
  let tmp81;
  let tmp82;
  let top;
  let widgetApplicationId;
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
  _slicedToArray = undefined;
  let sharedValue;
  first1 = undefined;
  let stateFromStores;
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
  c25 = undefined;
  closure_26 = undefined;
  let callback2;
  let first3;
  let closure_29;
  let c31;
  let closure_32;
  let closure_33;
  let closure_34;
  let stateFromStores5;
  let conjureAgentNeedsPreview;
  let closure_37;
  let hasItem1;
  let canAnnotate;
  let c40;
  let first4;
  let memo1;
  let memo2;
  let callback3;
  c45 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let isFocused;
  let stateFromStores6;
  let ref2;
  let memo4;
  let callback10;
  let closure_55;
  let callback11;
  let callback12;
  let conjureDebugPaneEnabled;
  let callback13;
  let customId;
  let id;
  let closure_62;
  let callback14;
  let callback21;
  let key;
  onExit = undefined;
  let callback16;
  let callback17;
  let stateFromStores7;
  let preview;
  let conjurePreviewOpenDestination;
  let memo6;
  let closure_73;
  let closure_74;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  obj = guildId(navigation[19]);
  navigation = obj.useNavigation();
  let obj2 = sharedValue;
  let tmp4 = projectId;
  const context = sharedValue.useContext(projectId(navigation[20]));
  _asyncToGenerator = tmp6;
  let tmp7 = projectId(navigation[21])();
  ({ top, bottom } = tmp7);
  const tmp8 = _slicedToArray;
  [first, tmp11] = sharedValue.useState(0);
  let tmp12 = view(bottom, first);
  const tmp13 = projectId(navigation[22])();
  _slicedToArray = tmp13;
  let obj3 = guildId(navigation[15]);
  sharedValue = obj3.useSharedValue(false);
  let obj4 = guildId(navigation[15]);
  const sharedValue1 = obj4.useSharedValue(false);
  let obj5 = guildId(navigation[15]);
  const sharedValue2 = obj5.useSharedValue(false);
  let items = [sharedValue1, sharedValue2];
  const callback = sharedValue.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items);
  [first1, tmp20] = sharedValue.useState(0);
  const items1 = [c25, sharedValue1, sharedValue2];
  let c0;
  let c1;
  [tmp22, tmp23, tmp24] = items1;
  let obj6 = { onStart: ConjureChatSceneTsx1, onEnd: ConjureChatSceneTsx2 };
  const tmp21 = guildId(navigation[23]);
  class ConjureChatSceneTsx1 {
    constructor(height) {
      const tmp = height.height > 0 && !_undefined.get();
      if (tmp) {
        result = _undefined2.set(false);
      }
    }
  }
  const items2 = [tmp23, tmp24];
  ConjureChatSceneTsx1.__closure = items2;
  ConjureChatSceneTsx1.__workletHash = 543192859245;
  ConjureChatSceneTsx1.__initData = tmp22;
  const items3 = [closure_26, sharedValue1, sharedValue, sharedValue2, , , ];
  const useKeyboardHandler = tmp21.useKeyboardHandler;
  items3[4] = tmp(tmp2[24]).scheduleOnRN;
  items3[5] = tmp20;
  items3[6] = bottom;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items3;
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
  const items4 = [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
  ConjureChatSceneTsx2.__closure = items4;
  ConjureChatSceneTsx2.__workletHash = 10313113607729;
  ConjureChatSceneTsx2.__initData = tmp25;
  const items5 = [sharedValue1, sharedValue2, sharedValue, bottom];
  useKeyboardHandler(obj6, items5);
  const items6 = [views];
  const items7 = [projectId];
  const tmpResult = tmp(tmp2[25]);
  stateFromStores = tmpResult.useStateFromStores(items6, () => {
    let project = ConjureProjectStore.getProject(projectId);
    if (project == null) {
      project = null;
    }
    return project;
  }, items7);
  const tmpResult27 = tmp(tmp2[26]);
  const trackConjureBuilderOpened = tmpResult27.useTrackConjureBuilderOpened(projectId, entryPoint);
  const items8 = [views];
  const items9 = [projectId];
  const tmpResult28 = tmp(tmp2[25]);
  const stateFromStoresObject = tmpResult28.useStateFromStoresObject(items8, () => {
    let guild_id;
    let name;
    let prop;
    const project = ConjureProjectStore.getProject(projectId);
    const obj2 = { projectExists: null != project, projectUnavailable: result, projectName: name, projectGuildId: guild_id, previewAppId: prop };
    const obj3 = ConjureActionCreators;
    result = obj3.isConjureProjectUnavailable(projectId);
    obj = ConjureProjectStore;
    const tmp = projectId;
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
  }, items9);
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const projectUnavailable = stateFromStoresObject.projectUnavailable;
  const items10 = [views];
  const items11 = [projectId];
  const tmpResult29 = tmp(tmp2[25]);
  stateFromStores1 = tmpResult29.useStateFromStores(items10, () => {
    result = null == ConjureProjectStore.getProject(projectId);
    const tmp = projectId;
    if (result) {
      obj = ConjureRemix;
      result = obj.isConjureRemixCreating(tmp);
    }
    return result;
  }, items11);
  const items12 = [views];
  const items13 = [guildId, tmp6];
  const tmpResult30 = tmp(tmp2[25]);
  let tmp38 = tmpResult30.useStateFromStores(items12, () => {
    let ownedProjectsFetchState;
    if (closure_3) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items13) || stateFromStores1;
  if (!tmp38) {
    tmp38 = null != context && !projectExists && !projectUnavailable;
    const tmp39 = null != context && !projectExists && !projectUnavailable;
  }
  const items14 = [tmp33, previewAppChannels];
  const items15 = [projectId];
  const tmpResult31 = tmp(tmp2[25]);
  const stateFromStores2 = tmpResult31.useStateFromStores(items14, () => {
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
    const tmp = projectId;
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    return integrationStatus;
  }, items15);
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
  const useApplication = tmp(tmp2[29]).useApplication;
  tmp(tmp2[29]);
  isLoading = useApplication(previewAppId).isLoading;
  const items16 = [activeMode];
  const items17 = [projectId];
  const tmpResult33 = tmp(tmp2[25]);
  const stateFromStores3 = tmpResult33.useStateFromStores(items16, () => ConjurePublishStatusStore.getPublishStatus(projectId), items17);
  const items18 = [availability];
  const items19 = [projectId];
  const tmpResult34 = tmp(tmp2[25]);
  const stateFromStores4 = tmpResult34.useStateFromStores(items18, () => ConjureLastPublishStatusStore.getPublishStatus(projectId), items19);
  const tmpResult35 = tmp(tmp2[30]);
  const fallbackConjurePublishStatus = tmpResult35.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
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
  let tmp51;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp51 = views.views;
    }
  }
  views = tmp51;
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  const tmp53 = tmp4(tmp2[31])(projectId);
  let value = appChannel.get(projectId);
  if (value == null) {
    value = null;
  }
  const items20 = [projectId];
  const callback1 = obj2.useCallback((mode) => {
    if (map.has(projectId)) {
      map.delete(projectId);
    }
    result = obj.set(tmp, mode);
    if (map.size > 50) {
      const iter = map.keys();
      const value = iter.next().value;
      if (null != value) {
        map.delete(value);
      }
    }
  }, items20);
  let obj7 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp51, initialSelection: value, onSelectionChange: callback1 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[32]).useConjurePreviewMode;
  tmp(tmp2[32]);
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
  const conjurePreviewMode = useConjurePreviewMode(obj7);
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
  const tmpResult37 = tmp(tmp2[33]);
  const conjurePreviewModeRequests = tmpResult37.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult38 = tmp(tmp2[34]);
  const conjureTraceRequests = tmpResult38.useConjureTraceRequests(projectId, () => {
    obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp65, c25] = tmp8(obj2.useState(null), 2);
  tmp8(obj2.useState(null), 2);
  const tmp8Result8 = tmp8(obj2.useState(null), 2);
  closure_26 = tmp8Result8[1];
  const items21 = [projectId, tmp6, stateFromStores1];
  const first2 = tmp8Result8[0];
  const effect = obj2.useEffect(() => {
    const tmp = stateFromStores1;
    if (!tmp) {
      const tmp2 = closure_3;
      if (tmp2) {
        const tmp4 = projectId;
        if (null == ConjureProjectStore.getProject(projectId)) {
          const obj2 = ConjureActionCreators;
          const missingConjureProjectNow = obj2.fetchMissingConjureProjectNow(tmp4);
        }
      }
      obj = ConjureActionCreators;
      const project = obj.getProject(projectId);
      project.then(() => closure_1_25(projectId), () => closure_1_26(projectId));
    }
  }, items21);
  const tmp69 = null != previewAppId && null != tmp4(tmp2[36])(previewAppId);
  const items22 = [projectId, guildId];
  callback2 = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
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
            const obj4 = tmp3(navigation[37]);
            navigation = 1;
            const obj6 = { value: obj4.retryConjurePreviewBot(projectId, guildId), done: false };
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
            obj = { text: obj2.conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0), variant: "critical" };
            const open = projectId(navigation[38]).open;
            const tmp7 = projectId(navigation[38]);
            obj2 = tmp3(navigation[37]);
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
  }), items22);
  const tmp8Result9 = tmp8(obj2.useState("closed"), 2);
  first3 = tmp8Result9[0];
  closure_29 = tmp75;
  ref = obj2.useRef(null);
  [tmp78, tmp79] = tmp8(obj2.useState(false), 2);
  tmp8(obj2.useState(false), 2);
  [tmp81, tmp82] = tmp8(obj2.useState("loaded"), 2);
  c31 = tmp82;
  let tmp83 = "waiting" === tmp81;
  closure_32 = tmp83;
  tmp8(obj2.useState("loaded"), 2);
  const tmp8Result12 = tmp8(obj2.useState(projectId), 2);
  const tmp71 = _asyncToGenerator;
  if (tmp8Result12[0] !== projectId) {
    tmp8Result12[1](projectId);
    tmp8Result9[1]("closed");
    tmp79(false);
    tmp82("loaded");
  } else {
    const tmp85 = null == stateFromStores2 || true === preview_ready || tmp83;
    if (!tmp85) {
      tmp82("waiting");
    }
  }
  let tmp91 = 0 === availability.modes.length;
  if (tmp91) {
    let str = "automod";
    let tmp92 = "automod" === surface;
    if (!tmp92) {
      let tmp93 = null == surface;
      if (tmp93) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[39]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp93 = true === hasItem;
      }
      tmp92 = tmp93;
    }
    tmp91 = tmp92;
  }
  const tmp96 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp91);
  let tmp97 = null == stateFromStores2 && first2 !== projectId;
  if (!tmp97) {
    tmp97 = tmp70 && null != previewAppId && isResolving;
  }
  let tmp99 = tmp83;
  if (!tmp99) {
    tmp99 = !tmp96 && !tmp97;
  }
  let tmp101 = "closed" !== first3;
  closure_33 = tmp99;
  closure_34 = tmp102;
  const items23 = [isLoading];
  const items24 = [projectId];
  const tmpResult39 = tmp(tmp2[25]);
  stateFromStores5 = tmpResult39.useStateFromStores(items23, () => ConjurePreviewPauseStore.isPaused(projectId), items24);
  const tmpResult40 = tmp(tmp2[40]);
  conjureAgentNeedsPreview = tmpResult40.useConjureAgentNeedsPreview(projectId);
  const tmpResult41 = tmp(tmp2[41]);
  const conjureMoveSettlingState = tmpResult41.useConjureMoveSettlingState(projectId);
  const tmp106 = tmp4(tmp2[37])(stateFromStores, stateFromStores2, activeMode);
  closure_37 = tmp106;
  hasItem1 = tmp96 && tmp69;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp106;
  }
  let tmp108 = hasItem1 && !stateFromStores5;
  let tmp110 = tmp109 && !tmp83;
  canAnnotate = tmp110;
  if (tmp108) {
    tmp108 = tmp78 || tmp109 || conjureAgentNeedsPreview;
  }
  const tmp112 = tmp108 && !tmp78;
  if (tmp112) {
    tmp79(true);
  }
  let obj8 = { installScope: install_scope, previewReady: tmp70, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[42]).previewBotInstallBlocksMode;
  tmp(tmp2[42]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  result = previewBotInstallBlocksMode(activeMode, obj8);
  c40 = result;
  const items25 = [tmp106, result, callback2, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c40) {
      tmp = { onAddBot: callback2, loading: isLoading || closure_37 };
      obj = { onAddBot: callback2, loading: isLoading || closure_37 };
    }
    return tmp;
  }, items25);
  const tmp8Result13 = tmp8(obj2.useState(0), 2);
  first4 = tmp8Result13[0];
  const items26 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp51];
  const tmp120 = tmp8Result13[1];
  memo1 = obj2.useMemo(() => {
    obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views);
  }, items26);
  const items27 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(() => {
    obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items27);
  const items28 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj2.useCallback((mode) => {
    obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items28);
  const items29 = [memo2, callback3, memo1];
  const callback4 = obj2.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        const obj2 = conjurePreviewTargets;
        let closure_0 = obj2.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => {
          obj = guildId(navigation[43]);
          return obj.previewTargetKey(item) === closure_0;
        });
        if (-1 !== findIndexResult) {
          const sum = findIndexResult + arg0;
          const tmp3 = sum < 0 || sum >= memo1.length;
          if (!tmp3) {
            const tmp9Result = HapticUtils;
            result = tmp9Result.triggerHapticFeedback(tmp9(5836).HapticFeedbackTypes.SELECTION);
            callback3(memo1[sum]);
          }
        }
      }
    }
  }, items29);
  const items30 = [tmp83];
  const callback5 = obj2.useCallback((arg0) => {
    _undefined(arg0);
    const tmp2 = closure_32;
    if (tmp2) {
      closure_29("closed");
    }
  }, items30);
  const first5 = availability.modes[0];
  if (tmp83) {
    tmp83 = tmp96;
  }
  if (tmp83) {
    if (null != first5) {
      if (activeMode !== first5) {
        setMode(first5);
      }
    }
    const tmp126 = "frame" === first5 && tmp69;
    if (!tmp126) {
      callback5("loaded");
    }
  }
  [tmp130, c45] = tmp8(obj2.useState(top + tmp(tmp2[45]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  tmp8(obj2.useState(top + tmp(tmp2[45]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback6 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp99) {
    sum = top + setView;
  }
  num = 1;
  if (!tmp99) {
    const tmpResult43 = tmp(tmp2[46]);
    num = tmpResult43.sheetProgressForSnap(first3);
  }
  const tmpResult44 = tmp(tmp2[15]);
  sharedValue3 = tmpResult44.useSharedValue(num);
  ref = obj2.useRef(false);
  const items31 = [num, sharedValue3];
  const effect1 = obj2.useEffect(() => {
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
  }, items31);
  const items32 = [sharedValue1, sharedValue2];
  const callback7 = obj2.useCallback(() => {
    closure_48.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_29("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items32);
  callback8 = obj2.useCallback(() => {
    closure_29((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items33 = [sharedValue1, sharedValue2, tmp99 || tmp101, sharedValue, tmp13];
  const callback9 = obj2.useCallback(() => closure_29("closed"), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    result = sharedValue.set(closure_34);
    if (!closure_34) {
      const result1 = sharedValue1.set(false);
      if (closure_4.get() <= 0) {
        const result2 = sharedValue2.set(false);
      }
    }
  }, items33);
  const items34 = [callback2, tmp99 || tmp101, , , , ];
  let tmp140 = tmp96;
  const useAnimatedStyle = tmp(tmp2[15]).useAnimatedStyle;
  tmp(tmp2[15]);
  if (tmp96) {
    tmp140 = "bot" === activeMode;
  }
  if (tmp140) {
    tmp140 = setFrameSurface;
  }
  items34[2] = tmp140;
  items34[3] = sharedValue2;
  items34[4] = tmp13;
  items34[5] = first;
  [tmp141, tmp142, tmp143, tmp144, tmp145, tmp146] = items34;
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
            num = Math.max(0, closure_1_3.get() - closure_1_4);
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
  const items35 = [tmp142, tmp143, tmp144, tmp145, tmp146];
  ConjureChatSceneTsx3.__closure = items35;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp141;
  const items36 = [tmp99, first1, first3, first4];
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx3);
  const items37 = [hasItem1, projectId];
  const memo3 = obj2.useMemo(() => {
    const tmp = closure_33;
    if (!tmp) {
      if ("peek" === first3) {
        if (first4 > 0) {
          result = (1 - ConjureEditorChatSheet.CONJURE_CHAT_SHEET_PEEK_PROGRESS) * tmp8;
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          return Math.max(0, Math.round(result - Math.min(result, 0.72 * first1)));
        }
      }
    }
    return 0;
  }, items36);
  const effect2 = obj2.useEffect(() => {
    if (hasItem1) {
      obj = ConjurePlatformUtils;
      return obj.registerNativeConjurePreviewHost(projectId);
    }
  }, items37);
  const items38 = [previewAppId];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      obj = ConjurePreviewActionCreators;
      result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        obj = guildId(navigation[51]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items38);
  const tmpResult46 = tmp(tmp2[52]);
  isFocused = tmpResult46.useIsFocused();
  const items39 = [stateFromStores];
  const tmpResult47 = tmp(tmp2[25]);
  stateFromStores6 = tmpResult47.useStateFromStores(items39, () => "active" === stateFromStores.getState(), []);
  ref2 = obj2.useRef(Symbol("ConjureChatScene"));
  const items40 = [conjureAgentNeedsPreview, stateFromStores6, isFocused, previewAppId, projectId];
  const effect3 = obj2.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      const tmp3 = isFocused;
      if (!tmp3) {
        const tmp5 = conjureAgentNeedsPreview;
        if (!tmp5) {
          obj = guildId(navigation[53]);
          result = obj.releaseConjurePreviewFrameHold(tmp, projectId, current);
        }
        return () => {
          obj = releaseConjurePreviewFrame;
          result = obj.releaseConjurePreviewFrameHold(previewAppId, projectId, current);
        };
      }
      const obj2 = guildId(navigation[53]);
      const result1 = obj2.acquireConjurePreviewFrameHold(tmp, current);
    }
  }, items40);
  const tmp154 = tmp4(tmp2[54])(projectId, guildId);
  const tmp155 = tmp4(tmp2[55])(projectId);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items41 = [guildId, navigation, tmp6];
  memo4 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[35]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        obj = guildId(navigation[35]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items41);
  const items42 = [guildId, memo4, stateFromStores];
  callback10 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: frameSurface(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo4 };
      showActionSheet(obj);
    }
  }, items42);
  closure_55 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp71(function*(arg0, value) {
    let Z4n6LX;
    let formatToPlainString;
    let intl2;
    let obj13;
    let obj15;
    let obj2;
    let obj7;
    closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c5;
      try {
        let closure_2;
        let c1;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp;
            closure_2 = tmp4;
            c1 = undefined;
            let tmp55 = closure_1;
            if (closure_1 === undefined) {
              tmp55 = null;
            }
            c1 = tmp55;
            closure_2 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else if (!ref.current) {
              ref.current = true;
              const obj6 = { text: intl2.string(projectId(navigation[59]).qqlUiW), icon: closure_0(navigation[60]).UndoIcon };
              const open = projectId(navigation[38]).open;
              const tmp40 = projectId(navigation[38]);
              intl2 = closure_0(navigation[58]).intl;
              open("CONJURE_VERSION_RESTORING", obj6);
              c5 = 2;
              c6 = 4;
              c7 = 1;
              const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
              obj7 = closure_0(navigation[61]);
              return obj8;
            }
          } else if (2 === c6) {
            c5 = 0;
            ref.current = false;
            throw closure_4;
          } else if (3 === c6) {
            const presentError = closure_0(navigation[62]).presentError;
            const tmp23 = closure_0(navigation[62]);
            const intl = closure_0(navigation[58]).intl;
            presentError(intl.string(projectId(navigation[59])["PSdo+w"]));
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
                const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[60]).UndoIcon };
                const open2 = projectId(navigation[38]).open;
                const tmp73 = projectId(navigation[38]);
                const intl3 = closure_0(navigation[58]).intl;
                formatToPlainString = intl3.formatToPlainString;
                obj13 = { title: obj15.versionTitle(closure_0.subject).short };
                Z4n6LX = projectId(navigation[59]).Z4n6LX;
                obj15 = closure_0(navigation[63]);
                open2("CONJURE_VERSION_RESTORED", obj11);
                if (null != c1) {
                  c6 = 5;
                  c7 = 1;
                  const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
                  obj2 = closure_0(navigation[64]);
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
              closure_2 = value;
              if (null != closure_2) {
                const obj12 = closure_0(navigation[62]);
                obj12.presentError(closure_2);
              }
            }
            c5 = 0;
            ref.current = false;
          }
          c7 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp56) {
        closure_4 = tmp56;
        if (0 === c5) {
          c7 = 3;
          throw tmp56;
        } else if (1 === tmp58) {
          c6 = 2;
        } else {
          c6 = 3;
        }
      }
    }
  });
  const items43 = [projectId];
  callback11 = useCallback(function() {
    return closure_0(...arguments);
  }, items43);
  const items44 = [callback11, projectId];
  callback12 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: frameSurface(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback11 };
    showActionSheet(obj);
  }, items44);
  const tmpResult48 = tmp(tmp2[66]);
  conjureDebugPaneEnabled = tmpResult48.useConjureDebugPaneEnabled();
  const items45 = [navigation, projectId];
  callback13 = obj2.useCallback(() => {
    obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items45);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items46 = [frameSurface, customId];
  const memo5 = obj2.useMemo(() => {
    obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items46);
  const tmp164 = tmp4(tmp2[68])(previewAppId, memo5);
  const tmp165 = setMode(tmp164);
  closure_62 = tmp165;
  const items47 = [previewAppId];
  callback14 = obj2.useCallback(() => {
    if (null != previewAppId) {
      obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items47);
  const items48 = [projectId];
  id = undefined;
  const callback15 = obj2.useCallback(() => {
    obj = ConjurePreviewActionCreators;
    obj.resumeConjurePreview(projectId);
  }, items48);
  const useCallback2 = obj2.useCallback;
  if (tmp164 != null) {
    id = tmp164.id;
  }
  const items49 = [id, stateFromStores5, projectId];
  callback21 = useCallback2(() => {
    obj = ConjurePreviewActionCreators;
    if (stateFromStores5) {
      obj.resumeConjurePreview(projectId);
    } else {
      id = undefined;
      const pauseConjurePreview = obj.pauseConjurePreview;
      const tmp = projectId;
      if (id != null) {
        id = id.id;
      }
      pauseConjurePreview(tmp, id);
    }
  }, items49);
  const tmpResult49 = tmp(tmp2[52]);
  key = tmpResult49.useRoute().key;
  let tmp170;
  const tmpResult50 = tmp(tmp2[52]);
  if (tmpResult50.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp170 = onExit;
  }
  onExit = tmp170;
  const items50 = [tmp170, navigation];
  callback16 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items50);
  const items51 = [callback16, projectId];
  callback17 = obj2.useCallback(() => {
    authStore(projectId);
    callback16();
  }, items51);
  const items52 = [tmp33];
  const items53 = [projectId];
  const tmpResult51 = tmp(tmp2[25]);
  stateFromStores7 = tmpResult51.useStateFromStores(items52, () => ConjureProjectStore.isProjectDeleting(projectId), items53);
  const items54 = [stateFromStores7, callback17, projectId, tmp6, navigation];
  const effect4 = obj2.useEffect(() => {
    let tmp = stateFromStores7;
    if (tmp) {
      let tmp5 = null;
      const tmp2 = isShowingProject;
      const tmp3 = projectId;
      if (closure_3) {
        tmp5 = navigation;
      }
      tmp = tmp2(tmp3, tmp5);
    }
    if (tmp) {
      callback17();
    }
  }, items54);
  let obj9 = {
    projectId,
    home: tmp176,
    isShowing() {
      let tmp3 = null;
      const tmp = isShowingProject;
      const tmp2 = projectId;
      if (closure_3) {
        tmp3 = navigation;
      }
      return tmp(tmp2, tmp3);
    },
    onBack: callback16,
    onClose: callback17
  };
  tmp176 = null;
  const tmp4Result = tmp4(tmp2[70]);
  if (null == context) {
    tmp176 = guildId;
  }
  tmp4Result(obj9);
  let obj10 = { projectId, refreshApplicationId: tmp179 };
  const modes2 = availability.modes;
  tmp179 = null;
  const tmp4Result8 = tmp4(tmp2[71]);
  if (modes2.includes("widget")) {
    tmp179 = null;
    if ("available" === availability.profileState) {
      tmp179 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result8(obj10);
  preview = tmp4Result1Result;
  const effect5 = obj2.useEffect(() => () => {
    obj = projectId(navigation[56]);
    return obj.hideActionSheet(guildId(navigation[72]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult52 = tmp(tmp2[73]);
  conjurePreviewOpenDestination = tmpResult52.useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items55 = [conjurePreviewOpenDestination];
  memo6 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => {
        obj = guildId(navigation[74]);
        return obj.openConjureDestination(conjurePreviewOpenDestination);
      };
    }
    return fn;
  }, items55);
  const items56 = [hasItem1, conjureDebugPaneEnabled, tmp110, guildId, callback13, callback12, memo6, callback10, callback14, callback8, callback21, tmp165, tmp4Result1Result, stateFromStores5, stateFromStores];
  const callback18 = obj2.useCallback(() => {
    let obj3;
    let tmp12;
    let tmp18;
    let tmp20;
    let tmp3;
    let tmp5;
    if (null != stateFromStores) {
      const obj2 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: tmp18(tmp20, obj3) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj3 = { project: tmp, canAnnotate, guildId, openChat: callback8, onRefresh: tmp3, pausePreview: tmp5, onOpenChannel: memo6, onHistory: callback12, onMakeCopy: callback10, onDebug: tmp12, preview };
      tmp3 = undefined;
      tmp18 = closure_18;
      tmp20 = ConjureProjectMoreSheetDefault;
      if (closure_62) {
        if (!stateFromStores5) {
          tmp3 = callback14;
        }
      }
      tmp5 = null;
      if (hasItem1) {
        tmp5 = { paused: stateFromStores5, onToggle: callback21 };
        obj = { paused: stateFromStores5, onToggle: callback21 };
      }
      tmp12 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp12 = callback13;
      }
      showActionSheet(obj2);
    }
  }, items56);
  let tmp186Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[58]).intl;
    if (!projectExists) {
      if (!tmp38) {
        let uk6jhJ;
        if (tmp65 !== projectId) {
          uk6jhJ = tmp4(tmp2[59]).G1WwgK;
        }
        tmp186Result = tmp186(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[59]).uk6jhJ;
  }
  if (tmp101) {
    tmp101 = !tmp99;
  }
  closure_73 = tmp101;
  const items57 = [tmp170, tmp101];
  let tmp188 = "guild" === install_scope;
  const callback19 = obj2.useCallback(() => {
    let flag;
    const tmp = closure_73;
    if (tmp) {
      closure_29("closed");
      flag = true;
    } else {
      flag = null != onExit;
      if (flag) {
        tmp2();
        flag = true;
      }
    }
    return flag;
  }, items57);
  if (tmp188) {
    const publish = tmp154.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp188 = true === adds;
  }
  if (tmp188) {
    const status = tmp154.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp188 = true !== safetyHold;
  }
  if (tmp188) {
    tmp188 = !tmp154.publish.awaitingApproval;
  }
  let obj11 = { onLayout: callback6, children: items58 };
  items58 = [frameSurface(closure_29, { onBackPress: callback19 }), ];
  let obj12 = { onBack: callback16, title: frameSurface(tmp4Result10, { project: tmp196, title: tmp186Result, onPress: callback18 }), actions: tmp193Result };
  tmp196 = null;
  const tmp4Result9 = tmp4(tmp2[45]);
  tmp4Result10 = tmp4(tmp2[75]);
  if (!tmp155) {
    tmp196 = stateFromStores;
  }
  tmp193Result = null;
  if (null != stateFromStores) {
    tmp193Result = null;
    if (!tmp155) {
      tmp193Result = null;
      if (null == tmp53) {
        if (!tmp188) {
          let obj13 = { project: stateFromStores, button: tmp154 };
          tmp193Result = tmp193(tmp4(tmp2[76]), obj13);
        } else {
          tmp193Result = null;
          if (true === preview_ready) {
            tmp193Result = null;
            if (!tmp97) {
              if (availability.modes.length > 0 || tmp91) {
                tmp193Result = null;
              }
            }
          }
        }
      }
    }
  }
  items58[1] = frameSurface(tmp4Result9, obj12);
  const tmp191Result = frameSurfaceOptions(first1, obj11);
  let tmp193Result9 = null;
  if (tmp4(tmp2[77])()) {
    tmp193Result9 = tmp193(tmp4(tmp2[78]), {});
  }
  const items59 = [stateFromStores6, isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores6;
      if (tmp2) {
        return unpackModuleId(projectId);
      }
    }
  }, items59);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_74 = tmp202;
  const items60 = [true === routeFocused && isFocused, projectId];
  const effect7 = obj2.useEffect(() => {
    if (closure_74) {
      obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        obj = guildId(navigation[27]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items60);
  const items61 = [guildId, projectId, tmp6, isFocused];
  const effect8 = obj2.useEffect(() => {
    const tmp = closure_3;
    if (!tmp) {
      const tmp2 = isFocused;
      if (tmp2) {
        obj = ConjureActionCreators;
        result = obj.setSelectedProjectForGuild(guildId, projectId);
        return () => {
          obj = guildId(navigation[27]);
          return obj.setSelectedProjectForGuild(closure_1_0, null);
        };
      }
    }
  }, items61);
  if (!projectExists) {
    if (tmp65 !== projectId) {
      if (!tmp155) {
        obj14 = { style: tmp12.contentBare, children: items62 };
        items62 = [tmp193Result9, tmp191Result, ];
        let obj15 = { style: items63, children: tmp193Result10 };
        items63 = [, ];
        ({ content: arr65[0], centered: arr65[1] } = tmp12);
        if (tmp38) {
          tmp193Result10 = tmp193(sharedValue1, {});
        } else {
          const obj16 = { style: tmp12.listError, children: items64 };
          const obj17 = { variant: "heading-lg/semibold", color: "text-default", children: intl2.string(tmp4(tmp2[59]).G1WwgK) };
          const Text = tmp(tmp2[79]).Text;
          intl2 = tmp(tmp2[58]).intl;
          items64 = [frameSurface(Text, obj17), , ];
          const obj18 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(tmp4(tmp2[59]).fINulo) };
          const Text2 = tmp(tmp2[79]).Text;
          intl3 = tmp(tmp2[58]).intl;
          items64[1] = frameSurface(Text2, obj18);
          const obj19 = {
            variant: "secondary",
            size: "sm",
            text: intl4.string(tmp4(tmp2[59])["WFJ/vb"]),
            onPress() {
                      let missingConjureProjectNow;
                      obj = ConjureActionCreators;
                      if (closure_3) {
                        missingConjureProjectNow = obj.fetchMissingConjureProjectNow(projectId);
                      } else {
                        missingConjureProjectNow = obj.listGuildProjects(guildId);
                      }
                      return missingConjureProjectNow;
                    }
          };
          const Button = tmp(tmp2[80]).Button;
          intl4 = tmp(tmp2[58]).intl;
          items64[2] = frameSurface(Button, obj19);
          tmp193Result10 = tmp191(tmp192, obj16);
        }
        items62[2] = frameSurface(first1, obj15);
      }
      return frameSurfaceOptions(first1, obj14);
    }
  }
  if (null != tmp53) {
    if (!tmp155) {
      if (projectExists) {
        obj20 = { style: tmp12.contentBare, children: items65 };
        items65 = [tmp193Result9, tmp191Result, ];
        const obj21 = { style: items66, children: frameSurfaceOptions(first1, obj22) };
        items66 = [, ];
        ({ content: arr68[0], centered: arr68[1] } = tmp12);
        obj22 = { style: tmp12.externalAppPanel, children: items67 };
        const obj23 = { variant: "heading-lg/semibold", color: "text-default", children: tmp53.title };
        items67 = [frameSurface(tmp(tmp2[79]).Text, obj23), ];
        const obj24 = { variant: "body-md/normal", color: "text-muted", children: tmp53.body };
        items67[1] = frameSurface(tmp(tmp2[79]).Text, obj24);
        items65[2] = frameSurface(first1, obj21);
      }
      obj14 = obj20;
    }
  }
  if (!tmp155) {
    let obj25;
    if (projectExists) {
      let tmp193Result14;
      obj25 = { style: tmp12.editor, children: items74 };
      const obj27 = { style: items68, pointerEvents: "none", children: tmp193Result9 };
      items68 = [tmp12.contentBare, sharedValue2.absoluteFill];
      const obj26 = { style: tmp12.editorStage, children: items69 };
      items69 = [frameSurface(first1, obj27), tmp191Result, ];
      const obj28 = { style: tmp12.previewClip, children: frameSurfaceOptions(View, obj29) };
      obj29 = { style: items70, children: items73 };
      items70 = [tmp12.editor, animatedStyle];
      View = tmp4(tmp2[15]).View;
      if (!tmp99) {
        const items71 = [tmp12.stage, ];
        const tmp209 = tmp99 && tmp12.dockedStage;
        items71[1] = tmp209;
        const obj30 = { style: items71, children: frameSurfaceOptions(InsetFrameCard, obj31) };
        let tmp193Result11 = null;
        obj31 = { bare: tmp99, children: items72 };
        InsetFrameCard = tmp(tmp2[18]).InsetFrameCard;
        if (tmp97) {
          const obj32 = { style: tmp12.centered, children: frameSurface(sharedValue1, {}) };
          tmp193Result11 = tmp193(tmp192, obj32);
        }
        items72 = [tmp193Result11, , ];
        let tmp193Result12 = null;
        if (tmp108) {
          tmp193Result12 = null;
          if (null != previewAppId) {
            const obj33 = { style: tmp108 && "frame" === activeMode ? tmp12.pane : tmp12.paneBackstage, pointerEvents: str8, accessibilityElementsHidden: !tmp110, importantForAccessibility: str9, children: frameSurface(PreviewFrame, obj34) };
            str8 = "none";
            if (tmp110) {
              str8 = "auto";
            }
            str9 = "no-hide-descendants";
            if (tmp110) {
              str9 = "auto";
            }
            obj34 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, onLoadEnd: tmp213, visible: tmp110, canLaunch: isFocused && stateFromStores6 || conjureAgentNeedsPreview, moved: "settled" === conjureMoveSettlingState };
            tmp213 = undefined;
            PreviewFrame = tmp(tmp2[81]).PreviewFrame;
            if ("loaded" !== tmp81) {
              if (tmp108 && "frame" === activeMode) {
                tmp213 = callback5;
              }
            }
            if (tmp110) {
              tmp110 = "full" !== first3;
            }
            if (tmp110) {
              tmp110 = isFocused;
            }
            if (tmp110) {
              tmp110 = stateFromStores6;
            }
            tmp193Result12 = tmp193(tmp192, obj33);
          }
        }
        items72[1] = tmp193Result12;
        let tmp193Result13 = null;
        if (tmp96) {
          tmp193Result13 = null;
          if (null != previewAppId) {
            tmp193Result13 = null;
            if (!(tmp108 && "frame" === activeMode)) {
              const obj35 = { style: tmp12.pane, children: frameSurface(tmp4(tmp2[81]), obj36) };
              obj36 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp69, botInstall: memo, waitingForPreviewBot: tmp106, moveSettling: conjureMoveSettlingState, paused: stateFromStores5, onResume: callback15 };
              tmp193Result13 = tmp193(tmp192, obj35);
            }
          }
        }
        items72[2] = tmp193Result13;
        tmp193Result14 = tmp193(tmp192, obj30);
      } else {
        tmp193Result14 = null;
      }
      items73 = [tmp193Result14, ];
      let tmp193Result15 = null;
      if (!tmp99) {
        tmp193Result15 = null;
        if (tmp96) {
          tmp193Result15 = null;
          if (memo1.length > 1) {
            const obj37 = { targets: memo1, activeTarget: memo2, projectName, onSelect: callback3, onSwipe: callback4 };
            const tmp4Result11 = tmp4(tmp2[82]);
            if (projectName == null) {
              projectName = "";
            }
            tmp193Result15 = tmp193(tmp4Result11, obj37);
          }
        }
      }
      items73[1] = tmp193Result15;
      items69[2] = frameSurface(first1, obj28);
      items74 = [frameSurfaceOptions(first1, obj26), , ];
      let tmp193Result16 = null;
      if (!tmp99) {
        tmp193Result16 = null;
        if (first > 0) {
          let _Math = Math;
          const obj38 = { projectId, bottomOffset: Math.max(0, first - tmp4(tmp2[17]).space.PX_12), chatOpen: tmp99 || tmp101, hidden: tmp99 || tmp101 || !isFocused || !stateFromStores6, onOpenChat: callback8 };
          const tmp4Result12 = tmp4(tmp2[83]);
          tmp193Result16 = tmp193(tmp4Result12, obj38, projectId);
        }
      }
      items74[1] = tmp193Result16;
      const obj39 = { projectId, guildId: projectGuildId, progress: sharedValue3, snap: first3, docked: tmp99, top: sum, keyboardHeight: tmp13, themeGradient: tmp193Result9, onSnapChange: tmp8Result9[1], onClose: callback9, onRestingHeightChange: tmp11, onTravelChange: tmp120, onSwipeSurface: tmp220, bar: frameSurface(tmp4Result14, obj40), children: frameSurface(first1, obj41) };
      tmp220 = undefined;
      const tmp4Result13 = tmp4(tmp2[46]);
      if (memo1.length > 1) {
        tmp220 = callback4;
      }
      obj40 = { projectId, guildId: projectGuildId, paused: tmp222, onOpenMenu: callback18, onOpenChat: callback7 };
      tmp222 = tmp102;
      tmp4Result14 = tmp4(tmp2[84]);
      if (!(tmp99 || tmp101)) {
        tmp222 = !isFocused;
      }
      if (!tmp222) {
        tmp222 = !stateFromStores6;
      }
      obj41 = { style: tmp12.chatPane, children: frameSurface(Provider, obj42) };
      obj42 = { value: tmp154.publishOptions, children: frameSurface(Provider2, obj43) };
      Provider = tmp(tmp2[85]).ConjurePublishActionContext.Provider;
      obj43 = { value: projectId, children: frameSurface(tmp4(tmp2[87]), obj44) };
      Provider2 = tmp(tmp2[86]).ConjureFileMentionProjectContext.Provider;
      obj44 = { projectId, transcriptTopInset: first1 + memo3, onRestoreVersion: callback11, hidden: !(tmp99 || tmp101), composerRef: ref, onComposerFocusChange: callback };
      items74[2] = frameSurface(tmp4Result13, obj39);
    }
    obj20 = obj25;
  }
  const obj45 = { style: tmp12.contentBare, children: items75 };
  items75 = [tmp193Result9, tmp191Result, ];
  const obj46 = { style: items76, children: frameSurface(first1, obj47) };
  items76 = [, ];
  ({ content: arr78[0], centered: arr78[1] } = tmp12);
  obj47 = { style: tmp12.listError, children: frameSurface(Text3, obj48) };
  obj48 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[59]).Y2sGrh) };
  Text3 = tmp(tmp2[79]).Text;
  intl5 = tmp(tmp2[58]).intl;
  items75[2] = frameSurface(first1, obj46);
  obj25 = obj45;
};
