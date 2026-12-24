// Module ID: 19488
// Function ID: 19489
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 2127, 8034, 7987, 5550, 8046, 7995, 5578, 21, 5396, 575, 19489, 1509, 19490, 1637, 19491, 1651, 1715, 504, 19492, 7982, 11018, 7833, 11044, 19493, 19494, 15544, 19496, 19497, 5581, 19498, 6114, 5551, 19499, 11321, 11080, 1662, 19500, 19502, 5934, 5940, 8064, 8019, 19503, 19509, 5832, 11016, 1114, 4497, 17680, 11272, 6113, 11266, 11277, 11265, 19510, 7998, 15111, 15118, 1510, 19511, 19513, 19518, 19534, 11024, 19535, 19536, 9297, 10814, 5923, 5937, 19559, 19579, 19581, 19583, 19592, 11069, 11174, 19600, 5542, 5541, 7054, 2]
// Exports: default

// Module 19488 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import RootNavigationRef from "RootNavigationRef" /* 5542 */;
import FramesConstants from "FramesConstants" /* 5578 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5832 */;
import spring_spring from "spring/spring" /* 5934 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 7054 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7982 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7998 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 8064 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11016 */;
import ConjureRemix from "ConjureRemix" /* 11018 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 11265 */;
import restartFrames from "restartFrames" /* 15118 */;
import InsetFrame from "InsetFrame" /* 19489 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19497 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19500 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19518 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7987 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 8046 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7995 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;
let _require, c6, c7, closure_3, closure_4, navigation, set;

let c10;
let closure_17;
let closure_18;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp2;
let unpackModuleId;
const springPresets = tmp2(5940);
function isShowingProject(arg0, isFocused) {
  let findLastResult;
  let index;
  let routes;
  const obj = RootNavigationRef;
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
  const obj = useNavigatorBackPressHandler;
  obj.useNavigatorBackPressHandler(onBackPress);
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
({ ActivityIndicator: metroRequire, StyleSheet: metroImportDefault, View: metroImportAll } = react_native);
({ closeConnection: c10, openConjureBuilder: unpackModuleId } = ConjureConnectionStore);
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_17, jsxs: closure_18 } = Fragment);
let closure_19 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { flex: 1, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, stage: InsetFrame.insetFrameStage, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_21 = { code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_22 = { code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})" };
let closure_23 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:chatShown?-Math.max(0,keyboardHeight.get()-safeAreaBottom):0}]};})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let PreviewFrame;
  let Provider;
  let Provider2;
  let Text3;
  let View2;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let bottom;
  let c20;
  let c31;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let isResolving;
  let items46;
  let items51;
  let items52;
  let items53;
  let items54;
  let items55;
  let items56;
  let items57;
  let items58;
  let items59;
  let items60;
  let items61;
  let items62;
  let items63;
  let items64;
  let items65;
  let obj11;
  let obj17;
  let obj19;
  let obj28;
  let obj30;
  let obj35;
  let obj36;
  let obj37;
  let obj38;
  let obj39;
  let obj42;
  let obj43;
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
  let tmp101;
  let tmp102;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp109;
  let tmp111;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp12;
  let tmp124;
  let tmp13;
  let tmp15;
  let tmp153;
  let tmp156;
  let tmp16;
  let tmp17;
  let tmp171Result;
  let tmp171Result9;
  let tmp174;
  let tmp18;
  let tmp191;
  let tmp196;
  let tmp4Result9;
  let tmp50;
  let tmp59;
  let tmp60;
  let tmp63;
  let tmp64;
  let tmp66;
  let tmp67;
  let top;
  let widgetApplicationId;
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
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
  c20 = undefined;
  closure_21 = undefined;
  let onAddBot;
  let c23;
  let ref;
  let c25;
  let closure_26;
  let closure_27;
  let closure_28;
  let canAnnotate;
  let c30;
  c31 = undefined;
  let sharedValue;
  let callback5;
  let memo3;
  let callback7;
  let closure_36;
  let callback8;
  let callback9;
  let conjureDebugPaneEnabled;
  let callback10;
  let customId;
  let closure_42;
  let callback11;
  let key;
  onExit = undefined;
  let callback12;
  let callback13;
  let stateFromStores5;
  let preview;
  let conjurePreviewOpenDestination;
  let memo5;
  let closure_52;
  let isFocused;
  let stateFromStores6;
  let closure_55;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  let obj = guildId(navigation[15]);
  navigation = obj.useNavigation();
  let obj2 = previewAppId;
  let tmp4 = projectId;
  const context = previewAppId.useContext(projectId(navigation[16]));
  _asyncToGenerator = tmp6;
  let tmp7 = projectId(navigation[17])();
  ({ top, bottom } = tmp7);
  const tmp8 = setView(bottom);
  const tmp9 = projectId(navigation[18])();
  [tmp12, tmp13] = stateFromStores(previewAppId.useState(0), 2);
  const tmp11 = stateFromStores(previewAppId.useState(0), 2);
  let items = [closure_21, , , ];
  const useKeyboardHandler = guildId(navigation[19]).useKeyboardHandler;
  items[1] = guildId(navigation[20]).scheduleOnRN;
  items[2] = tmp13;
  items[3] = bottom;
  let c0;
  let c1;
  let c2;
  [tmp15, tmp16, tmp17, tmp18] = items;
  let obj3 = { onEnd: ConjureChatSceneTsx1 };
  class ConjureChatSceneTsx1 {
    constructor(height) {
      _undefined(c1, Math.max(0, height.height - c2));
    }
  }
  const items1 = [tmp16, tmp17, tmp18];
  ConjureChatSceneTsx1.__closure = items1;
  ConjureChatSceneTsx1.__workletHash = 12344605944798;
  ConjureChatSceneTsx1.__initData = tmp15;
  const items2 = [bottom];
  useKeyboardHandler(obj3, items2);
  const items3 = [frameSurface];
  const items4 = [projectId];
  const tmpResult = tmp(tmp2[21]);
  stateFromStores = tmpResult.useStateFromStores(items3, () => {
    let project = ConjureProjectStore.getProject(projectId);
    if (project == null) {
      project = null;
    }
    return project;
  }, items4);
  const tmpResult26 = tmp(tmp2[22]);
  const trackConjureBuilderOpened = tmpResult26.useTrackConjureBuilderOpened(projectId, entryPoint);
  const items5 = [frameSurface];
  const items6 = [projectId];
  const tmpResult27 = tmp(tmp2[21]);
  const stateFromStoresObject = tmpResult27.useStateFromStoresObject(items5, () => {
    let guild_id;
    let name;
    let prop;
    let result;
    const project = ConjureProjectStore.getProject(projectId);
    const obj2 = { projectExists: null != project, projectUnavailable: result, projectName: name, projectGuildId: guild_id, previewAppId: prop };
    const obj3 = ConjureActionCreators;
    result = obj3.isConjureProjectUnavailable(projectId);
    const obj = ConjureProjectStore;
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
  }, items6);
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const projectUnavailable = stateFromStoresObject.projectUnavailable;
  const items7 = [frameSurface];
  const items8 = [projectId];
  const tmpResult28 = tmp(tmp2[21]);
  stateFromStores1 = tmpResult28.useStateFromStores(items7, () => {
    let result = null == ConjureProjectStore.getProject(projectId);
    const tmp = projectId;
    if (result) {
      const obj = ConjureRemix;
      result = obj.isConjureRemixCreating(tmp);
    }
    return result;
  }, items8);
  const items9 = [frameSurface];
  const items10 = [guildId, tmp6];
  const tmpResult29 = tmp(tmp2[21]);
  let tmp25 = tmpResult29.useStateFromStores(items9, () => {
    let ownedProjectsFetchState;
    if (closure_3) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items10) || stateFromStores1;
  if (!tmp25) {
    tmp25 = null != context && !projectExists && !projectUnavailable;
    const tmp26 = null != context && !projectExists && !projectUnavailable;
  }
  const items11 = [tmp20, setMode];
  const items12 = [projectId];
  const tmpResult30 = tmp(tmp2[21]);
  const stateFromStores2 = tmpResult30.useStateFromStores(items11, () => {
    let integrationStatus = ConjureProjectStore.getIntegrationStatus(projectId);
    const tmp = projectId;
    if (integrationStatus == null) {
      integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(tmp);
    }
    return integrationStatus;
  }, items12);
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
  const useApplication = tmp(tmp2[25]).useApplication;
  tmp(tmp2[25]);
  isLoading = useApplication(previewAppId).isLoading;
  const items13 = [setFrameSurface];
  const items14 = [projectId];
  const tmpResult32 = tmp(tmp2[21]);
  const stateFromStores3 = tmpResult32.useStateFromStores(items13, () => ConjurePublishStatusStore.getPublishStatus(projectId), items14);
  const items15 = [frameSurfaceOptions];
  const items16 = [projectId];
  const tmpResult33 = tmp(tmp2[21]);
  const stateFromStores4 = tmpResult33.useStateFromStores(items15, () => ConjureLastPublishStatusStore.getPublishStatus(projectId), items16);
  const tmpResult34 = tmp(tmp2[26]);
  const fallbackConjurePublishStatus = tmpResult34.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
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
  let tmp38;
  if (fallbackConjurePublishStatus != null) {
    views = fallbackConjurePublishStatus.views;
    if (views != null) {
      tmp38 = views.views;
    }
  }
  views = tmp38;
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  let tmp40 = tmp4(tmp2[27])(projectId);
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp38 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[28]).useConjurePreviewMode;
  tmp(tmp2[28]);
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
  const conjurePreviewMode = useConjurePreviewMode(obj4);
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
  const tmpResult36 = tmp(tmp2[29]);
  const conjurePreviewModeRequests = tmpResult36.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult37 = tmp(tmp2[30]);
  const conjureTraceRequests = tmpResult37.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp50, c20] = stateFromStores(obj2.useState(null), 2);
  stateFromStores(obj2.useState(null), 2);
  const tmp10Result8 = stateFromStores(obj2.useState(null), 2);
  closure_21 = tmp10Result8[1];
  const items17 = [projectId, tmp6, stateFromStores1];
  let first = tmp10Result8[0];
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
      const obj = ConjureActionCreators;
      const project = obj.getProject(projectId);
      project.then(() => closure_1_20(projectId), () => closure_1_21(projectId));
    }
  }, items17);
  const tmp54 = null != previewAppId && null != tmp4(tmp2[32])(previewAppId);
  let tmp55 = true === preview_ready;
  const tmp56 = _asyncToGenerator;
  const items18 = [projectId, guildId];
  onAddBot = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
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
            const obj4 = tmp3(navigation[33]);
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
            const obj = { text: obj2.conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0), variant: "critical" };
            const open = projectId(navigation[34]).open;
            const tmp7 = projectId(navigation[34]);
            obj2 = tmp3(navigation[33]);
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
  }), items18);
  [tmp59, tmp60] = stateFromStores(obj2.useState(false), 2);
  c23 = tmp60;
  stateFromStores(obj2.useState(false), 2);
  ref = obj2.useRef(null);
  [tmp63, tmp64] = stateFromStores(obj2.useState(false), 2);
  stateFromStores(obj2.useState(false), 2);
  [tmp66, tmp67] = stateFromStores(obj2.useState("loaded"), 2);
  c25 = tmp67;
  let tmp68 = "waiting" === tmp66;
  closure_26 = tmp68;
  stateFromStores(obj2.useState("loaded"), 2);
  const tmp10Result12 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp10Result12[0] !== projectId) {
    tmp10Result12[1](projectId);
    tmp60(false);
    tmp64(false);
    tmp67("loaded");
  } else {
    const tmp70 = null == stateFromStores2 || tmp55 || tmp68;
    if (!tmp70) {
      tmp67("waiting");
    }
  }
  let tmp76 = 0 === availability.modes.length;
  if (tmp76) {
    let tmp77 = "automod" === surface;
    if (!tmp77) {
      let tmp78 = null == surface;
      if (tmp78) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[35]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp78 = true === hasItem;
      }
      tmp77 = tmp78;
    }
    tmp76 = tmp77;
  }
  const tmp81 = tmp55 && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp76);
  let tmp82 = null == stateFromStores2 && first !== projectId;
  if (!tmp82) {
    tmp82 = tmp55 && null != previewAppId && isResolving;
  }
  let tmp84 = tmp68;
  if (!tmp84) {
    tmp84 = !tmp81 && !tmp82;
    const tmp85 = !tmp81 && !tmp82;
  }
  closure_27 = tmp86;
  const tmpResult38 = tmp(tmp2[36]);
  const conjureAgentNeedsPreview = tmpResult38.useConjureAgentNeedsPreview(projectId);
  const tmpResult39 = tmp(tmp2[37]);
  const conjureMoveSettlingState = tmpResult39.useConjureMoveSettlingState(projectId);
  const tmp89 = tmp4(tmp2[33])(stateFromStores, stateFromStores2, activeMode);
  closure_28 = tmp89;
  let hasItem1 = tmp81 && tmp54;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp89;
  }
  let tmp92 = tmp91 && !tmp68;
  canAnnotate = tmp92;
  if (hasItem1) {
    hasItem1 = tmp63 || tmp91 || conjureAgentNeedsPreview;
  }
  const tmp94 = hasItem1 && !tmp63;
  if (tmp94) {
    tmp64(true);
  }
  let obj5 = { installScope: install_scope, previewReady: tmp55, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[38]).previewBotInstallBlocksMode;
  tmp(tmp2[38]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  let result = previewBotInstallBlocksMode(activeMode, obj5);
  c30 = result;
  const items19 = [tmp89, result, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c30) {
      tmp = { onAddBot, loading: isLoading || closure_28 };
      const obj = { onAddBot, loading: isLoading || closure_28 };
    }
    return tmp;
  }, items19);
  [tmp101, tmp102] = stateFromStores(obj2.useState(0), 2);
  stateFromStores(obj2.useState(0), 2);
  const items20 = [onAddBot, tmp86, , , ];
  let tmp104 = tmp81;
  const useAnimatedStyle = tmp(tmp2[39]).useAnimatedStyle;
  tmp(tmp2[39]);
  if (tmp81) {
    tmp104 = "bot" === activeMode;
  }
  items20[2] = tmp104;
  items20[3] = tmp101;
  items20[4] = tmp9;
  [tmp105, tmp106, tmp107, tmp108, tmp109] = items20;
  class ConjureChatSceneTsx2 {
    constructor() {
      const tmp = guildId;
      if (!tmp) {
        let bound;
        const tmp2 = projectId;
        if (!tmp2) {
          const _Math = Math;
          bound = Math.max(closure_1_3.get(), navigation);
        }
        return { paddingBottom: bound };
      }
      bound = navigation;
    }
  }
  const items21 = [tmp106, tmp107, tmp108, tmp109];
  ConjureChatSceneTsx2.__closure = items21;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp105;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items22 = [c23, tmp86, tmp9, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp111, tmp112, tmp113, tmp114] = items22;
  const tmpResult42 = tmp(tmp2[39]);
  class ConjureChatSceneTsx3 {
    constructor() {
      let items;
      let num = 0;
      if (c0) {
        const _Math = Math;
        num = -Math.max(0, _undefined.get() - c2);
      }
      const obj = { transform: items };
      items = [{ translateY: num }];
      return obj;
    }
  }
  const items23 = [tmp112, tmp113, tmp114];
  ConjureChatSceneTsx3.__closure = items23;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp111;
  const items24 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp38];
  const animatedStyle1 = tmpResult42.useAnimatedStyle(ConjureChatSceneTsx3);
  const memo1 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views);
  }, items24);
  const items25 = [activeMode, frameSurface, appChannel, view];
  const memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items25);
  const items26 = [setAppChannel, setFrameSurface, setMode, setView];
  const items27 = [tmp68];
  const callback1 = obj2.useCallback((mode) => {
    const obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items26);
  const callback2 = obj2.useCallback((arg0) => {
    _undefined2(arg0);
    const tmp2 = closure_26;
    if (tmp2) {
      _undefined(false);
    }
  }, items27);
  const first1 = availability.modes[0];
  if (tmp68) {
    tmp68 = tmp81;
  }
  if (tmp68) {
    if (null != first1) {
      if (activeMode !== first1) {
        setMode(first1);
      }
    }
    const tmp120 = "frame" === first1 && tmp54;
    if (!tmp120) {
      callback2("loaded");
    }
  }
  [tmp124, c31] = stateFromStores(obj2.useState(top + tmp(tmp2[41]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  stateFromStores(obj2.useState(top + tmp(tmp2[41]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined3(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp84) {
    sum = top + c20;
  }
  let num = 0;
  const useSharedValue = tmp(tmp2[39]).useSharedValue;
  tmp(tmp2[39]);
  if (tmp84 || tmp59) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  const items28 = [tmp86, sharedValue];
  const effect1 = obj2.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (closure_27) {
      num = 1;
    }
    const result = set(withSpring(num, springPresets.springStandard));
  }, items28);
  const callback4 = obj2.useCallback(() => {
    _undefined(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  callback5 = obj2.useCallback(() => _undefined(true), []);
  const items29 = [previewAppId];
  const callback6 = obj2.useCallback(() => _undefined(false), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      let obj = ConjurePreviewActionCreators;
      const result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        const obj = guildId(navigation[44]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items29);
  const items30 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[45])(previewAppId)) : undefined, items30);
  const tmp135 = tmp4(tmp2[46])(projectId, guildId);
  const tmp136 = tmp4(tmp2[47])(projectId);
  const items31 = [guildId, navigation, tmp6];
  memo3 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        const obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[31]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        const obj = guildId(navigation[31]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items31);
  const items32 = [guildId, memo3, stateFromStores];
  callback7 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: authStore4(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo3 };
      showActionSheet(obj);
    }
  }, items32);
  closure_36 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp56(function*(arg0, value) {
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
              const obj6 = { text: intl2.string(projectId(navigation[51]).qqlUiW), icon: closure_0(navigation[52]).UndoIcon };
              const open = projectId(navigation[34]).open;
              const tmp40 = projectId(navigation[34]);
              intl2 = closure_0(navigation[50]).intl;
              open("CONJURE_VERSION_RESTORING", obj6);
              c5 = 2;
              c6 = 4;
              c7 = 1;
              const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
              obj7 = closure_0(navigation[53]);
              return obj8;
            }
          } else if (2 === c6) {
            c5 = 0;
            ref.current = false;
            throw closure_4;
          } else if (3 === c6) {
            const presentError = closure_0(navigation[54]).presentError;
            const tmp23 = closure_0(navigation[54]);
            const intl = closure_0(navigation[50]).intl;
            presentError(intl.string(projectId(navigation[51])["PSdo+w"]));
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
                const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[52]).UndoIcon };
                const open2 = projectId(navigation[34]).open;
                const tmp73 = projectId(navigation[34]);
                const intl3 = closure_0(navigation[50]).intl;
                formatToPlainString = intl3.formatToPlainString;
                obj13 = { title: obj15.versionTitle(closure_0.subject).short };
                Z4n6LX = projectId(navigation[51]).Z4n6LX;
                obj15 = closure_0(navigation[55]);
                open2("CONJURE_VERSION_RESTORED", obj11);
                if (null != c1) {
                  c6 = 5;
                  c7 = 1;
                  const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
                  obj2 = closure_0(navigation[56]);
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
              const obj = { value, done: true };
              return obj;
            } else {
              closure_2 = value;
              if (null != closure_2) {
                const obj12 = closure_0(navigation[54]);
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
  const items33 = [projectId];
  callback8 = useCallback(function() {
    return closure_0(...arguments);
  }, items33);
  const items34 = [callback8, projectId];
  callback9 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: authStore4(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback8 };
    showActionSheet(obj);
  }, items34);
  const tmpResult44 = tmp(tmp2[58]);
  conjureDebugPaneEnabled = tmpResult44.useConjureDebugPaneEnabled();
  const items35 = [navigation, projectId];
  callback10 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items35);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items36 = [frameSurface, customId];
  const memo4 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items36);
  const tmp145 = appChannel(tmp4(tmp2[60])(previewAppId, memo4));
  closure_42 = tmp145;
  const items37 = [previewAppId];
  callback11 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items37);
  const tmpResult45 = tmp(tmp2[62]);
  key = tmpResult45.useRoute().key;
  let tmp147;
  const tmpResult46 = tmp(tmp2[62]);
  if (tmpResult46.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp147 = onExit;
  }
  onExit = tmp147;
  const items38 = [tmp147, navigation];
  callback12 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items38);
  const items39 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    authStore(projectId);
    callback12();
  }, items39);
  const items40 = [tmp20];
  const items41 = [projectId];
  const tmpResult47 = tmp(tmp2[21]);
  stateFromStores5 = tmpResult47.useStateFromStores(items40, () => ConjureProjectStore.isProjectDeleting(projectId), items41);
  const items42 = [stateFromStores5, callback13, projectId, tmp6, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores5;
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
      callback13();
    }
  }, items42);
  let obj6 = {
    projectId,
    home: tmp153,
    isShowing() {
      let tmp3 = null;
      const tmp = isShowingProject;
      const tmp2 = projectId;
      if (closure_3) {
        tmp3 = navigation;
      }
      return tmp(tmp2, tmp3);
    },
    onBack: callback12,
    onClose: callback13
  };
  tmp153 = null;
  const tmp4Result = tmp4(tmp2[63]);
  if (null == context) {
    tmp153 = guildId;
  }
  tmp4Result(obj6);
  let obj7 = { projectId, refreshApplicationId: tmp156 };
  const modes2 = availability.modes;
  tmp156 = null;
  const tmp4Result7 = tmp4(tmp2[64]);
  if (modes2.includes("widget")) {
    tmp156 = null;
    if ("available" === availability.profileState) {
      tmp156 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result7(obj7);
  preview = tmp4Result1Result;
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[48]);
    return obj.hideActionSheet(guildId(navigation[65]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult48 = tmp(tmp2[66]);
  conjurePreviewOpenDestination = tmpResult48.useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items43 = [conjurePreviewOpenDestination];
  memo5 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => {
        const obj = guildId(navigation[67]);
        return obj.openConjureDestination(conjurePreviewOpenDestination);
      };
    }
    return fn;
  }, items43);
  const items44 = [conjureDebugPaneEnabled, tmp92, guildId, callback10, callback9, memo5, callback7, callback11, callback5, tmp145, tmp4Result1Result, stateFromStores];
  const callback14 = obj2.useCallback(() => {
    let obj2;
    let tmp13;
    let tmp15;
    let tmp2;
    let tmp7;
    if (null != stateFromStores) {
      const obj = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: tmp13(tmp15, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, canAnnotate, guildId, openChat: callback5, onRefresh: tmp2, onOpenChannel: memo5, onHistory: callback9, onMakeCopy: callback7, onDebug: tmp7, preview };
      tmp2 = undefined;
      tmp13 = authStore4;
      tmp15 = ConjureProjectMoreSheetDefault;
      if (closure_42) {
        tmp2 = callback11;
      }
      tmp7 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp7 = callback10;
      }
      showActionSheet(obj);
    }
  }, items44);
  let tmp163Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[50]).intl;
    if (!projectExists) {
      if (!tmp25) {
        let uk6jhJ;
        if (tmp50 !== projectId) {
          uk6jhJ = tmp4(tmp2[51]).G1WwgK;
        }
        tmp163Result = tmp163(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[51]).uk6jhJ;
  }
  closure_52 = tmp164;
  const items45 = [tmp147, tmp59 && !tmp84];
  let tmp166 = "guild" === install_scope;
  const callback15 = obj2.useCallback(() => {
    let flag;
    const tmp = closure_52;
    if (tmp) {
      _undefined(false);
      flag = true;
    } else {
      flag = null != onExit;
      if (flag) {
        tmp2();
        flag = true;
      }
    }
    return flag;
  }, items45);
  if (tmp166) {
    const publish = tmp135.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp166 = true === adds;
  }
  if (tmp166) {
    const status = tmp135.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp166 = true !== safetyHold;
  }
  if (tmp166) {
    tmp166 = !tmp135.publish.awaitingApproval;
  }
  let obj8 = { onLayout: callback3, children: items46 };
  items46 = [setAppChannel(c25, { onBackPress: callback15 }), ];
  let obj9 = { onBack: callback12, title: setAppChannel(tmp4Result9, { project: tmp174, title: tmp163Result, onPress: callback14 }), actions: tmp171Result };
  tmp174 = null;
  const tmp4Result8 = tmp4(tmp2[41]);
  tmp4Result9 = tmp4(tmp2[68]);
  if (!tmp136) {
    tmp174 = stateFromStores;
  }
  tmp171Result = null;
  if (null != stateFromStores) {
    tmp171Result = null;
    if (!tmp136) {
      tmp171Result = null;
      if (null == tmp40) {
        if (!tmp166) {
          let obj10 = { project: stateFromStores, button: tmp135 };
          tmp171Result = tmp171(tmp4(tmp2[69]), obj10);
        } else {
          tmp171Result = null;
          if (tmp55) {
            tmp171Result = null;
            if (!tmp82) {
              if (availability.modes.length > 0 || tmp76) {
                tmp171Result = null;
              }
            }
          }
        }
      }
    }
  }
  items46[1] = setAppChannel(tmp4Result8, obj9);
  const tmp169Result = view(previewAppChannels, obj8);
  let tmp171Result8 = null;
  if (tmp4(tmp2[70])()) {
    tmp171Result8 = tmp171(tmp4(tmp2[71]), { absolute: true, mix: true });
  }
  const tmpResult49 = tmp(tmp2[62]);
  isFocused = tmpResult49.useIsFocused();
  const items47 = [views];
  const tmpResult50 = tmp(tmp2[21]);
  stateFromStores6 = tmpResult50.useStateFromStores(items47, () => "active" === views.getState(), []);
  const items48 = [stateFromStores6, isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores6;
      if (tmp2) {
        return unpackModuleId(projectId);
      }
    }
  }, items48);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_55 = tmp182;
  const items49 = [true === routeFocused && isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    if (closure_55) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[23]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items49);
  const items50 = [guildId, projectId, tmp6];
  const effect7 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[23]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items50);
  if (!projectExists) {
    if (tmp50 !== projectId) {
      if (!tmp136) {
        obj11 = { style: tmp8.contentBare, children: items51 };
        items51 = [tmp171Result8, tmp169Result, ];
        let obj12 = { style: items52, children: tmp171Result9 };
        items52 = [, ];
        ({ content: arr54[0], centered: arr54[1] } = tmp8);
        if (tmp25) {
          tmp171Result9 = tmp171(stateFromStores1, {});
        } else {
          let obj13 = { style: tmp8.listError, children: items53 };
          let obj14 = { variant: "heading-lg/semibold", color: "text-default", children: intl2.string(tmp4(tmp2[51]).G1WwgK) };
          const Text = tmp(tmp2[72]).Text;
          intl2 = tmp(tmp2[50]).intl;
          items53 = [setAppChannel(Text, obj14), , ];
          let obj15 = { variant: "body-md/normal", color: "text-muted", children: intl3.string(tmp4(tmp2[51]).fINulo) };
          const Text2 = tmp(tmp2[72]).Text;
          intl3 = tmp(tmp2[50]).intl;
          items53[1] = setAppChannel(Text2, obj15);
          const obj16 = {
            variant: "secondary",
            size: "sm",
            text: intl4.string(tmp4(tmp2[51])["WFJ/vb"]),
            onPress() {
                      let missingConjureProjectNow;
                      const obj = ConjureActionCreators;
                      if (closure_3) {
                        missingConjureProjectNow = obj.fetchMissingConjureProjectNow(projectId);
                      } else {
                        missingConjureProjectNow = obj.listGuildProjects(guildId);
                      }
                      return missingConjureProjectNow;
                    }
          };
          const Button = tmp(tmp2[73]).Button;
          intl4 = tmp(tmp2[50]).intl;
          items53[2] = setAppChannel(Button, obj16);
          tmp171Result9 = tmp169(tmp170, obj13);
        }
        items51[2] = setAppChannel(previewAppChannels, obj12);
      }
      return view(previewAppChannels, obj11);
    }
  }
  if (null != tmp40) {
    if (!tmp136) {
      if (projectExists) {
        obj17 = { style: tmp8.contentBare, children: items54 };
        items54 = [tmp171Result8, tmp169Result, ];
        const obj18 = { style: items55, children: view(previewAppChannels, obj19) };
        items55 = [, ];
        ({ content: arr57[0], centered: arr57[1] } = tmp8);
        obj19 = { style: tmp8.externalAppPanel, children: items56 };
        const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: tmp40.title };
        items56 = [setAppChannel(tmp(tmp2[72]).Text, obj20), ];
        const obj21 = { variant: "body-md/normal", color: "text-muted", children: tmp40.body };
        items56[1] = setAppChannel(tmp(tmp2[72]).Text, obj21);
        items54[2] = setAppChannel(previewAppChannels, obj18);
      }
      obj11 = obj17;
    }
  }
  if (!tmp136) {
    let obj22;
    if (projectExists) {
      let tmp169Result2;
      obj22 = { style: tmp8.contentBare, children: items57 };
      items57 = [tmp171Result8, , ];
      const obj23 = { style: items58, children: items59 };
      items58 = [tmp8.editor, animatedStyle];
      items59 = [tmp169Result, , ];
      const View = tmp4(tmp2[39]).View;
      if (!tmp84) {
        let tmp171Result10 = null;
        const obj24 = { style: tmp8.stage, children: items61 };
        const obj25 = { bare: tmp84, children: items60 };
        const InsetFrameCard = tmp(tmp2[14]).InsetFrameCard;
        if (tmp82) {
          const obj26 = { style: tmp8.centered, children: setAppChannel(stateFromStores1, {}) };
          tmp171Result10 = tmp171(tmp170, obj26);
        }
        items60 = [tmp171Result10, , ];
        let tmp171Result11 = null;
        if (hasItem1) {
          tmp171Result11 = null;
          if (null != previewAppId) {
            const obj27 = { style: hasItem1 && "frame" === activeMode ? tmp8.pane : tmp8.paneBackstage, pointerEvents: str8, accessibilityElementsHidden: !tmp92, importantForAccessibility: str9, children: setAppChannel(PreviewFrame, obj28) };
            str8 = "none";
            if (tmp92) {
              str8 = "auto";
            }
            str9 = "no-hide-descendants";
            if (tmp92) {
              str9 = "auto";
            }
            obj28 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, onLoadEnd: tmp191, visible: tmp92, moved: "settled" === conjureMoveSettlingState };
            tmp191 = undefined;
            PreviewFrame = tmp(tmp2[74]).PreviewFrame;
            if ("loaded" !== tmp66) {
              if (hasItem1 && "frame" === activeMode) {
                tmp191 = callback2;
              }
            }
            if (tmp92) {
              tmp92 = !tmp59;
            }
            tmp171Result11 = tmp171(tmp170, obj27);
          }
        }
        items60[1] = tmp171Result11;
        let tmp171Result12 = null;
        if (tmp81) {
          tmp171Result12 = null;
          if (null != previewAppId) {
            tmp171Result12 = null;
            if (!(hasItem1 && "frame" === activeMode)) {
              const obj29 = { style: tmp8.pane, children: setAppChannel(tmp4(tmp2[74]), obj30) };
              obj30 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp54, botInstall: memo, waitingForPreviewBot: tmp89, moveSettling: conjureMoveSettlingState };
              tmp171Result12 = tmp171(tmp170, obj29);
            }
          }
        }
        items60[2] = tmp171Result12;
        items61 = [view(InsetFrameCard, obj25), , ];
        let tmp171Result13 = null;
        if (tmp84) {
          const obj31 = { style: items62, children: tmp171Result8 };
          items62 = [tmp8.contentBare, isLoading.absoluteFill];
          tmp171Result13 = tmp171(tmp170, obj31);
        }
        items61[1] = tmp171Result13;
        const obj32 = { projectId, hidden: tmp196, onOpenChat: callback5 };
        tmp196 = tmp86;
        const tmp4Result10 = tmp4(tmp2[75]);
        if (!(tmp84 || tmp59)) {
          tmp196 = !isFocused;
        }
        if (!tmp196) {
          tmp196 = !stateFromStores6;
        }
        items61[2] = setAppChannel(tmp4Result10, obj32, projectId);
        tmp169Result2 = tmp169(tmp170, obj24);
      } else {
        tmp169Result2 = null;
      }
      items59[1] = tmp169Result2;
      let tmp171Result14 = null;
      if (!tmp84) {
        tmp171Result14 = null;
        if (tmp81) {
          tmp171Result14 = null;
          if (memo1.length > 1) {
            const obj33 = { targets: memo1, activeTarget: memo2, projectName, onSelect: callback1 };
            const tmp4Result11 = tmp4(tmp2[76]);
            if (projectName == null) {
              projectName = "";
            }
            tmp171Result14 = tmp171(tmp4Result11, obj33);
          }
        }
      }
      items59[2] = tmp171Result14;
      items57[1] = view(View, obj23);
      const obj34 = { projectId, guildId: projectGuildId, progress: sharedValue, open: tmp59, docked: tmp84, top: sum, onOpen: callback5, onClose: callback6, onRestingHeightChange: tmp102, bar: setAppChannel(tmp4(tmp2[78]), obj35), children: setAppChannel(View2, obj36) };
      const tmp4Result12 = tmp4(tmp2[77]);
      if (projectGuildId == null) {
        projectGuildId = guildId;
      }
      obj35 = { projectId, onOpenMenu: callback14, onOpenChat: callback4 };
      obj36 = { style: items63, children: setAppChannel(Provider, obj37) };
      items63 = [tmp8.chatPane, animatedStyle1];
      View2 = tmp4(tmp2[39]).View;
      obj37 = { value: tmp135.publishOptions, children: setAppChannel(Provider2, obj38) };
      Provider = tmp(tmp2[79]).ConjurePublishActionContext.Provider;
      obj38 = { value: projectId, children: setAppChannel(tmp4(tmp2[81]), obj39) };
      Provider2 = tmp(tmp2[80]).ConjureFileMentionProjectContext.Provider;
      obj39 = { projectId, transcriptTopInset: tmp12, onRestoreVersion: callback8, hidden: !(tmp84 || tmp59), composerRef: ref };
      items57[2] = setAppChannel(tmp4Result12, obj34);
    }
    obj17 = obj22;
  }
  const obj40 = { style: tmp8.contentBare, children: items64 };
  items64 = [tmp171Result8, tmp169Result, ];
  const obj41 = { style: items65, children: setAppChannel(previewAppChannels, obj42) };
  items65 = [, ];
  ({ content: arr67[0], centered: arr67[1] } = tmp8);
  obj42 = { style: tmp8.listError, children: setAppChannel(Text3, obj43) };
  obj43 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[51]).Y2sGrh) };
  Text3 = tmp(tmp2[72]).Text;
  intl5 = tmp(tmp2[50]).intl;
  items64[2] = setAppChannel(previewAppChannels, obj41);
  obj22 = obj40;
};
