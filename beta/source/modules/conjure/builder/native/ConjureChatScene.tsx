// Module ID: 18461
// Function ID: 18462
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 2166, 1388, 7694, 7669, 6935, 7707, 6938, 21, 5044, 575, 1502, 18462, 1630, 18463, 1644, 1708, 504, 18464, 7668, 11454, 6972, 18465, 14756, 18467, 18468, 5685, 11472, 7728, 18469, 18470, 11462, 11469, 1655, 18471, 1112, 4246, 9818, 18473, 1496, 8618, 7726, 7690, 18474, 18479, 18512, 18513, 5258, 18514, 11452, 18573, 18579, 18589, 5726, 16711, 18593, 5725, 18595, 18596, 18598, 18612, 18613, 7678, 14073, 14080, 1503, 18614, 18615, 12517, 18618, 18619, 18628, 18629, 18630, 11450, 9703, 18631, 7746, 10593, 5635, 5642, 18632, 18633, 11471, 18537, 18652, 5221, 5220, 7198, 2]
// Exports: default

// Module 18461 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import RootNavigationRef from "RootNavigationRef" /* 5221 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5258 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 6935 */;
import FramesConstants from "FramesConstants" /* 6938 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 7198 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7668 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7678 */;
import ConjureConnectionStore2 from "ConjureConnectionStore" /* 7694 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7726 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 11452 */;
import ConjureRemix from "ConjureRemix" /* 11454 */;
import restartFrames from "restartFrames" /* 14080 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 18468 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 18471 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 18514 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 18573 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 18579 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 18589 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 18598 */;
import ConjureChatMoreSheet from "ConjureChatMoreSheet" /* 18619 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ApplicationStore from "ApplicationStore" /* 2166 */;
import UserStore from "UserStore" /* 1388 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7669 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7707 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5044 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureChatMoreSheetDefault = ConjureChatMoreSheet;
const ConjureConnectionStore = ConjureConnectionStore2;
const ConjureProjectStore = ConjureProjectStore2;
let _require, c3, c4, c6, closure_0, navigation;

let closure_18;
let closure_19;
let closure_20;
let metroImportAll;
let metroImportDefault;
let metroRequire;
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
const closeConnection = ConjureConnectionStore2.closeConnection;
const canRemixProject = ConjureProjectStore2.canRemixProject;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_18, Fragment: closure_19, jsxs: closure_20 } = Fragment);
let closure_21 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, segments: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER }, panes: { flex: 1, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneHidden: { display: "none" }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom });
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_23 = { code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_24 = { code: "(function ConjureChatSceneTsx2(){let[previewShowing,botFaceShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:previewShowing&&!botFaceShowing?Math.max(keyboardHeight.get(),safeAreaBottom):0};})" };
let closure_25 = { code: "(function ConjureChatSceneTsx3(){let[previewShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:previewShowing?0:-Math.max(0,keyboardHeight.get()-safeAreaBottom)}]};})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let Provider;
  let Provider2;
  let Text3;
  let _undefined;
  let c20;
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
  let items55;
  let items56;
  let items57;
  let items58;
  let items59;
  let items60;
  let items62;
  let items63;
  let obj25;
  let obj28;
  let obj30;
  let obj32;
  let obj33;
  let obj34;
  let obj37;
  let obj38;
  let onExit;
  let pendingChanges;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let publish;
  let publishOptions;
  let result2;
  let str7;
  let str8;
  let text;
  let tmp11;
  let tmp12;
  let tmp139;
  let tmp14;
  let tmp142;
  let tmp149Result;
  let tmp149Result5;
  let tmp15;
  let tmp154Result7;
  let tmp154Result9;
  let tmp156;
  let tmp158;
  let tmp16;
  let tmp17;
  let tmp43;
  let tmp4Result9;
  let tmp51;
  let tmp52;
  let tmp54;
  let tmp55;
  let tmp58;
  let tmp59;
  let tmp61;
  let tmp62;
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
  const projectId = guildId.projectId;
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
  let c21;
  let onAddBot;
  let c23;
  let conjurePreviewAddBotPrompt;
  closure_25 = undefined;
  let canAnnotate;
  let result1;
  let memo1;
  let memo2;
  let c30;
  let closure_31;
  let num2;
  let activeIndex;
  let setActiveIndex;
  let closure_35;
  let canShare;
  let stateFromStores5;
  let stateFromStores6;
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
  let closure_52;
  let callback10;
  let key;
  onExit = undefined;
  let callback11;
  let callback12;
  let stateFromStores7;
  let preview;
  let conjureRemoveTarget;
  let closure_61;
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
  const tmp7 = c21(bottom);
  const tmp8 = projectId(navigation[17])();
  let tmp10 = stateFromStores(previewAppId.useState(0), 2);
  [tmp11, tmp12] = tmp10;
  let items = [c23, , , ];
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
  const items3 = [frameSurfaceOptions];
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
  const items5 = [frameSurfaceOptions];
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
  const items7 = [frameSurfaceOptions];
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
  const items9 = [frameSurfaceOptions];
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
  const items11 = [tmp19, frameSurface];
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
  const items13 = [appChannel];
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
  const tmp31 = appChannel;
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
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, mainCardOnly: true, previewAppChannels: stateFromStores3, previewViews: stateFromStores4 };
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
  [tmp43, c20] = stateFromStores(obj2.useState(null), 2);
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
      project.then(() => closure_1_20(projectId), () => {

      });
    }
  }, items17);
  const tmp45 = null != previewAppId && null != tmp4(tmp2[29])(previewAppId);
  const tmpResult42 = tmp(tmp2[30]);
  let result = tmpResult42.conjureInstallGuildId(stateFromStores, guildId);
  c21 = result;
  const items18 = [result, previewAppId, stateFromStores, projectId];
  onAddBot = obj2.useCallback(_asyncToGenerator(async (arg0, value) => {
    let application;
    let closure_1;
    let closure_2;
    if (c4 === 2) {
      c4 = 3;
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
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            navigation = tmp;
            const tmp11 = null != stateFromStores && null != previewAppId;
            if (tmp11) {
              const obj2 = application(navigation[24]);
              application = obj2.fetchApplication(previewAppId);
              c3 = 1;
              c4 = 1;
              const obj5 = {
                value: application.catch(() => {

                          }),
                done: false
              };
              return obj5;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          let obj = { value, done: true };
          return obj;
        } else {
          const obj6 = {
            applicationId: closure_130_5,
            application,
            guildId: closure_130_21,
            onClose() {
                    let obj = c0(navigation[30]);
                    const result = obj.repairConjureGuildHints(closure_1_4, closure_1_21);
                    const cleanupPromise = result.finally(() => {
                      const obj = application(closure_2_2[22]);
                      return obj.getProject(closure_1_1);
                    });
                    cleanupPromise.catch(() => {

                    });
                  }
          };
          const openConjureAppInstallModal = tmp(navigation[31]).openConjureAppInstallModal;
          const tmp22 = tmp(navigation[31]);
          const application1 = application2.getApplication(closure_130_5);
          application = application1;
          if (application1 == null) {
            application = null;
          }
          let result = openConjureAppInstallModal(obj6);
        }
        c4 = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp15) {
        c4 = 3;
        throw tmp15;
      }
    }
  }), items18);
  [tmp51, tmp52] = stateFromStores(obj2.useState(true), 2);
  c23 = tmp52;
  stateFromStores(obj2.useState(true), 2);
  [tmp54, tmp55] = stateFromStores(obj2.useState(false), 2);
  let tmp56 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  const tmp48 = _asyncToGenerator;
  if (null != stateFromStores2) {
    tmp56 = tmp46;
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
  const tmpResult43 = tmp(tmp2[32]);
  conjurePreviewAddBotPrompt = tmpResult43.useConjurePreviewAddBotPrompt(projectId, guildId);
  const tmp71 = null != conjurePreviewAddBotPrompt && (true === preview_ready && null != previewAppId && !isResolving && availability.modes.length > 0) && conjurePreviewAddBotPrompt.prompt.id !== tmp61;
  if (tmp71) {
    tmp62(conjurePreviewAddBotPrompt.prompt.id);
    tmp52(false);
  }
  const tmp74 = true === preview_ready && null != previewAppId && !isResolving && availability.modes.length > 0 && !tmp51;
  closure_25 = tmp74;
  const tmpResult44 = tmp(tmp2[33]);
  const conjureAgentNeedsPreview = tmpResult44.useConjureAgentNeedsPreview(projectId);
  const tmpResult45 = tmp(tmp2[34]);
  const conjureMoveSettlingState = tmpResult45.useConjureMoveSettlingState(projectId);
  let hasItem = tmp69 && tmp45;
  if (hasItem) {
    let modes = availability.modes;
    hasItem = modes.includes("frame");
  }
  if (hasItem) {
    hasItem = "settling" !== conjureMoveSettlingState;
  }
  let tmp78 = hasItem && tmp74;
  if (tmp78) {
    tmp78 = "frame" === activeMode;
  }
  if (tmp78) {
    tmp78 = null == conjurePreviewAddBotPrompt;
  }
  canAnnotate = tmp78;
  if (hasItem) {
    hasItem = tmp54 || tmp78 || conjureAgentNeedsPreview;
    const tmp79 = tmp54 || tmp78 || conjureAgentNeedsPreview;
  }
  const tmp80 = hasItem && !tmp54;
  if (tmp80) {
    tmp55(true);
  }
  let obj5 = { installScope: install_scope, previewReady: tmp46, integrationInstalled: prop2 };
  prop2 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[35]).previewBotInstallBlocksMode;
  tmp(tmp2[35]);
  if (stateFromStores2 != null) {
    prop2 = stateFromStores2.integration_installed;
  }
  if (prop2 == null) {
    prop2 = null;
  }
  result1 = previewBotInstallBlocksMode(activeMode, obj5);
  const items19 = [conjurePreviewAddBotPrompt, result1, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let obj3;
    let tmp3;
    if (null != conjurePreviewAddBotPrompt) {
      const obj2 = { onAddBot: conjurePreviewAddBotPrompt.onAddBot, loading: conjurePreviewAddBotPrompt.adding || isLoading, agentPrompt: obj3 };
      tmp3 = obj2;
      obj3 = { reason: conjurePreviewAddBotPrompt.prompt.reason, onSkip: conjurePreviewAddBotPrompt.onSkip };
    } else {
      tmp3 = null;
      if (result1) {
        tmp3 = { onAddBot, loading: isLoading };
        const obj = { onAddBot, loading: isLoading };
      }
    }
    return tmp3;
  }, items19);
  const items20 = [conjurePreviewAddBotPrompt, tmp74, , , ];
  let tmp87 = tmp74;
  const useAnimatedStyle = tmp(tmp2[36]).useAnimatedStyle;
  tmp(tmp2[36]);
  if (tmp74) {
    tmp87 = "bot" === activeMode;
  }
  items20[2] = tmp87;
  items20[3] = tmp8;
  items20[4] = bottom;
  [tmp88, tmp89, tmp90, tmp91, tmp92] = items20;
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
  const items21 = [tmp89, tmp90, tmp91, tmp92];
  ConjureChatSceneTsx2.__closure = items21;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp88;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items22 = [closure_25, tmp74, tmp8, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp94, tmp95, tmp96, tmp97] = items22;
  const tmpResult48 = tmp(tmp2[36]);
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
  const items23 = [tmp95, tmp96, tmp97];
  ConjureChatSceneTsx3.__closure = items23;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp94;
  const items24 = [availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4];
  const animatedStyle1 = tmpResult48.useAnimatedStyle(ConjureChatSceneTsx3);
  memo1 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4);
  }, items24);
  const items25 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items25);
  let intl = tmp(tmp2[38]).intl;
  const stringResult = intl.string(tmp4(tmp2[39])["N+VA1J"]);
  c30 = stringResult;
  const items26 = [memo2, availability.modes.length, stringResult, tmp74];
  const memo3 = obj2.useMemo(() => {
    let intl;
    let items2;
    const obj = { id: "chat", label: intl.string(_modDef4246["1HH2p9"]), page: null };
    intl = intl9.intl;
    const items = [obj];
    if (availability.modes.length > 0) {
      const tmp4 = closure_25;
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
      previewTargetLabel = c30;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 1);
    return items;
  }, items26);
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
  const items27 = [memo2, tmp103, stringResult, tmp74, setAppChannel, setFrameSurface, setMode, setView, memo1];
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
      if (closure_25) {
        tmp3 = c30;
      }
      let obj = { prefix: tmp3, renderTrailingIcon: fn, menuLabel: intl.string(_modDef4246.I2ucou), onShowMenu: fn2 };
      fn = undefined;
      if (closure_25) {
        if (closure_31) {
          fn = (color) => {
            const obj = { size: "xs", color };
            return view(guildId(navigation[40]).ChevronSmallDownIcon, obj);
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
              const obj = guildId(navigation[37]);
              const previewTarget = obj.selectPreviewTarget(mode, closure_1_12, closure_1_15, closure_1_17, closure_1_19);
              closure_1_23(false);
            }
          };
          return projectId(navigation[41])(obj);
        };
      }
      tmp = { preview: obj };
      const obj2 = { preview: obj };
    }
    return tmp;
  }, items27);
  if (tmp106) {
    tmp106 = tmp46 !== tmp58;
  }
  if (tmp106) {
    const tmp107 = false === tmp58 && true === preview_ready && null != first;
    if (tmp107) {
      setMode(first);
      tmp52(false);
    }
    tmp59(true === preview_ready);
  }
  const width = tmp4(tmp2[42])().width;
  let obj6 = { items: memo3, pageWidth: width - 2 * onAddBot, onSetActiveIndex: callback1 };
  const tmpResult49 = tmp(tmp2[43]);
  const segmentedControlState = tmpResult49.useSegmentedControlState(obj6);
  if (tmp51) {
    num2 = 0;
  } else {
    num2 = 1;
  }
  activeIndex = segmentedControlState.activeIndex;
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items28 = [num2, activeIndex, setActiveIndex];
  const effect1 = obj2.useEffect(() => {
    if (activeIndex.get() !== num2) {
      setActiveIndex(tmp, false);
    }
  }, items28);
  const items29 = [previewAppId];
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
  ({ publishOptions, publish, indicator, hint, text, pendingChanges } = tmp4(tmp2[46])(projectId, guildId));
  tmp4(tmp2[46])(projectId, guildId);
  closure_35 = tmp4(tmp2[47])(projectId, publish, publishOptions);
  const tmp116 = tmp4(tmp2[48])(stateFromStores);
  canShare = tmp4(tmp2[49])(projectId).canShare;
  const items31 = [availability];
  const tmpResult50 = tmp(tmp2[20]);
  stateFromStores5 = tmpResult50.useStateFromStores(items31, () => {
    const currentUser = availability.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items32 = [activeMode];
  const items33 = [projectId, stateFromStores5];
  const tmpResult51 = tmp(tmp2[20]);
  stateFromStores6 = tmpResult51.useStateFromStores(items32, () => ConjureConnectionStore.isAccessRefused(projectId, stateFromStores5), items33);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items34 = [projectId, projectGuildId];
  callback2 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: view(ConjureSettingsSheetDefault, obj2), key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY };
    obj2 = { projectId, guildId: projectGuildId, isPreview: true };
    showActionSheet(obj);
  }, items34);
  const items35 = [guildId, navigation, tmp6];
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
  }, items35);
  const items36 = [guildId, memo5, stateFromStores];
  callback3 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: view(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo5 };
      showActionSheet(obj);
    }
  }, items36);
  const items37 = [callback3, projectId];
  callback4 = obj2.useCallback(() => {
    const obj = { projectId, onMakeCopy: callback3 };
    return showConjureMoveProjectSheetDefault(obj);
  }, items37);
  const items38 = [projectId];
  callback5 = obj2.useCallback(() => {
    const obj = { projectId };
    return openConjureShareSheetDefault(obj);
  }, items38);
  const items39 = [projectId];
  callback6 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY, content: view(ConjureConnectToolSheetDefault, obj2) };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items39);
  closure_46 = obj2.useRef(false);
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
        const obj6 = { text: intl2.string(projectId(navigation[39]).qqlUiW), icon: closure_0(navigation[57]).UndoIcon };
        const open = projectId(navigation[56]).open;
        const tmp40 = projectId(navigation[56]);
        intl2 = closure_0(navigation[38]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        let c5 = 2;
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
      const intl = closure_0(navigation[38]).intl;
      presentError(intl.string(projectId(navigation[39])["PSdo+w"]));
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
          const open2 = projectId(navigation[56]).open;
          const tmp73 = projectId(navigation[56]);
          const intl3 = closure_0(navigation[38]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[39]).Z4n6LX;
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
        let closure_2 = value;
        if (null != closure_2) {
          const obj12 = closure_0(navigation[59]);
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
  const items40 = [projectId];
  callback7 = useCallback(function() {
    return closure_0(...arguments);
  }, items40);
  const items41 = [callback7, projectId];
  callback8 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: view(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback7 };
    showActionSheet(obj);
  }, items41);
  const tmpResult52 = tmp(tmp2[63]);
  conjureDebugPaneEnabled = tmpResult52.useConjureDebugPaneEnabled();
  const tmpResult53 = tmp(tmp2[64]);
  isConjureMcpUiEnabled = tmpResult53.useIsConjureMcpUiEnabled("ConjureChatScene");
  const items42 = [navigation, projectId];
  callback9 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items42);
  const items43 = [frameSurface];
  const memo6 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface);
  }, items43);
  const tmp131 = setAppChannel(tmp4(tmp2[66])(previewAppId, memo6));
  closure_52 = tmp131;
  const items44 = [previewAppId];
  callback10 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items44);
  const tmpResult54 = tmp(tmp2[68]);
  key = tmpResult54.useRoute().key;
  let tmp133;
  const tmpResult55 = tmp(tmp2[68]);
  if (tmpResult55.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp133 = onExit;
  }
  onExit = tmp133;
  const items45 = [tmp133, navigation];
  callback11 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items45);
  const items46 = [callback11, projectId];
  callback12 = obj2.useCallback(() => {
    closeConnection(projectId);
    callback11();
  }, items46);
  const items47 = [tmp19];
  const items48 = [projectId];
  const tmpResult56 = tmp(tmp2[20]);
  stateFromStores7 = tmpResult56.useStateFromStores(items47, () => ConjureProjectStore.isProjectDeleting(projectId), items48);
  const items49 = [stateFromStores7, callback12, projectId, tmp6, navigation];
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
      callback12();
    }
  }, items49);
  let obj7 = {
    projectId,
    home: tmp139,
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
  tmp139 = null;
  const tmp4Result = tmp4(tmp2[69]);
  if (!tmp6) {
    tmp139 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp142 };
  const modes2 = availability.modes;
  tmp142 = null;
  const tmp4Result7 = tmp4(tmp2[70]);
  if (modes2.includes("widget")) {
    tmp142 = null;
    if ("unavailable-authorization-revoked" !== availability.profileState) {
      tmp142 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result7(obj8);
  preview = tmp4Result1Result;
  const tmpResult57 = tmp(tmp2[71]);
  conjureRemoveTarget = tmpResult57.useConjureRemoveTarget(projectId);
  const tmpResult58 = tmp(tmp2[72]);
  const conjureAdminUnpublishLookup = tmpResult58.useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[50]);
    return obj.hideActionSheet(guildId(navigation[73]).CONJURE_CHAT_MORE_SHEET_KEY);
  }, []);
  const items50 = [stateFromStores6, canShare, conjureDebugPaneEnabled, tmp78, guildId, callback6, callback9, callback8, callback4, callback2, callback5, callback10, isConjureMcpUiEnabled, tmp131, tmp4Result1Result, stateFromStores, conjureRemoveTarget];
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
      tmp18 = closure_18;
      tmp20 = ConjureChatMoreSheetDefault;
      if (!stateFromStores6) {
        tmp2 = callback2;
      }
      tmp4 = undefined;
      if (canShare) {
        tmp4 = callback5;
      }
      tmp6 = undefined;
      if (closure_52) {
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
  }, items50);
  if (projectName == null) {
    let intl2 = tmp(tmp2[38]).intl;
    if (!projectExists) {
      if (!tmp24) {
        let uk6jhJ;
        if (tmp43 !== projectId) {
          uk6jhJ = tmp4(tmp2[39]).G1WwgK;
        }
        projectName = tmp148(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[39]).uk6jhJ;
  }
  let tmp151 = null;
  if (null != tmp133) {
    let obj9 = { onExit: tmp133 };
    tmp151 = view(result1, obj9);
  }
  const items51 = [tmp151, ];
  let obj10 = { onBack: callback11, showBorder: tmp156, title: view(tmp4Result9, { project: tmp158, title: projectName, onPressIcon: callback2, draft: pendingChanges }), actions: tmp149Result };
  tmp156 = !tmp69;
  const tmp4Result8 = tmp4(tmp2[74]);
  if (true === preview_ready && null != previewAppId && !isResolving && availability.modes.length > 0) {
    tmp156 = !projectExists;
  }
  if (!tmp156) {
    tmp156 = stateFromStores6;
  }
  tmp158 = null;
  tmp4Result9 = tmp4(tmp2[75]);
  if (projectExists) {
    tmp158 = null;
    if (!stateFromStores6) {
      tmp158 = stateFromStores;
    }
  }
  tmp149Result = null;
  if (projectExists) {
    let tmp154Result = null;
    if (null != stateFromStores) {
      tmp154Result = null;
      if (tmp116) {
        tmp154Result = null;
        if (setFrameSurface(stateFromStores)) {
          let obj11 = { IconComponent: tmp(tmp2[77]).PaperPlusIcon, onPress: callback3, accessibilityLabel: intl3.string(tmp4(tmp2[39]).XWgAfc) };
          const tmp4Result10 = tmp4(tmp2[76]);
          intl3 = tmp(tmp2[38]).intl;
          tmp154Result = tmp154(tmp4Result10, obj11);
        }
      }
    }
    const items52 = [tmp154Result, , ];
    let tmp154Result8 = null;
    if (null != publish) {
      let obj12 = {
        IconComponent: tmp(tmp2[78]).UploadIcon,
        onPress() {
              return closure_35("header");
            },
        disabled: "publishing" === indicator,
        dimmed: null == indicator,
        accessibilityLabel: text,
        accessibilityHint: hint,
        badge: tmp154Result7,
        badgeSize: result2
      };
      tmp154Result7 = undefined;
      const tmp4Result11 = tmp4(tmp2[76]);
      if (null != indicator) {
        let obj13 = { indicator };
        tmp154Result7 = tmp154(tmp4(tmp2[79]), obj13);
      }
      result2 = undefined;
      if (null != indicator) {
        const tmpResult59 = tmp(tmp2[79]);
        result2 = tmpResult59.conjurePublishBadgeSize(indicator);
      }
      tmp154Result8 = tmp154(tmp4Result11, obj12);
    }
    let obj14 = { children: items52 };
    items52[1] = tmp154Result8;
    let obj15 = { IconComponent: tmp(tmp2[80]).MoreHorizontalIcon, onPress: callback13, accessibilityLabel: intl4.string(tmp(tmp2[38]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[76]);
    intl4 = tmp(tmp2[38]).intl;
    items52[2] = view(tmp4Result12, obj15);
    tmp149Result = tmp149(tmp150, obj14);
  }
  const obj16 = { children: items51 };
  items51[1] = view(tmp4Result8, obj10);
  const tmp149Result4 = c20(setView, obj16);
  let routeFocused;
  const tmpResult60 = tmp(tmp2[68]);
  const isFocused = tmpResult60.useIsFocused();
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_61 = tmp171;
  const items53 = [true === routeFocused && isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    if (closure_61) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items53);
  const items54 = [guildId, projectId, tmp6];
  const effect6 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items54);
  if (!projectExists) {
    if (tmp43 !== projectId) {
      const obj17 = { style: tmp7.contentBare, children: items55 };
      items55 = [view(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp149Result4, ];
      const obj18 = { style: items56, children: tmp154Result9 };
      items56 = [, ];
      ({ content: arr65[0], centered: arr65[1] } = tmp7);
      if (tmp24) {
        tmp154Result9 = tmp154(stateFromStores1, {});
      } else {
        const obj19 = { style: tmp7.listError, children: items57 };
        const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[39]).G1WwgK) };
        const Text = tmp(tmp2[82]).Text;
        intl5 = tmp(tmp2[38]).intl;
        items57 = [view(Text, obj20), , ];
        const obj21 = { variant: "body-md/normal", color: "text-muted", children: intl6.string(tmp4(tmp2[39]).fINulo) };
        const Text2 = tmp(tmp2[82]).Text;
        intl6 = tmp(tmp2[38]).intl;
        items57[1] = view(Text2, obj21);
        const obj22 = {
          variant: "secondary",
          size: "sm",
          text: intl7.string(tmp4(tmp2[39])["WFJ/vb"]),
          onPress() {
                  let missingConjureProjectNow;
                  const obj = ConjureActionCreators;
                  if (closure_3) {
                    missingConjureProjectNow = obj.fetchMissingConjureProjectNow(projectId);
                  } else {
                    missingConjureProjectNow = obj.listProjects(guildId);
                  }
                  return missingConjureProjectNow;
                }
        };
        const Button = tmp(tmp2[83]).Button;
        intl7 = tmp(tmp2[38]).intl;
        items57[2] = view(Button, obj22);
        tmp154Result9 = tmp149(tmp183, obj19);
      }
      items55[2] = view(stateFromStores3, obj18);
      tmp149Result5 = tmp149(tmp183, obj17);
    }
    return tmp149Result5;
  }
  if (!stateFromStores6) {
    let tmp149Result6;
    if (projectExists) {
      const obj23 = { style: items58, children: items59 };
      items58 = [tmp7.contentBare, animatedStyle];
      const View = tmp4(tmp2[36]).View;
      items59 = [view(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp149Result4, , ];
      let tmp154Result10 = null;
      if (true === preview_ready && null != previewAppId && !isResolving && availability.modes.length > 0) {
        const obj24 = { style: tmp7.segments, children: view(tmp4(tmp2[84]), obj25) };
        obj25 = { state: segmentedControlState, extras: memo4 };
        tmp154Result10 = tmp154(stateFromStores3, obj24);
      }
      items59[2] = tmp154Result10;
      let tmp154Result11 = null;
      const obj26 = { style: tmp7.panes, children: items60 };
      if (hasItem) {
        tmp154Result11 = null;
        if (null != previewAppId) {
          const obj27 = { style: tmp78 ? tmp7.pane : tmp7.paneBackstage, pointerEvents: str7, accessibilityElementsHidden: !tmp78, importantForAccessibility: str8, children: view(tmp(tmp2[85]).PreviewFrame, obj28) };
          str7 = "none";
          if (tmp78) {
            str7 = "auto";
          }
          str8 = "no-hide-descendants";
          if (tmp78) {
            str8 = "auto";
          }
          obj28 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: tmp78, moved: "settled" === conjureMoveSettlingState };
          tmp154Result11 = tmp154(tmp179, obj27);
        }
      }
      items60 = [tmp154Result11, , ];
      let tmp154Result12 = null;
      if (tmp74) {
        tmp154Result12 = null;
        if (null != previewAppId) {
          tmp154Result12 = null;
          if (!tmp78) {
            const obj29 = { style: tmp7.pane, children: view(tmp4(tmp2[85]), obj30) };
            obj30 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp45, botInstall: memo, moveSettling: conjureMoveSettlingState };
            tmp154Result12 = tmp154(tmp179, obj29);
          }
        }
      }
      items60[1] = tmp154Result12;
      const items61 = [tmp7.chatPane, , ];
      let paneHidden = tmp74;
      const View2 = tmp4(tmp2[36]).View;
      if (tmp74) {
        paneHidden = tmp7.paneHidden;
      }
      items61[1] = paneHidden;
      items61[2] = animatedStyle1;
      const obj31 = { style: items61, children: view(Provider, obj32) };
      obj32 = { value: publishOptions, children: view(Provider2, obj33) };
      Provider = tmp(tmp2[86]).ConjurePublishActionContext.Provider;
      obj33 = { value: projectId, children: view(tmp4(tmp2[88]), obj34) };
      Provider2 = tmp(tmp2[87]).ConjureFileMentionProjectContext.Provider;
      obj34 = { projectId, transcriptTopInset: tmp11, onRestoreVersion: callback7, hidden: tmp74 };
      items60[2] = view(View2, obj31);
      items59[3] = c20(stateFromStores3, obj26);
      tmp149Result6 = tmp149(View, obj23);
    }
    tmp149Result5 = tmp149Result6;
  }
  const obj35 = { style: tmp7.contentBare, children: items62 };
  items62 = [view(tmp4(tmp2[81]), { absolute: true, mix: true }), tmp149Result4, ];
  const obj36 = { style: items63, children: view(stateFromStores3, obj37) };
  items63 = [, ];
  ({ content: arr63[0], centered: arr63[1] } = tmp7);
  obj37 = { style: tmp7.listError, children: view(Text3, obj38) };
  obj38 = { variant: "heading-lg/semibold", color: "text-default", children: intl8.string(tmp4(tmp2[39]).Y2sGrh) };
  Text3 = tmp(tmp2[82]).Text;
  intl8 = tmp(tmp2[38]).intl;
  items62[2] = view(stateFromStores3, obj36);
  tmp149Result6 = tmp149(stateFromStores3, obj35);
};
