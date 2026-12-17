// Module ID: 19082
// Function ID: 19083
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 1389, 2124, 7863, 7819, 5423, 7827, 5435, 21, 5244, 575, 1506, 19083, 1634, 19084, 1648, 1712, 504, 19085, 7814, 10825, 7668, 19086, 19087, 15200, 19089, 19090, 5438, 19091, 5953, 1113, 4381, 5424, 19092, 10862, 10867, 1659, 19093, 12955, 19095, 1500, 9286, 7892, 7848, 19096, 19102, 13911, 19132, 5671, 19133, 10823, 19217, 13920, 19225, 17256, 19187, 5952, 19184, 19192, 19183, 19229, 19230, 7830, 14721, 14728, 1507, 19231, 19232, 12544, 19235, 19236, 19245, 19246, 19247, 10821, 10140, 19248, 7913, 10621, 5762, 5776, 19249, 19250, 10869, 19158, 19273, 5416, 5415, 6891, 2]
// Exports: default

// Module 19082 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import RootNavigationRef from "RootNavigationRef" /* 5416 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5423 */;
import FramesConstants from "FramesConstants" /* 5435 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 6891 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7814 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7830 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7892 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10823 */;
import ConjureRemix from "ConjureRemix" /* 10825 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13920 */;
import restartFrames from "restartFrames" /* 14728 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19090 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19093 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 19133 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 19183 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19217 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 19225 */;
import ConjureChatMoreSheet from "ConjureChatMoreSheet" /* 19236 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7863 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7819 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureChatMoreSheetDefault = ConjureChatMoreSheet;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c6, c7, closure_3, closure_4, navigation;

let closure_12;
let closure_19;
let closure_20;
let closure_21;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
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
function ExitOnBackPress(onExit) {
  onExit = onExit.onExit;
  const obj = useNavigatorBackPressHandler;
  obj.useNavigatorBackPressHandler(() => {
    onExit();
    return true;
  });
  return null;
}
let _asyncToGenerator = _asyncToGenerator_mod;
({ ActivityIndicator: metroRequire, Keyboard: metroImportDefault, View: metroImportAll } = react_native);
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ closeConnection: unpackModuleId, openConjureBuilder: closure_12 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
const canRemixProject = ConjureProjectStore2.canRemixProject;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = Fragment);
let closure_22 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, segments: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER }, panes: { flex: 1, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneHidden: { display: "none" }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom });
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_24 = { code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_25 = { code: "(function ConjureChatSceneTsx2(){let[previewShowing,botFaceShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:previewShowing&&!botFaceShowing?Math.max(keyboardHeight.get(),safeAreaBottom):0};})" };
let closure_26 = { code: "(function ConjureChatSceneTsx3(){let[previewShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:previewShowing?0:-Math.max(0,keyboardHeight.get()-safeAreaBottom)}]};})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let Provider;
  let Provider2;
  let Text3;
  let _undefined;
  let c20;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let hint;
  let indicator;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let isResolving;
  let items59;
  let items60;
  let items61;
  let items62;
  let items63;
  let items64;
  let items65;
  let items66;
  let items67;
  let items69;
  let items70;
  let obj11;
  let obj26;
  let obj31;
  let obj34;
  let obj36;
  let obj38;
  let obj39;
  let obj40;
  let obj43;
  let obj44;
  let onExit;
  let pendingChanges;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let publish;
  let publishOptions;
  let result1;
  let str8;
  let str9;
  let text;
  let tmp11;
  let tmp12;
  let tmp14;
  let tmp141;
  let tmp144;
  let tmp15;
  let tmp151Result;
  let tmp151Result6;
  let tmp151Result7;
  let tmp156Result7;
  let tmp156Result9;
  let tmp158;
  let tmp16;
  let tmp17;
  let tmp46;
  let tmp4Result9;
  let tmp53;
  let tmp54;
  let tmp56;
  let tmp57;
  let tmp60;
  let tmp61;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp94;
  let tmp95;
  let tmp96;
  let tmp97;
  let widgetApplicationId;
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
  let stateFromStores;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let stateFromStores3;
  let stateFromStores4;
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
  let onAddBot;
  let c22;
  let closure_23;
  closure_24 = undefined;
  closure_25 = undefined;
  let canAnnotate;
  let c27;
  let memo1;
  let memo2;
  let c30;
  let closure_31;
  let num2;
  let activeIndex;
  let setActiveIndex;
  let closure_35;
  let canShare;
  let stateFromStores6;
  let stateFromStores7;
  projectGuildId = undefined;
  let callback2;
  let memo5;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  let closure_46;
  let callback7;
  let callback8;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback9;
  let customId;
  let closure_53;
  let callback10;
  let key;
  onExit = undefined;
  let callback11;
  let callback12;
  let stateFromStores8;
  let preview;
  let conjureRemoveTarget;
  let isFocused;
  let stateFromStores9;
  let closure_64;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  let obj = guildId(navigation[14]);
  navigation = obj.useNavigation();
  let obj2 = previewAppId;
  let tmp4 = projectId;
  const context = previewAppId.useContext(projectId(navigation[15]));
  let tmp6 = null != context;
  _asyncToGenerator = tmp6;
  const bottom = projectId(navigation[16])().bottom;
  let tmp7 = c22(bottom);
  const tmp8 = projectId(navigation[17])();
  let tmp10 = stateFromStores(previewAppId.useState(0), 2);
  [tmp11, tmp12] = tmp10;
  let items = [closure_24, , , ];
  const useKeyboardHandler = guildId(navigation[18]).useKeyboardHandler;
  items[1] = guildId(navigation[19]).scheduleOnRN;
  items[2] = tmp12;
  items[3] = bottom;
  let c0;
  let c1;
  let c2;
  [tmp14, tmp15, tmp16, tmp17] = items;
  let obj3 = { onEnd: ConjureChatSceneTsx1 };
  class ConjureChatSceneTsx1 {
    constructor(height) {
      _undefined(c1, Math.max(0, height.height - c2));
    }
  }
  let items1 = [tmp15, tmp16, tmp17];
  ConjureChatSceneTsx1.__closure = items1;
  ConjureChatSceneTsx1.__workletHash = 12344605944798;
  ConjureChatSceneTsx1.__initData = tmp14;
  let items2 = [bottom];
  useKeyboardHandler(obj3, items2);
  const items3 = [setFrameSurface];
  const items4 = [projectId];
  const tmpResult = tmp(tmp2[20]);
  stateFromStores = tmpResult.useStateFromStores(items3, () => {
    let project = ConjureProjectStore.getProject(projectId);
    if (project == null) {
      project = null;
    }
    return project;
  }, items4);
  const tmpResult31 = tmp(tmp2[21]);
  const trackConjureBuilderOpened = tmpResult31.useTrackConjureBuilderOpened(projectId, entryPoint);
  const items5 = [setFrameSurface];
  const items6 = [projectId];
  const tmpResult32 = tmp(tmp2[20]);
  const stateFromStoresObject = tmpResult32.useStateFromStoresObject(items5, () => {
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
  const items7 = [setFrameSurface];
  const items8 = [projectId];
  const tmpResult33 = tmp(tmp2[20]);
  stateFromStores1 = tmpResult33.useStateFromStores(items7, () => {
    let result = null == ConjureProjectStore.getProject(projectId);
    const tmp = projectId;
    if (result) {
      const obj = ConjureRemix;
      result = obj.isConjureRemixCreating(tmp);
    }
    return result;
  }, items8);
  const items9 = [setFrameSurface];
  const items10 = [guildId, tmp6];
  const tmpResult34 = tmp(tmp2[20]);
  let tmp24 = tmpResult34.useStateFromStores(items9, () => {
    let ownedProjectsFetchState;
    if (closure_3) {
      ownedProjectsFetchState = obj.getOwnedProjectsFetchState();
    } else {
      ownedProjectsFetchState = obj.getGuildProjectsFetchState(guildId);
    }
    return "unattempted" === ownedProjectsFetchState || "loading" === ownedProjectsFetchState;
  }, items10) || stateFromStores1;
  if (!tmp24) {
    tmp24 = tmp6 && !projectExists && !projectUnavailable;
    const tmp25 = tmp6 && !projectExists && !projectUnavailable;
  }
  const items11 = [tmp19, frameSurfaceOptions];
  const items12 = [projectId];
  const tmpResult35 = tmp(tmp2[20]);
  const stateFromStores2 = tmpResult35.useStateFromStores(items11, () => {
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
  const useApplication = tmp(tmp2[24]).useApplication;
  tmp(tmp2[24]);
  isLoading = useApplication(previewAppId).isLoading;
  const items13 = [setAppChannel];
  const items14 = [projectId];
  const tmpResult37 = tmp(tmp2[20]);
  stateFromStores3 = tmpResult37.useStateFromStores(items13, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let previewAppChannels;
    if (publishStatus != null) {
      previewAppChannels = publishStatus.previewAppChannels;
    }
    return previewAppChannels;
  }, items14);
  if (stateFromStores3 == null) {
    let preview_app_channels;
    if (stateFromStores2 != null) {
      preview_app_channels = stateFromStores2.preview_app_channels;
    }
    stateFromStores3 = preview_app_channels;
  }
  const items15 = [tmp31];
  const items16 = [projectId];
  const tmpResult38 = tmp(tmp2[20]);
  stateFromStores4 = tmpResult38.useStateFromStores(items15, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let tmp2;
    if (publishStatus != null) {
      const views = publishStatus.views;
      if (views != null) {
        tmp2 = views.views;
      }
    }
    return tmp2;
  }, items16);
  const items17 = [tmp31];
  const items18 = [projectId];
  const tmpResult39 = tmp(tmp2[20]);
  const stateFromStores5 = tmpResult39.useStateFromStores(items17, () => {
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let surface;
    if (publishStatus != null) {
      surface = publishStatus.surface;
    }
    if (surface == null) {
      surface = null;
    }
    return surface;
  }, items18);
  const tmp36 = tmp4(tmp2[25])(projectId);
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels: stateFromStores3, previewViews: stateFromStores4 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[26]).useConjurePreviewMode;
  tmp(tmp2[26]);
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
  const tmpResult41 = tmp(tmp2[27]);
  const conjurePreviewModeRequests = tmpResult41.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult42 = tmp(tmp2[28]);
  const conjureTraceRequests = tmpResult42.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp46, c20] = stateFromStores(obj2.useState(null), 2);
  const items19 = [projectId, tmp6, stateFromStores1];
  stateFromStores(obj2.useState(null), 2);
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
      project.then(() => closure_1_20(projectId), () => {

      });
    }
  }, items19);
  const tmp48 = null != previewAppId && null != tmp4(tmp2[30])(previewAppId);
  const items20 = [projectId, guildId];
  onAddBot = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
    let c2;
    let closure_0;
    let intl;
    let v1;
    if (navigation === 2) {
      navigation = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "JSON" };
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            projectId = 1;
            const obj3 = tmp3(navigation[31]);
            navigation = 1;
            const obj5 = { value: obj3.retryConjurePreviewBot(projectId, guildId), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          navigation = 3;
          throw value;
        } else if (arg0 === 2) {
          navigation = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          if (!value) {
            const obj = { text: intl.string(projectId(navigation[34]).ThLkCA), variant: "critical" };
            const open = projectId(navigation[32]).open;
            const tmp7 = projectId(navigation[32]);
            intl = tmp3(navigation[33]).intl;
            open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj);
          }
          navigation = 3;
          return { value: "JSON", done: "JSON" };
        }
      } catch (tmp16) {
        navigation = 3;
        throw tmp16;
      }
    }
  }), items20);
  [tmp53, tmp54] = stateFromStores(obj2.useState(true), 2);
  c22 = tmp54;
  stateFromStores(obj2.useState(true), 2);
  [tmp56, tmp57] = stateFromStores(obj2.useState(false), 2);
  let tmp58 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  const tmp50 = _asyncToGenerator;
  if (null != stateFromStores2) {
    tmp58 = tmp49;
  }
  [tmp60, tmp61] = stateFromStores(useState(tmp58), 2);
  stateFromStores(useState(tmp58), 2);
  const tmp9Result8 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp9Result8[0] !== projectId) {
    tmp9Result8[1](projectId);
    tmp54(true);
    tmp57(false);
    tmp61(null);
  }
  let tmp67 = 0 === availability.modes.length;
  if (tmp67) {
    let tmp68 = "automod" === stateFromStores5;
    if (!tmp68) {
      let tmp69 = null == stateFromStores5;
      if (tmp69) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[35]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp69 = true === hasItem;
      }
      tmp68 = tmp69;
    }
    tmp67 = tmp68;
  }
  closure_23 = tmp71;
  const tmp72 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp67);
  let tmp73 = tmp72 && !tmp53;
  closure_24 = tmp73;
  const tmpResult43 = tmp(tmp2[36]);
  const conjureAgentNeedsPreview = tmpResult43.useConjureAgentNeedsPreview(projectId);
  const tmpResult44 = tmp(tmp2[37]);
  const conjureMoveSettlingState = tmpResult44.useConjureMoveSettlingState(projectId);
  const tmp76 = tmp4(tmp2[31])(stateFromStores, stateFromStores2, activeMode);
  closure_25 = tmp76;
  let hasItem1 = tmp72 && tmp48;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp76;
  }
  canAnnotate = tmp78;
  if (hasItem1) {
    const tmp79 = tmp56 || hasItem1 && tmp73 && "frame" === activeMode || conjureAgentNeedsPreview;
    hasItem1 = tmp79;
  }
  const tmp80 = hasItem1 && !tmp56;
  if (tmp80) {
    tmp57(true);
  }
  let obj5 = { installScope: install_scope, previewReady: tmp49, integrationInstalled: prop3 };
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
  c27 = result;
  const items21 = [tmp76, result, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c27) {
      tmp = { onAddBot, loading: isLoading || closure_25 };
      const obj = { onAddBot, loading: isLoading || closure_25 };
    }
    return tmp;
  }, items21);
  const items22 = [closure_25, tmp73, , , ];
  let tmp87 = tmp73;
  const useAnimatedStyle = tmp(tmp2[39]).useAnimatedStyle;
  tmp(tmp2[39]);
  if (tmp73) {
    tmp87 = "bot" === activeMode;
  }
  items22[2] = tmp87;
  items22[3] = tmp8;
  items22[4] = bottom;
  [tmp88, tmp89, tmp90, tmp91, tmp92] = items22;
  class ConjureChatSceneTsx2 {
    constructor() {
      let paddingBottom = 0;
      if (guildId) {
        paddingBottom = 0;
        if (!projectId) {
          const _Math = Math;
          paddingBottom = Math.max(navigation.get(), closure_1_3);
        }
      }
      return { paddingBottom };
    }
  }
  const items23 = [tmp89, tmp90, tmp91, tmp92];
  ConjureChatSceneTsx2.__closure = items23;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp88;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items24 = [canAnnotate, tmp73, tmp8, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp94, tmp95, tmp96, tmp97] = items24;
  const tmpResult47 = tmp(tmp2[39]);
  class ConjureChatSceneTsx3 {
    constructor() {
      let items;
      let num = 0;
      if (!c0) {
        const _Math = Math;
        num = -Math.max(0, _undefined.get() - c2);
      }
      const obj = { transform: items };
      items = [{ translateY: num }];
      return obj;
    }
  }
  const items25 = [tmp95, tmp96, tmp97];
  ConjureChatSceneTsx3.__closure = items25;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp94;
  const items26 = [availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4];
  const animatedStyle1 = tmpResult47.useAnimatedStyle(ConjureChatSceneTsx3);
  memo1 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4);
  }, items26);
  const items27 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items27);
  let intl = tmp(tmp2[33]).intl;
  const stringResult = intl.string(tmp4(tmp2[34])["N+VA1J"]);
  c30 = stringResult;
  const items28 = [memo2, tmp71, stringResult, tmp73];
  const memo3 = obj2.useMemo(() => {
    let intl;
    let items2;
    const obj = { id: "chat", label: intl.string(_modDef4381["1HH2p9"]), page: null };
    intl = intl9.intl;
    const items = [obj];
    const tmp4 = closure_23;
    if (tmp4) {
      const tmp5 = closure_24;
      if (tmp5) {
        let previewTargetLabel;
        if (null != memo2) {
          const tmp2Result = conjurePreviewTargets;
          previewTargetLabel = tmp2Result.getPreviewTargetLabel(tmp6);
        }
        const items1 = [{ id: "preview", label: previewTargetLabel, page: null }];
        items2 = items1;
        const obj2 = { id: "preview", label: previewTargetLabel, page: null };
      }
      previewTargetLabel = c30;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 1);
    return items;
  }, items28);
  let tmp103 = null != memo2;
  const callback1 = obj2.useCallback((arg0) => {
    metroImportDefault.dismiss();
    _undefined(0 === arg0);
  }, []);
  if (tmp103) {
    let num = 1;
    tmp103 = memo1.length > 1;
  }
  closure_31 = tmp103;
  const items29 = [memo2, tmp103, stringResult, tmp73, setAppChannel, setFrameSurface, setMode, setView, memo1];
  let first = availability.modes[0];
  let tmp106 = null != stateFromStores2;
  const memo4 = obj2.useMemo(() => {
    let fn;
    let fn2;
    let intl;
    let target;
    let targets;
    let tmp;
    if (null != memo2) {
      let tmp3;
      if (closure_24) {
        tmp3 = c30;
      }
      let obj = { prefix: tmp3, renderTrailingIcon: fn, menuLabel: intl.string(_modDef4381.I2ucou), onShowMenu: fn2 };
      fn = undefined;
      if (closure_24) {
        if (closure_31) {
          fn = (color) => {
            const obj = { size: "xs", color };
            return setView(guildId(navigation[41]).ChevronSmallDownIcon, obj);
          };
        }
      }
      intl = intl9.intl;
      fn2 = undefined;
      if (closure_31) {
        fn2 = () => {
          let obj = {
            targets,
            target,
            onChange(mode) {
              const obj = guildId(navigation[40]);
              const previewTarget = obj.selectPreviewTarget(mode, closure_1_12, closure_1_15, closure_1_17, closure_1_19);
              closure_1_22(false);
            }
          };
          return projectId(navigation[42])(obj);
        };
      }
      tmp = { preview: obj };
      const obj2 = { preview: obj };
    }
    return tmp;
  }, items29);
  if (tmp106) {
    tmp106 = tmp49 !== tmp60;
  }
  if (tmp106) {
    let tmp107 = false === tmp60 && tmp49;
    if (tmp107) {
      tmp107 = null != first || tmp67;
    }
    if (tmp107) {
      if (null != first) {
        setMode(first);
      }
      tmp54(false);
    }
    tmp61(true === preview_ready);
  }
  const width = tmp4(tmp2[43])().width;
  let obj6 = { items: memo3, pageWidth: width - 2 * closure_23, onSetActiveIndex: callback1 };
  const tmpResult48 = tmp(tmp2[44]);
  const segmentedControlState = tmpResult48.useSegmentedControlState(obj6);
  if (tmp53) {
    num2 = 0;
  } else {
    num2 = 1;
  }
  activeIndex = segmentedControlState.activeIndex;
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items30 = [num2, activeIndex, setActiveIndex];
  const effect1 = obj2.useEffect(() => {
    if (activeIndex.get() !== num2) {
      setActiveIndex(tmp, false);
    }
  }, items30);
  const items31 = [previewAppId];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      let obj = ConjurePreviewActionCreators;
      const result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        const obj = guildId(navigation[45]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items31);
  const items32 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[46])(previewAppId)) : undefined, items32);
  ({ publishOptions, publish, indicator, hint, pendingChanges, text } = tmp4(tmp2[47])(projectId, guildId));
  tmp4(tmp2[47])(projectId, guildId);
  closure_35 = tmp4(tmp2[48])(projectId, publish, publishOptions);
  const tmp117 = tmp4(tmp2[49])(stateFromStores);
  canShare = tmp4(tmp2[50])(projectId).canShare;
  const items33 = [stateFromStores4];
  const tmpResult49 = tmp(tmp2[20]);
  stateFromStores6 = tmpResult49.useStateFromStores(items33, () => {
    const currentUser = stateFromStores4.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items34 = [frameSurface];
  const items35 = [projectId, stateFromStores6];
  const tmpResult50 = tmp(tmp2[20]);
  stateFromStores7 = tmpResult50.useStateFromStores(items34, () => ConjureConnectionStore.isAccessRefused(projectId, stateFromStores6), items35);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items36 = [projectId, projectGuildId];
  callback2 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: setView(ConjureSettingsSheetDefault, obj2), key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY };
    obj2 = { projectId, guildId: projectGuildId, isPreview: true };
    showActionSheet(obj);
  }, items36);
  const items37 = [guildId, navigation, tmp6];
  memo5 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        const obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[29]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        const obj = guildId(navigation[29]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items37);
  const items38 = [guildId, memo5, stateFromStores];
  callback3 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: setView(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo5 };
      showActionSheet(obj);
    }
  }, items38);
  const items39 = [callback3, projectId];
  callback4 = obj2.useCallback(() => {
    const obj = { projectId, onMakeCopy: callback3 };
    return showConjureMoveProjectSheetDefault(obj);
  }, items39);
  const items40 = [projectId];
  callback5 = obj2.useCallback(() => {
    const obj = { projectId };
    return openConjureShareSheetDefault(obj);
  }, items40);
  const items41 = [projectId];
  callback6 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY, content: setView(ConjureConnectToolSheetDefault, obj2) };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items41);
  closure_46 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp50(function*(arg0, value) {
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
        return { value: "JSON", done: "JSON" };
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
              const obj6 = { text: intl2.string(projectId(navigation[34]).qqlUiW), icon: closure_0(navigation[57]).UndoIcon };
              const open = projectId(navigation[32]).open;
              const tmp40 = projectId(navigation[32]);
              intl2 = closure_0(navigation[33]).intl;
              open("CONJURE_VERSION_RESTORING", obj6);
              c5 = 2;
              c6 = 4;
              c7 = 1;
              const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
              obj7 = closure_0(navigation[58]);
              return obj8;
            }
          } else if (2 === c6) {
            c5 = 0;
            ref.current = false;
            throw closure_4;
          } else if (3 === c6) {
            const presentError = closure_0(navigation[59]).presentError;
            const tmp23 = closure_0(navigation[59]);
            const intl = closure_0(navigation[33]).intl;
            presentError(intl.string(projectId(navigation[34])["PSdo+w"]));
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
                const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[57]).UndoIcon };
                const open2 = projectId(navigation[32]).open;
                const tmp73 = projectId(navigation[32]);
                const intl3 = closure_0(navigation[33]).intl;
                formatToPlainString = intl3.formatToPlainString;
                obj13 = { title: obj15.versionTitle(closure_0.subject).short };
                Z4n6LX = projectId(navigation[34]).Z4n6LX;
                obj15 = closure_0(navigation[60]);
                open2("CONJURE_VERSION_RESTORED", obj11);
                if (null != c1) {
                  c6 = 5;
                  c7 = 1;
                  const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
                  obj2 = closure_0(navigation[61]);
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
                const obj12 = closure_0(navigation[59]);
                obj12.presentError(closure_2);
              }
            }
            c5 = 0;
            ref.current = false;
          }
          c7 = 3;
          return { value: "JSON", done: "JSON" };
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
  const items42 = [projectId];
  callback7 = useCallback(function() {
    return closure_0(...arguments);
  }, items42);
  const items43 = [callback7, projectId];
  callback8 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: setView(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback7 };
    showActionSheet(obj);
  }, items43);
  const tmpResult51 = tmp(tmp2[63]);
  conjureDebugPaneEnabled = tmpResult51.useConjureDebugPaneEnabled();
  const tmpResult52 = tmp(tmp2[64]);
  isConjureMcpUiEnabled = tmpResult52.useIsConjureMcpUiEnabled("ConjureChatScene");
  const items44 = [navigation, projectId];
  callback9 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items44);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items45 = [frameSurface, customId];
  const memo6 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items45);
  const tmp133 = view(tmp4(tmp2[66])(previewAppId, memo6));
  closure_53 = tmp133;
  const items46 = [previewAppId];
  callback10 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items46);
  const tmpResult53 = tmp(tmp2[68]);
  key = tmpResult53.useRoute().key;
  let tmp135;
  const tmpResult54 = tmp(tmp2[68]);
  if (tmpResult54.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp135 = onExit;
  }
  onExit = tmp135;
  const items47 = [tmp135, navigation];
  callback11 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items47);
  const items48 = [callback11, projectId];
  callback12 = obj2.useCallback(() => {
    unpackModuleId(projectId);
    callback11();
  }, items48);
  const items49 = [tmp19];
  const items50 = [projectId];
  const tmpResult55 = tmp(tmp2[20]);
  stateFromStores8 = tmpResult55.useStateFromStores(items49, () => ConjureProjectStore.isProjectDeleting(projectId), items50);
  const items51 = [stateFromStores8, callback12, projectId, tmp6, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores8;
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
      callback12();
    }
  }, items51);
  let obj7 = {
    projectId,
    home: tmp141,
    isShowing() {
      let tmp3 = null;
      const tmp = isShowingProject;
      const tmp2 = projectId;
      if (closure_3) {
        tmp3 = navigation;
      }
      return tmp(tmp2, tmp3);
    },
    onBack: callback11,
    onClose: callback12
  };
  tmp141 = null;
  const tmp4Result = tmp4(tmp2[69]);
  if (!tmp6) {
    tmp141 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp144 };
  const modes2 = availability.modes;
  tmp144 = null;
  const tmp4Result7 = tmp4(tmp2[70]);
  if (modes2.includes("widget")) {
    tmp144 = null;
    if ("available" === availability.profileState) {
      tmp144 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result7(obj8);
  preview = tmp4Result1Result;
  const tmpResult56 = tmp(tmp2[71]);
  conjureRemoveTarget = tmpResult56.useConjureRemoveTarget(projectId);
  const tmpResult57 = tmp(tmp2[72]);
  const conjureAdminUnpublishLookup = tmpResult57.useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[51]);
    return obj.hideActionSheet(guildId(navigation[73]).CONJURE_CHAT_MORE_SHEET_KEY);
  }, []);
  const items52 = [stateFromStores7, canShare, conjureDebugPaneEnabled, tmp78, guildId, callback6, callback9, callback8, callback4, callback2, callback5, callback10, isConjureMcpUiEnabled, tmp133, tmp4Result1Result, stateFromStores, conjureRemoveTarget];
  const callback13 = obj2.useCallback(() => {
    let obj2;
    let tmp10;
    let tmp12;
    let tmp18;
    let tmp2;
    let tmp20;
    let tmp4;
    let tmp6;
    if (null != stateFromStores) {
      const obj = { key: ConjureChatMoreSheet.CONJURE_CHAT_MORE_SHEET_KEY, content: tmp18(tmp20, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, guildId, removeTarget: conjureRemoveTarget, canAnnotate, onOpenSettings: tmp2, onShare: tmp4, onRefresh: tmp6, onHistory: callback8, onMove: callback4, onDebug: tmp10, onConnectTool: tmp12, preview };
      tmp2 = undefined;
      tmp18 = closure_19;
      tmp20 = ConjureChatMoreSheetDefault;
      if (!stateFromStores7) {
        tmp2 = callback2;
      }
      tmp4 = undefined;
      if (canShare) {
        tmp4 = callback5;
      }
      tmp6 = undefined;
      if (closure_53) {
        tmp6 = callback10;
      }
      tmp10 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp10 = callback9;
      }
      tmp12 = undefined;
      if (isConjureMcpUiEnabled) {
        tmp12 = callback6;
      }
      showActionSheet(obj);
    }
  }, items52);
  if (projectName == null) {
    let intl2 = tmp(tmp2[33]).intl;
    if (!projectExists) {
      if (!tmp24) {
        let uk6jhJ;
        if (tmp46 !== projectId) {
          uk6jhJ = tmp4(tmp2[34]).G1WwgK;
        }
        projectName = tmp150(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[34]).uk6jhJ;
  }
  let tmp153 = null;
  if (null != tmp135) {
    let obj9 = { onExit: tmp135 };
    tmp153 = setView(memo1, obj9);
  }
  const items53 = [tmp153, ];
  let obj10 = { onBack: callback11, showBorder: tmp158, title: setView(tmp4Result9, obj11), actions: tmp151Result };
  tmp158 = !tmp72;
  const tmp4Result8 = tmp4(tmp2[74]);
  if (tmp72) {
    tmp158 = !projectExists;
  }
  if (!tmp158) {
    tmp158 = stateFromStores7;
  }
  let tmp160 = null;
  tmp4Result9 = tmp4(tmp2[75]);
  if (projectExists) {
    tmp160 = null;
    if (!stateFromStores7) {
      tmp160 = stateFromStores;
    }
  }
  obj11 = { project: tmp160, title: projectName, onPressIcon: callback2, draft: pendingChanges };
  if (pendingChanges) {
    pendingChanges = null == tmp36;
  }
  tmp151Result = null;
  if (projectExists) {
    let tmp156Result = null;
    if (null != stateFromStores) {
      tmp156Result = null;
      if (tmp117) {
        if (null == tmp36) {
          tmp156Result = null;
          if (appChannel(stateFromStores)) {
            let obj12 = { IconComponent: tmp(tmp2[77]).PaperPlusIcon, onPress: callback3, accessibilityLabel: intl3.string(tmp4(tmp2[34]).XWgAfc) };
            const tmp4Result10 = tmp4(tmp2[76]);
            intl3 = tmp(tmp2[33]).intl;
            tmp156Result = tmp156(tmp4Result10, obj12);
          }
        } else {
          tmp156Result = null;
        }
      }
    }
    const items54 = [tmp156Result, , ];
    let tmp156Result8 = null;
    if (null != publish) {
      tmp156Result8 = null;
      if (null == tmp36) {
        let obj13 = {
          IconComponent: tmp(tmp2[78]).UploadIcon,
          onPress() {
                  return closure_35("header");
                },
          disabled: "publishing" === indicator,
          dimmed: null == indicator,
          accessibilityLabel: text,
          accessibilityHint: hint,
          badge: tmp156Result7,
          badgeSize: result1
        };
        tmp156Result7 = undefined;
        const tmp4Result11 = tmp4(tmp2[76]);
        if (null != indicator) {
          let obj14 = { indicator };
          tmp156Result7 = tmp156(tmp4(tmp2[79]), obj14);
        }
        result1 = undefined;
        if (null != indicator) {
          const tmpResult58 = tmp(tmp2[79]);
          result1 = tmpResult58.conjurePublishBadgeSize(indicator);
        }
        tmp156Result8 = tmp156(tmp4Result11, obj13);
      }
    }
    let obj15 = { children: items54 };
    items54[1] = tmp156Result8;
    const obj16 = { IconComponent: tmp(tmp2[80]).MoreHorizontalIcon, onPress: callback13, accessibilityLabel: intl4.string(tmp(tmp2[33]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[76]);
    intl4 = tmp(tmp2[33]).intl;
    items54[2] = setView(tmp4Result12, obj16);
    tmp151Result = tmp151(tmp152, obj15);
  }
  const obj17 = { children: items53 };
  items53[1] = setView(tmp4Result8, obj10);
  const tmp151Result5 = onAddBot(c20, obj17);
  const tmpResult59 = tmp(tmp2[68]);
  isFocused = tmpResult59.useIsFocused();
  const items55 = [availability];
  const tmpResult60 = tmp(tmp2[20]);
  stateFromStores9 = tmpResult60.useStateFromStores(items55, () => "active" === availability.getState(), []);
  const items56 = [stateFromStores9, isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores9;
      if (tmp2) {
        return authStore2(projectId);
      }
    }
  }, items56);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_64 = tmp175;
  const items57 = [true === routeFocused && isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    if (closure_64) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items57);
  const items58 = [guildId, projectId, tmp6];
  const effect7 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items58);
  if (!projectExists) {
    if (tmp46 !== projectId) {
      if (!stateFromStores7) {
        const obj18 = { style: tmp7.contentBare, children: items59 };
        items59 = [setView(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp151Result5, ];
        const obj19 = { style: items60, children: tmp156Result9 };
        items60 = [, ];
        ({ content: arr62[0], centered: arr62[1] } = tmp7);
        if (tmp24) {
          tmp156Result9 = tmp156(stateFromStores1, {});
        } else {
          const obj20 = { style: tmp7.listError, children: items61 };
          const obj21 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[34]).G1WwgK) };
          const Text = tmp(tmp2[82]).Text;
          intl5 = tmp(tmp2[33]).intl;
          items61 = [setView(Text, obj21), , ];
          const obj22 = { variant: "body-md/normal", color: "text-muted", children: intl6.string(tmp4(tmp2[34]).fINulo) };
          const Text2 = tmp(tmp2[82]).Text;
          intl6 = tmp(tmp2[33]).intl;
          items61[1] = setView(Text2, obj22);
          const obj23 = {
            variant: "secondary",
            size: "sm",
            text: intl7.string(tmp4(tmp2[34])["WFJ/vb"]),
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
          const Button = tmp(tmp2[83]).Button;
          intl7 = tmp(tmp2[33]).intl;
          items61[2] = setView(Button, obj23);
          tmp156Result9 = tmp151(tmp178, obj20);
        }
        items59[2] = setView(stateFromStores3, obj19);
        tmp151Result6 = tmp151(tmp178, obj18);
      }
      return tmp151Result6;
    }
  }
  if (null != tmp36) {
    if (!stateFromStores7) {
      if (projectExists) {
        const obj24 = { style: tmp7.contentBare, children: items62 };
        items62 = [setView(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp151Result5, ];
        const obj25 = { style: items63, children: onAddBot(stateFromStores3, obj26) };
        items63 = [, ];
        ({ content: arr65[0], centered: arr65[1] } = tmp7);
        obj26 = { style: tmp7.externalAppPanel, children: items64 };
        const obj27 = { variant: "heading-lg/semibold", color: "text-default", children: tmp36.title };
        items64 = [setView(tmp(tmp2[82]).Text, obj27), ];
        const obj28 = { variant: "body-md/normal", color: "text-muted", children: tmp36.body };
        items64[1] = setView(tmp(tmp2[82]).Text, obj28);
        items62[2] = setView(stateFromStores3, obj25);
        tmp151Result7 = tmp151(stateFromStores3, obj24);
      }
      tmp151Result6 = tmp151Result7;
    }
  }
  if (!stateFromStores7) {
    let tmp151Result8;
    if (projectExists) {
      const obj29 = { style: items65, children: items66 };
      items65 = [tmp7.contentBare, animatedStyle];
      const View = tmp4(tmp2[39]).View;
      items66 = [setView(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp151Result5, , ];
      let tmp156Result10 = null;
      if (tmp72) {
        const obj30 = { style: tmp7.segments, children: setView(tmp4(tmp2[84]), obj31) };
        obj31 = { state: segmentedControlState, extras: memo4 };
        tmp156Result10 = tmp156(stateFromStores3, obj30);
      }
      items66[2] = tmp156Result10;
      let tmp156Result11 = null;
      const obj32 = { style: tmp7.panes, children: items67 };
      if (hasItem1) {
        tmp156Result11 = null;
        if (null != previewAppId) {
          const obj33 = { style: hasItem1 && tmp73 && "frame" === activeMode ? tmp7.pane : tmp7.paneBackstage, pointerEvents: str8, accessibilityElementsHidden: !(hasItem1 && tmp73 && "frame" === activeMode), importantForAccessibility: str9, children: setView(tmp(tmp2[85]).PreviewFrame, obj34) };
          str8 = "none";
          if (hasItem1 && tmp73 && "frame" === activeMode) {
            str8 = "auto";
          }
          str9 = "no-hide-descendants";
          if (hasItem1 && tmp73 && "frame" === activeMode) {
            str9 = "auto";
          }
          obj34 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: hasItem1 && tmp73 && "frame" === activeMode, moved: "settled" === conjureMoveSettlingState };
          tmp156Result11 = tmp156(tmp186, obj33);
        }
      }
      items67 = [tmp156Result11, , ];
      let tmp156Result12 = null;
      if (tmp73) {
        tmp156Result12 = null;
        if (null != previewAppId) {
          tmp156Result12 = null;
          if (!(hasItem1 && tmp73 && "frame" === activeMode)) {
            const obj35 = { style: tmp7.pane, children: setView(tmp4(tmp2[85]), obj36) };
            obj36 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp48, botInstall: memo, waitingForPreviewBot: tmp76, moveSettling: conjureMoveSettlingState };
            tmp156Result12 = tmp156(tmp186, obj35);
          }
        }
      }
      items67[1] = tmp156Result12;
      const items68 = [tmp7.chatPane, , ];
      let paneHidden = tmp73;
      const View2 = tmp4(tmp2[39]).View;
      if (tmp73) {
        paneHidden = tmp7.paneHidden;
      }
      items68[1] = paneHidden;
      items68[2] = animatedStyle1;
      const obj37 = { style: items68, children: setView(Provider, obj38) };
      obj38 = { value: publishOptions, children: setView(Provider2, obj39) };
      Provider = tmp(tmp2[86]).ConjurePublishActionContext.Provider;
      obj39 = { value: projectId, children: setView(tmp4(tmp2[88]), obj40) };
      Provider2 = tmp(tmp2[87]).ConjureFileMentionProjectContext.Provider;
      obj40 = { projectId, transcriptTopInset: tmp11, onRestoreVersion: callback7, hidden: tmp73 };
      items67[2] = setView(View2, obj37);
      items66[3] = onAddBot(stateFromStores3, obj32);
      tmp151Result8 = tmp151(View, obj29);
    }
    tmp151Result7 = tmp151Result8;
  }
  const obj41 = { style: tmp7.contentBare, children: items69 };
  items69 = [setView(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp151Result5, ];
  const obj42 = { style: items70, children: setView(stateFromStores3, obj43) };
  items70 = [, ];
  ({ content: arr72[0], centered: arr72[1] } = tmp7);
  obj43 = { style: tmp7.listError, children: setView(Text3, obj44) };
  obj44 = { variant: "heading-lg/semibold", color: "text-default", children: intl8.string(tmp4(tmp2[34]).Y2sGrh) };
  Text3 = tmp(tmp2[82]).Text;
  intl8 = tmp(tmp2[33]).intl;
  items69[2] = setView(stateFromStores3, obj42);
  tmp151Result8 = tmp151(stateFromStores3, obj41);
};
