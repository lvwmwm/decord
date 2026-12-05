// Module ID: 18849
// Function ID: 18850
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 1389, 2123, 7799, 7756, 5370, 7764, 5382, 21, 5186, 575, 1505, 18850, 1633, 18851, 1647, 1711, 504, 18852, 7755, 10712, 7610, 18853, 15035, 18855, 18856, 5385, 18857, 5898, 1113, 4338, 18858, 18860, 10723, 10729, 1658, 18861, 12798, 18863, 1499, 9209, 7827, 7782, 18864, 18869, 13753, 18896, 5616, 18897, 10710, 18956, 13762, 18962, 17079, 18966, 5897, 18968, 18969, 18971, 18985, 18986, 7767, 14560, 14567, 1506, 18987, 18988, 12377, 18991, 18992, 19001, 19002, 19003, 10708, 10063, 19004, 7848, 10509, 5707, 5721, 19005, 19006, 19007, 10731, 18918, 19027, 5363, 5362, 6833, 2]
// Exports: default

// Module 18849 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import RootNavigationRef from "RootNavigationRef" /* 5363 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5370 */;
import FramesConstants from "FramesConstants" /* 5382 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5616 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 6833 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7755 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7767 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7827 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10710 */;
import ConjureRemix from "ConjureRemix" /* 10712 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13762 */;
import restartFrames from "restartFrames" /* 14567 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 18856 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 18861 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 18897 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 18956 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 18962 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 18971 */;
import ConjureChatMoreSheet from "ConjureChatMoreSheet" /* 18992 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import AppStateStore from "AppStateStore" /* 2123 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7799 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7756 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7764 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureChatMoreSheetDefault = ConjureChatMoreSheet;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c3, c6, navigation;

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
  const obj = { content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, segments: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER }, addBotBanner: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 }, panes: { flex: 1, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneHidden: { display: "none" }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom });
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 });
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
  let _undefined2;
  let c19;
  let closure_3;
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
  let items58;
  let items59;
  let items60;
  let items61;
  let items62;
  let items63;
  let items65;
  let items66;
  let obj25;
  let obj27;
  let obj30;
  let obj32;
  let obj34;
  let obj35;
  let obj36;
  let obj39;
  let obj40;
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
  let str7;
  let str8;
  let text;
  let tmp11;
  let tmp12;
  let tmp14;
  let tmp142;
  let tmp145;
  let tmp15;
  let tmp152Result;
  let tmp152Result5;
  let tmp157Result10;
  let tmp157Result8;
  let tmp159;
  let tmp16;
  let tmp161;
  let tmp17;
  let tmp44;
  let tmp4Result9;
  let tmp51;
  let tmp52;
  let tmp54;
  let tmp55;
  let tmp58;
  let tmp59;
  let tmp61;
  let tmp62;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp93;
  let tmp94;
  let tmp96;
  let tmp97;
  let tmp98;
  let tmp99;
  let widgetApplicationId;
  guildId = guildId.guildId;
  let projectId = guildId.projectId;
  navigation = undefined;
  let stateFromStores;
  previewAppId = undefined;
  let stateFromStores1;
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
  c19 = undefined;
  let callback;
  let c21;
  let conjurePreviewAddBotPrompt;
  let closure_23;
  closure_24 = undefined;
  let canAnnotate;
  let c26;
  let flag;
  let callback1;
  let memo1;
  let memo2;
  let c31;
  let closure_32;
  let num2;
  let activeIndex;
  let setActiveIndex;
  let closure_36;
  let canShare;
  let stateFromStores5;
  let stateFromStores6;
  projectGuildId = undefined;
  let callback3;
  let memo5;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  let closure_47;
  let callback8;
  let callback9;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback10;
  let customId;
  let closure_54;
  let callback11;
  let key;
  onExit = undefined;
  let callback12;
  let callback13;
  let stateFromStores7;
  let preview;
  let conjureRemoveTarget;
  let isFocused;
  let stateFromStores8;
  let closure_65;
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
  let tmp7 = conjurePreviewAddBotPrompt(bottom);
  let tmp8 = projectId(navigation[17])();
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
  const items3 = [appChannel];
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
  const items5 = [appChannel];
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
  const items7 = [appChannel];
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
  const items9 = [appChannel];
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
  const items11 = [tmp19, setFrameSurface];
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
  const isLoading = useApplication(previewAppId).isLoading;
  const items13 = [view];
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
  const tmp31 = view;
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
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels: stateFromStores3, previewViews: stateFromStores4 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[25]).useConjurePreviewMode;
  tmp(tmp2[25]);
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
  const tmpResult40 = tmp(tmp2[26]);
  const conjurePreviewModeRequests = tmpResult40.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult41 = tmp(tmp2[27]);
  const conjureTraceRequests = tmpResult41.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp44, c19] = stateFromStores(obj2.useState(null), 2);
  const items17 = [projectId, tmp6, stateFromStores1];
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
      project.then(() => _undefined(projectId), () => {

      });
    }
  }, items17);
  const tmp46 = null != previewAppId && null != tmp4(tmp2[29])(previewAppId);
  const items18 = [projectId, guildId];
  callback = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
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
            const obj3 = tmp3(navigation[30]);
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
            const obj = { text: intl.string(projectId(navigation[33]).ThLkCA), variant: "critical" };
            const open = projectId(navigation[31]).open;
            const tmp7 = projectId(navigation[31]);
            intl = tmp3(navigation[32]).intl;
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
  }), items18);
  [tmp51, tmp52] = stateFromStores(obj2.useState(true), 2);
  c21 = tmp52;
  stateFromStores(obj2.useState(true), 2);
  [tmp54, tmp55] = stateFromStores(obj2.useState(false), 2);
  let tmp56 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  if (null != stateFromStores2) {
    tmp56 = tmp47;
  }
  [tmp58, tmp59] = stateFromStores(useState(tmp56), 2);
  stateFromStores(useState(tmp56), 2);
  [tmp61, tmp62] = stateFromStores(obj2.useState(null), 2);
  stateFromStores(obj2.useState(null), 2);
  const tmp9Result10 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp9Result10[0] !== projectId) {
    tmp9Result10[1](projectId);
    tmp52(true);
    tmp55(false);
    tmp59(null);
    tmp62(null);
  }
  const tmpResult42 = tmp(tmp2[34]);
  conjurePreviewAddBotPrompt = tmpResult42.useConjurePreviewAddBotPrompt(projectId, guildId);
  const tmp71 = null != conjurePreviewAddBotPrompt && (tmp47 && null != previewAppId && !isResolving && availability.modes.length > 0) && conjurePreviewAddBotPrompt.prompt.id !== tmp61;
  if (tmp71) {
    tmp62(conjurePreviewAddBotPrompt.prompt.id);
    tmp52(false);
  }
  const tmp74 = tmp47 && null != previewAppId && !isResolving && availability.modes.length > 0 && !tmp51;
  closure_23 = tmp74;
  const tmpResult43 = tmp(tmp2[35]);
  const conjureAgentNeedsPreview = tmpResult43.useConjureAgentNeedsPreview(projectId);
  const tmpResult44 = tmp(tmp2[36]);
  const conjureMoveSettlingState = tmpResult44.useConjureMoveSettlingState(projectId);
  const tmp77 = tmp4(tmp2[30])(stateFromStores, stateFromStores2, activeMode);
  closure_24 = tmp77;
  let hasItem = tmp69 && tmp46;
  if (hasItem) {
    let modes = availability.modes;
    hasItem = modes.includes("frame");
  }
  if (hasItem) {
    hasItem = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem) {
    hasItem = !tmp77;
  }
  let tmp79 = hasItem && tmp74;
  if (tmp79) {
    tmp79 = "frame" === activeMode;
  }
  canAnnotate = tmp79;
  if (hasItem) {
    hasItem = tmp54 || tmp79 || conjureAgentNeedsPreview;
    const tmp80 = tmp54 || tmp79 || conjureAgentNeedsPreview;
  }
  const tmp81 = hasItem && !tmp54;
  if (tmp81) {
    tmp55(true);
  }
  let obj5 = { installScope: install_scope, previewReady: tmp47, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[37]).previewBotInstallBlocksMode;
  tmp(tmp2[37]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  let result = previewBotInstallBlocksMode(activeMode, obj5);
  c26 = result;
  flag = undefined;
  if (conjurePreviewAddBotPrompt != null) {
    flag = conjurePreviewAddBotPrompt.adding;
  }
  if (flag == null) {
    flag = false;
  }
  if (!flag) {
    flag = isLoading;
  }
  const items19 = [conjurePreviewAddBotPrompt];
  callback1 = obj2.useCallback(tmp48(function*(arg0, value) {
    let c2;
    let closure_0;
    let intl;
    let v1;
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        c3 = 2;
        if (0 === projectId) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            navigation = 1;
            let onAddBotResult;
            const obj3 = conjurePreviewAddBotPrompt;
            if (conjurePreviewAddBotPrompt != null) {
              onAddBotResult = obj3.onAddBot();
            }
            projectId = 2;
            c3 = 1;
            const obj5 = { value: onAddBotResult, done: false };
            return obj5;
          }
        } else {
          if (1 === tmp4) {
            navigation = 0;
            const obj6 = { text: intl.string(projectId(navigation[33])["Cf+Xxg"]), variant: "critical" };
            const open = projectId(navigation[31]).open;
            const tmp8 = projectId(navigation[31]);
            intl = tmp(navigation[32]).intl;
            open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj6);
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            navigation = 0;
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            navigation = 0;
          }
          c3 = 3;
          return { value: "JSON", done: "JSON" };
        }
      } catch (tmp12) {
        if (0 === navigation) {
          c3 = 3;
          throw tmp12;
        } else {
          projectId = 1;
        }
      }
    }
  }), items19);
  const items20 = [flag, conjurePreviewAddBotPrompt, tmp77, result, callback, callback1];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c26) {
      tmp = { onAddBot: null != conjurePreviewAddBotPrompt ? callback1 : callback, loading: flag || closure_24 };
      const obj = { onAddBot: null != conjurePreviewAddBotPrompt ? callback1 : callback, loading: flag || closure_24 };
    }
    return tmp;
  }, items20);
  const items21 = [canAnnotate, tmp74, , , ];
  let tmp89 = tmp74;
  const useAnimatedStyle = tmp(tmp2[38]).useAnimatedStyle;
  tmp(tmp2[38]);
  if (tmp74) {
    tmp89 = "bot" === activeMode;
  }
  items21[2] = tmp89;
  items21[3] = tmp8;
  items21[4] = bottom;
  [tmp90, tmp91, tmp92, tmp93, tmp94] = items21;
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
  const items22 = [tmp91, tmp92, tmp93, tmp94];
  ConjureChatSceneTsx2.__closure = items22;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp90;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items23 = [c26, tmp74, tmp8, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp96, tmp97, tmp98, tmp99] = items23;
  const tmpResult47 = tmp(tmp2[38]);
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
  const items24 = [tmp97, tmp98, tmp99];
  ConjureChatSceneTsx3.__closure = items24;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp96;
  const items25 = [availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4];
  const animatedStyle1 = tmpResult47.useAnimatedStyle(ConjureChatSceneTsx3);
  memo1 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4);
  }, items25);
  const items26 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items26);
  let intl = tmp(tmp2[32]).intl;
  const stringResult = intl.string(tmp4(tmp2[33])["N+VA1J"]);
  c31 = stringResult;
  const items27 = [memo2, availability.modes.length, stringResult, tmp74];
  const memo3 = obj2.useMemo(() => {
    let intl;
    let items2;
    const obj = { id: "chat", label: intl.string(_modDef4338["1HH2p9"]), page: null };
    intl = intl9.intl;
    const items = [obj];
    if (availability.modes.length > 0) {
      const tmp4 = closure_23;
      if (tmp4) {
        let previewTargetLabel;
        if (null != memo2) {
          const tmp2Result = conjurePreviewTargets;
          previewTargetLabel = tmp2Result.getPreviewTargetLabel(tmp5);
        }
        const items1 = [{ id: "preview", label: previewTargetLabel, page: null }];
        items2 = items1;
        const obj2 = { id: "preview", label: previewTargetLabel, page: null };
      }
      previewTargetLabel = c31;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 1);
    return items;
  }, items27);
  let tmp105 = null != memo2;
  const callback2 = obj2.useCallback((arg0) => {
    metroImportDefault.dismiss();
    _undefined2(0 === arg0);
  }, []);
  if (tmp105) {
    let num = 1;
    tmp105 = memo1.length > 1;
  }
  closure_32 = tmp105;
  const items28 = [memo2, tmp105, stringResult, tmp74, setAppChannel, setFrameSurface, setMode, setView, memo1];
  let first = availability.modes[0];
  let tmp108 = null != stateFromStores2;
  const memo4 = obj2.useMemo(() => {
    let fn;
    let fn2;
    let intl;
    let target;
    let targets;
    let tmp;
    if (null != memo2) {
      let tmp3;
      if (closure_23) {
        tmp3 = c31;
      }
      let obj = { prefix: tmp3, renderTrailingIcon: fn, menuLabel: intl.string(_modDef4338.I2ucou), onShowMenu: fn2 };
      fn = undefined;
      if (closure_23) {
        if (closure_32) {
          fn = (color) => {
            const obj = { size: "xs", color };
            return _undefined(guildId(navigation[40]).ChevronSmallDownIcon, obj);
          };
        }
      }
      intl = intl9.intl;
      fn2 = undefined;
      if (closure_32) {
        fn2 = () => {
          let obj = {
            targets,
            target,
            onChange(mode) {
              const obj = guildId(navigation[39]);
              const previewTarget = obj.selectPreviewTarget(mode, closure_1_11, closure_1_14, closure_1_16, closure_1_18);
              closure_1_21(false);
            }
          };
          return projectId(navigation[41])(obj);
        };
      }
      tmp = { preview: obj };
      const obj2 = { preview: obj };
    }
    return tmp;
  }, items28);
  if (tmp108) {
    tmp108 = tmp47 !== tmp58;
  }
  if (tmp108) {
    const tmp109 = false === tmp58 && true === preview_ready && null != first;
    if (tmp109) {
      setMode(first);
      tmp52(false);
    }
    tmp59(true === preview_ready);
  }
  const width = tmp4(tmp2[42])().width;
  let obj6 = { items: memo3, pageWidth: width - 2 * closure_23, onSetActiveIndex: callback2 };
  const tmpResult48 = tmp(tmp2[43]);
  const segmentedControlState = tmpResult48.useSegmentedControlState(obj6);
  if (tmp51) {
    num2 = 0;
  } else {
    num2 = 1;
  }
  activeIndex = segmentedControlState.activeIndex;
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items29 = [num2, activeIndex, setActiveIndex];
  const effect1 = obj2.useEffect(() => {
    if (activeIndex.get() !== num2) {
      setActiveIndex(tmp, false);
    }
  }, items29);
  const items30 = [previewAppId];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      let obj = ConjurePreviewActionCreators;
      const result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        const obj = guildId(navigation[44]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items30);
  const items31 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[45])(previewAppId)) : undefined, items31);
  ({ publishOptions, publish, indicator, hint, text, pendingChanges } = tmp4(tmp2[46])(projectId, guildId));
  tmp4(tmp2[46])(projectId, guildId);
  closure_36 = tmp4(tmp2[47])(projectId, publish, publishOptions);
  const tmp118 = tmp4(tmp2[48])(stateFromStores);
  canShare = tmp4(tmp2[49])(projectId).canShare;
  const items32 = [availability];
  const tmpResult49 = tmp(tmp2[20]);
  stateFromStores5 = tmpResult49.useStateFromStores(items32, () => {
    const currentUser = availability.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items33 = [frameSurfaceOptions];
  const items34 = [projectId, stateFromStores5];
  const tmpResult50 = tmp(tmp2[20]);
  stateFromStores6 = tmpResult50.useStateFromStores(items33, () => ConjureConnectionStore.isAccessRefused(projectId, stateFromStores5), items34);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items35 = [projectId, projectGuildId];
  callback3 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: _undefined(ConjureSettingsSheetDefault, obj2), key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY };
    obj2 = { projectId, guildId: projectGuildId, isPreview: true };
    showActionSheet(obj);
  }, items35);
  const items36 = [guildId, navigation, tmp6];
  memo5 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        const obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[28]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (arg0) => {
        const obj = guildId(navigation[28]);
        return obj.pushServerProjectScreen(closure_1_0, arg0, "remix");
      });
    }
    return openHere;
  }, items36);
  const items37 = [guildId, memo5, stateFromStores];
  callback4 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: _undefined(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo5 };
      showActionSheet(obj);
    }
  }, items37);
  const items38 = [callback4, projectId];
  callback5 = obj2.useCallback(() => {
    const obj = { projectId, onMakeCopy: callback4 };
    return showConjureMoveProjectSheetDefault(obj);
  }, items38);
  const items39 = [projectId];
  callback6 = obj2.useCallback(() => {
    const obj = { projectId };
    return openConjureShareSheetDefault(obj);
  }, items39);
  const items40 = [projectId];
  callback7 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY, content: _undefined(ConjureConnectToolSheetDefault, obj2) };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items40);
  closure_47 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp48(function*(arg0, value) {
    let Z4n6LX;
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
        const obj6 = { text: intl2.string(projectId(navigation[33]).qqlUiW), icon: closure_0(navigation[56]).UndoIcon };
        const open = projectId(navigation[31]).open;
        const tmp40 = projectId(navigation[31]);
        intl2 = closure_0(navigation[32]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        let c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
        obj7 = closure_0(navigation[57]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[58]).presentError;
      const tmp23 = closure_0(navigation[58]);
      const intl = closure_0(navigation[32]).intl;
      presentError(intl.string(projectId(navigation[33])["PSdo+w"]));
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
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[56]).UndoIcon };
          const open2 = projectId(navigation[31]).open;
          const tmp73 = projectId(navigation[31]);
          const intl3 = closure_0(navigation[32]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[33]).Z4n6LX;
          obj15 = closure_0(navigation[59]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
            obj2 = closure_0(navigation[60]);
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
        let closure_2 = value;
        if (null != closure_2) {
          const obj12 = closure_0(navigation[58]);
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
  const items41 = [projectId];
  callback8 = useCallback(function() {
    return closure_0(...arguments);
  }, items41);
  const items42 = [callback8, projectId];
  callback9 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: _undefined(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback8 };
    showActionSheet(obj);
  }, items42);
  const tmpResult51 = tmp(tmp2[62]);
  conjureDebugPaneEnabled = tmpResult51.useConjureDebugPaneEnabled();
  const tmpResult52 = tmp(tmp2[63]);
  isConjureMcpUiEnabled = tmpResult52.useIsConjureMcpUiEnabled("ConjureChatScene");
  const items43 = [navigation, projectId];
  callback10 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items43);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items44 = [frameSurface, customId];
  const memo6 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items44);
  const tmp134 = setView(tmp4(tmp2[65])(previewAppId, memo6));
  closure_54 = tmp134;
  const items45 = [previewAppId];
  callback11 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items45);
  const tmpResult53 = tmp(tmp2[67]);
  key = tmpResult53.useRoute().key;
  let tmp136;
  const tmpResult54 = tmp(tmp2[67]);
  if (tmpResult54.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp136 = onExit;
  }
  onExit = tmp136;
  const items46 = [tmp136, navigation];
  callback12 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items46);
  const items47 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    unpackModuleId(projectId);
    callback12();
  }, items47);
  const items48 = [tmp19];
  const items49 = [projectId];
  const tmpResult55 = tmp(tmp2[20]);
  stateFromStores7 = tmpResult55.useStateFromStores(items48, () => ConjureProjectStore.isProjectDeleting(projectId), items49);
  const items50 = [stateFromStores7, callback13, projectId, tmp6, navigation];
  const effect3 = obj2.useEffect(() => {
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
      callback13();
    }
  }, items50);
  let obj7 = {
    projectId,
    home: tmp142,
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
  tmp142 = null;
  const tmp4Result = tmp4(tmp2[68]);
  if (!tmp6) {
    tmp142 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp145 };
  const modes2 = availability.modes;
  tmp145 = null;
  const tmp4Result7 = tmp4(tmp2[69]);
  if (modes2.includes("widget")) {
    tmp145 = null;
    if ("available" === availability.profileState) {
      tmp145 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result7(obj8);
  preview = tmp4Result1Result;
  const tmpResult56 = tmp(tmp2[70]);
  conjureRemoveTarget = tmpResult56.useConjureRemoveTarget(projectId);
  const tmpResult57 = tmp(tmp2[71]);
  const conjureAdminUnpublishLookup = tmpResult57.useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[50]);
    return obj.hideActionSheet(guildId(navigation[72]).CONJURE_CHAT_MORE_SHEET_KEY);
  }, []);
  const items51 = [stateFromStores6, canShare, conjureDebugPaneEnabled, tmp79, guildId, callback7, callback10, callback9, callback5, callback3, callback6, callback11, isConjureMcpUiEnabled, tmp134, tmp4Result1Result, stateFromStores, conjureRemoveTarget];
  const callback14 = obj2.useCallback(() => {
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
      obj2 = { project: tmp, guildId, removeTarget: conjureRemoveTarget, canAnnotate, onOpenSettings: tmp2, onShare: tmp4, onRefresh: tmp6, onHistory: callback9, onMove: callback5, onDebug: tmp10, onConnectTool: tmp12, preview };
      tmp2 = undefined;
      tmp18 = closure_19;
      tmp20 = ConjureChatMoreSheetDefault;
      if (!stateFromStores6) {
        tmp2 = callback3;
      }
      tmp4 = undefined;
      if (canShare) {
        tmp4 = callback6;
      }
      tmp6 = undefined;
      if (closure_54) {
        tmp6 = callback11;
      }
      tmp10 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp10 = callback10;
      }
      tmp12 = undefined;
      if (isConjureMcpUiEnabled) {
        tmp12 = callback7;
      }
      showActionSheet(obj);
    }
  }, items51);
  if (projectName == null) {
    let intl2 = tmp(tmp2[32]).intl;
    if (!projectExists) {
      if (!tmp24) {
        let uk6jhJ;
        if (tmp44 !== projectId) {
          uk6jhJ = tmp4(tmp2[33]).G1WwgK;
        }
        projectName = tmp151(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[33]).uk6jhJ;
  }
  let tmp154 = null;
  if (null != tmp136) {
    let obj9 = { onExit: tmp136 };
    tmp154 = c19(callback1, obj9);
  }
  const items52 = [tmp154, ];
  let obj10 = { onBack: callback12, showBorder: tmp159, title: c19(tmp4Result9, { project: tmp161, title: projectName, onPressIcon: callback3, draft: pendingChanges }), actions: tmp152Result };
  tmp159 = !tmp69;
  const tmp4Result8 = tmp4(tmp2[73]);
  if (tmp47 && null != previewAppId && !isResolving && availability.modes.length > 0) {
    tmp159 = !projectExists;
  }
  if (!tmp159) {
    tmp159 = stateFromStores6;
  }
  tmp161 = null;
  tmp4Result9 = tmp4(tmp2[74]);
  if (projectExists) {
    tmp161 = null;
    if (!stateFromStores6) {
      tmp161 = stateFromStores;
    }
  }
  tmp152Result = null;
  if (projectExists) {
    let tmp157Result = null;
    if (null != stateFromStores) {
      tmp157Result = null;
      if (tmp118) {
        tmp157Result = null;
        if (setAppChannel(stateFromStores)) {
          let obj11 = { IconComponent: tmp(tmp2[76]).PaperPlusIcon, onPress: callback4, accessibilityLabel: intl3.string(tmp4(tmp2[33]).XWgAfc) };
          const tmp4Result10 = tmp4(tmp2[75]);
          intl3 = tmp(tmp2[32]).intl;
          tmp157Result = tmp157(tmp4Result10, obj11);
        }
      }
    }
    const items53 = [tmp157Result, , ];
    let tmp157Result9 = null;
    if (null != publish) {
      let obj12 = {
        IconComponent: tmp(tmp2[77]).UploadIcon,
        onPress() {
              return closure_36("header");
            },
        disabled: "publishing" === indicator,
        dimmed: null == indicator,
        accessibilityLabel: text,
        accessibilityHint: hint,
        badge: tmp157Result8,
        badgeSize: result1
      };
      tmp157Result8 = undefined;
      const tmp4Result11 = tmp4(tmp2[75]);
      if (null != indicator) {
        let obj13 = { indicator };
        tmp157Result8 = tmp157(tmp4(tmp2[78]), obj13);
      }
      result1 = undefined;
      if (null != indicator) {
        const tmpResult58 = tmp(tmp2[78]);
        result1 = tmpResult58.conjurePublishBadgeSize(indicator);
      }
      tmp157Result9 = tmp157(tmp4Result11, obj12);
    }
    let obj14 = { children: items53 };
    items53[1] = tmp157Result9;
    let obj15 = { IconComponent: tmp(tmp2[79]).MoreHorizontalIcon, onPress: callback14, accessibilityLabel: intl4.string(tmp(tmp2[32]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[75]);
    intl4 = tmp(tmp2[32]).intl;
    items53[2] = c19(tmp4Result12, obj15);
    tmp152Result = tmp152(tmp153, obj14);
  }
  const obj16 = { children: items52 };
  items52[1] = c19(tmp4Result8, obj10);
  const tmp152Result4 = c21(callback, obj16);
  const tmpResult59 = tmp(tmp2[67]);
  isFocused = tmpResult59.useIsFocused();
  const items54 = [activeMode];
  const tmpResult60 = tmp(tmp2[20]);
  stateFromStores8 = tmpResult60.useStateFromStores(items54, () => "active" === activeMode.getState(), []);
  const items55 = [stateFromStores8, isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores8;
      if (tmp2) {
        return authStore2(projectId);
      }
    }
  }, items55);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_65 = tmp176;
  const items56 = [true === routeFocused && isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    if (closure_65) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items56);
  const items57 = [guildId, projectId, tmp6];
  const effect7 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items57);
  if (!projectExists) {
    if (tmp44 !== projectId) {
      if (!stateFromStores6) {
        const obj17 = { style: tmp7.contentBare, children: items58 };
        items58 = [c19(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp152Result4, ];
        const obj18 = { style: items59, children: tmp157Result10 };
        items59 = [, ];
        ({ content: arr61[0], centered: arr61[1] } = tmp7);
        if (tmp24) {
          tmp157Result10 = tmp157(stateFromStores1, {});
        } else {
          const obj19 = { style: tmp7.listError, children: items60 };
          const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[33]).G1WwgK) };
          const Text = tmp(tmp2[81]).Text;
          intl5 = tmp(tmp2[32]).intl;
          items60 = [c19(Text, obj20), , ];
          const obj21 = { variant: "body-md/normal", color: "text-muted", children: intl6.string(tmp4(tmp2[33]).fINulo) };
          const Text2 = tmp(tmp2[81]).Text;
          intl6 = tmp(tmp2[32]).intl;
          items60[1] = c19(Text2, obj21);
          const obj22 = {
            variant: "secondary",
            size: "sm",
            text: intl7.string(tmp4(tmp2[33])["WFJ/vb"]),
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
          const Button = tmp(tmp2[82]).Button;
          intl7 = tmp(tmp2[32]).intl;
          items60[2] = c19(Button, obj22);
          tmp157Result10 = tmp152(tmp179, obj19);
        }
        items58[2] = c19(stateFromStores4, obj18);
        tmp152Result5 = tmp152(tmp179, obj17);
      }
      return tmp152Result5;
    }
  }
  if (!stateFromStores6) {
    let tmp152Result6;
    if (projectExists) {
      const obj23 = { style: items61, children: items62 };
      items61 = [tmp7.contentBare, animatedStyle];
      const View = tmp4(tmp2[38]).View;
      items62 = [c19(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp152Result4, , , ];
      let tmp157Result11 = null;
      if (tmp47 && null != previewAppId && !isResolving && availability.modes.length > 0) {
        const obj24 = { style: tmp7.segments, children: c19(tmp4(tmp2[83]), obj25) };
        obj25 = { state: segmentedControlState, extras: memo4 };
        tmp157Result11 = tmp157(stateFromStores4, obj24);
      }
      items62[2] = tmp157Result11;
      let tmp157Result12 = null;
      if (null != conjurePreviewAddBotPrompt) {
        tmp157Result12 = null;
        if (tmp74) {
          const obj26 = { style: tmp7.addBotBanner, children: c19(tmp4(tmp2[84]), obj27) };
          obj27 = { reason: conjurePreviewAddBotPrompt.prompt.reason, permissions: conjurePreviewAddBotPrompt.permissions, loading: flag, onAddBot: callback1, onDismiss: conjurePreviewAddBotPrompt.onDismiss };
          tmp157Result12 = tmp157(stateFromStores4, obj26);
        }
      }
      items62[3] = tmp157Result12;
      let tmp157Result13 = null;
      const obj28 = { style: tmp7.panes, children: items63 };
      if (hasItem) {
        tmp157Result13 = null;
        if (null != previewAppId) {
          const obj29 = { style: tmp79 ? tmp7.pane : tmp7.paneBackstage, pointerEvents: str7, accessibilityElementsHidden: !tmp79, importantForAccessibility: str8, children: c19(tmp(tmp2[85]).PreviewFrame, obj30) };
          str7 = "none";
          if (tmp79) {
            str7 = "auto";
          }
          str8 = "no-hide-descendants";
          if (tmp79) {
            str8 = "auto";
          }
          obj30 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: tmp79, moved: "settled" === conjureMoveSettlingState };
          tmp157Result13 = tmp157(tmp187, obj29);
        }
      }
      items63 = [tmp157Result13, , ];
      let tmp157Result14 = null;
      if (tmp74) {
        tmp157Result14 = null;
        if (null != previewAppId) {
          tmp157Result14 = null;
          if (!tmp79) {
            const obj31 = { style: tmp7.pane, children: c19(tmp4(tmp2[85]), obj32) };
            obj32 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp46, botInstall: memo, waitingForPreviewBot: tmp77, moveSettling: conjureMoveSettlingState };
            tmp157Result14 = tmp157(tmp187, obj31);
          }
        }
      }
      items63[1] = tmp157Result14;
      const items64 = [tmp7.chatPane, , ];
      let paneHidden = tmp74;
      const View2 = tmp4(tmp2[38]).View;
      if (tmp74) {
        paneHidden = tmp7.paneHidden;
      }
      items64[1] = paneHidden;
      items64[2] = animatedStyle1;
      const obj33 = { style: items64, children: c19(Provider, obj34) };
      obj34 = { value: publishOptions, children: c19(Provider2, obj35) };
      Provider = tmp(tmp2[86]).ConjurePublishActionContext.Provider;
      obj35 = { value: projectId, children: c19(tmp4(tmp2[88]), obj36) };
      Provider2 = tmp(tmp2[87]).ConjureFileMentionProjectContext.Provider;
      obj36 = { projectId, transcriptTopInset: tmp11, onRestoreVersion: callback8, hidden: tmp74 };
      items63[2] = c19(View2, obj33);
      items62[4] = c21(stateFromStores4, obj28);
      tmp152Result6 = tmp152(View, obj23);
    }
    tmp152Result5 = tmp152Result6;
  }
  const obj37 = { style: tmp7.contentBare, children: items65 };
  items65 = [c19(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp152Result4, ];
  const obj38 = { style: items66, children: c19(stateFromStores4, obj39) };
  items66 = [, ];
  ({ content: arr68[0], centered: arr68[1] } = tmp7);
  obj39 = { style: tmp7.listError, children: c19(Text3, obj40) };
  obj40 = { variant: "heading-lg/semibold", color: "text-default", children: intl8.string(tmp4(tmp2[33]).Y2sGrh) };
  Text3 = tmp(tmp2[81]).Text;
  intl8 = tmp(tmp2[32]).intl;
  items65[2] = c19(stateFromStores4, obj38);
  tmp152Result6 = tmp152(stateFromStores4, obj37);
};
