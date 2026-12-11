// Module ID: 19030
// Function ID: 19031
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 1389, 2124, 7858, 7817, 5425, 7825, 5437, 21, 5242, 575, 1506, 19031, 1634, 19032, 1648, 1712, 504, 19033, 7813, 10817, 7667, 19034, 15177, 19036, 19037, 5440, 19038, 5953, 1113, 4381, 5426, 19039, 10828, 10837, 1659, 19040, 12938, 19042, 1500, 9281, 7887, 7843, 19043, 19048, 13888, 19078, 5671, 19079, 10815, 19139, 13897, 19145, 17219, 19149, 5952, 19151, 19152, 19154, 19168, 19169, 7828, 14699, 14706, 1507, 19170, 19171, 12527, 19174, 19175, 19184, 19185, 19186, 10813, 10133, 19187, 7908, 10613, 5762, 5776, 19188, 19189, 10839, 19101, 19212, 5418, 5417, 6890, 2]
// Exports: default

// Module 19030 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import RootNavigationRef from "RootNavigationRef" /* 5418 */;
import ConjureProjectStore2 from "ConjureProjectStore" /* 5425 */;
import FramesConstants from "FramesConstants" /* 5437 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 6890 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7813 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7828 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7887 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10815 */;
import ConjureRemix from "ConjureRemix" /* 10817 */;
import openConjureShareSheetDefault from "openConjureShareSheet" /* 13897 */;
import restartFrames from "restartFrames" /* 14706 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19037 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19040 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 19079 */;
import showConjureMoveProjectSheetDefault from "showConjureMoveProjectSheet" /* 19139 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 19145 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 19154 */;
import ConjureChatMoreSheet from "ConjureChatMoreSheet" /* 19175 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7858 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7817 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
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
  const obj = { content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, segments: { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER }, panes: { flex: 1, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneHidden: { display: "none" }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom });
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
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
  let items66;
  let items67;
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
  let tmp140;
  let tmp143;
  let tmp15;
  let tmp150Result;
  let tmp150Result5;
  let tmp155Result7;
  let tmp155Result9;
  let tmp157;
  let tmp159;
  let tmp16;
  let tmp17;
  let tmp45;
  let tmp4Result9;
  let tmp52;
  let tmp53;
  let tmp55;
  let tmp56;
  let tmp59;
  let tmp60;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp93;
  let tmp94;
  let tmp95;
  let tmp96;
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
  const tmpResult41 = tmp(tmp2[26]);
  const conjurePreviewModeRequests = tmpResult41.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult42 = tmp(tmp2[27]);
  const conjureTraceRequests = tmpResult42.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp45, c20] = stateFromStores(obj2.useState(null), 2);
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
  const tmp47 = null != previewAppId && null != tmp4(tmp2[29])(previewAppId);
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
        return { value: "IconComponent", done: "IconComponent" };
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
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        navigation = 3;
        throw tmp16;
      }
    }
  }), items20);
  [tmp52, tmp53] = stateFromStores(obj2.useState(true), 2);
  c22 = tmp53;
  stateFromStores(obj2.useState(true), 2);
  [tmp55, tmp56] = stateFromStores(obj2.useState(false), 2);
  let tmp57 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  const tmp49 = _asyncToGenerator;
  if (null != stateFromStores2) {
    tmp57 = tmp48;
  }
  [tmp59, tmp60] = stateFromStores(useState(tmp57), 2);
  stateFromStores(useState(tmp57), 2);
  const tmp9Result8 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp9Result8[0] !== projectId) {
    tmp9Result8[1](projectId);
    tmp53(true);
    tmp56(false);
    tmp60(null);
  }
  let tmp66 = 0 === availability.modes.length;
  if (tmp66) {
    let tmp67 = "automod" === stateFromStores5;
    if (!tmp67) {
      let tmp68 = null == stateFromStores5;
      if (tmp68) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[34]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp68 = true === hasItem;
      }
      tmp67 = tmp68;
    }
    tmp66 = tmp67;
  }
  closure_23 = tmp70;
  const tmp71 = true === preview_ready && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp66);
  closure_24 = tmp72;
  const tmpResult43 = tmp(tmp2[35]);
  const conjureAgentNeedsPreview = tmpResult43.useConjureAgentNeedsPreview(projectId);
  const tmpResult44 = tmp(tmp2[36]);
  const conjureMoveSettlingState = tmpResult44.useConjureMoveSettlingState(projectId);
  const tmp75 = tmp4(tmp2[30])(stateFromStores, stateFromStores2, activeMode);
  closure_25 = tmp75;
  let hasItem1 = tmp71 && tmp47;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp75;
  }
  canAnnotate = tmp77;
  if (hasItem1) {
    const tmp78 = tmp55 || hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode || conjureAgentNeedsPreview;
    hasItem1 = tmp78;
  }
  const tmp79 = hasItem1 && !tmp55;
  if (tmp79) {
    tmp56(true);
  }
  let obj5 = { installScope: install_scope, previewReady: tmp48, integrationInstalled: prop3 };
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
  c27 = result;
  const items21 = [tmp75, result, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c27) {
      tmp = { onAddBot, loading: isLoading || closure_25 };
      const obj = { onAddBot, loading: isLoading || closure_25 };
    }
    return tmp;
  }, items21);
  const items22 = [closure_25, tmp72, , , ];
  let tmp86 = tmp72;
  const useAnimatedStyle = tmp(tmp2[38]).useAnimatedStyle;
  tmp(tmp2[38]);
  if (tmp71 && !tmp52) {
    tmp86 = "bot" === activeMode;
  }
  items22[2] = tmp86;
  items22[3] = tmp8;
  items22[4] = bottom;
  [tmp87, tmp88, tmp89, tmp90, tmp91] = items22;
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
  const items23 = [tmp88, tmp89, tmp90, tmp91];
  ConjureChatSceneTsx2.__closure = items23;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp87;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items24 = [canAnnotate, tmp72, tmp8, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp93, tmp94, tmp95, tmp96] = items24;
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
  const items25 = [tmp94, tmp95, tmp96];
  ConjureChatSceneTsx3.__closure = items25;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp93;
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
  let intl = tmp(tmp2[32]).intl;
  const stringResult = intl.string(tmp4(tmp2[33])["N+VA1J"]);
  c30 = stringResult;
  const items28 = [memo2, tmp70, stringResult, tmp72];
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
  let tmp102 = null != memo2;
  const callback1 = obj2.useCallback((arg0) => {
    metroImportDefault.dismiss();
    _undefined(0 === arg0);
  }, []);
  if (tmp102) {
    let num = 1;
    tmp102 = memo1.length > 1;
  }
  closure_31 = tmp102;
  const items29 = [memo2, tmp102, stringResult, tmp72, setAppChannel, setFrameSurface, setMode, setView, memo1];
  let first = availability.modes[0];
  let tmp105 = null != stateFromStores2;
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
            return setView(guildId(navigation[40]).ChevronSmallDownIcon, obj);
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
              const obj = guildId(navigation[39]);
              const previewTarget = obj.selectPreviewTarget(mode, closure_1_12, closure_1_15, closure_1_17, closure_1_19);
              closure_1_22(false);
            }
          };
          return projectId(navigation[41])(obj);
        };
      }
      tmp = { preview: obj };
      const obj2 = { preview: obj };
    }
    return tmp;
  }, items29);
  if (tmp105) {
    tmp105 = tmp48 !== tmp59;
  }
  if (tmp105) {
    let tmp106 = false === tmp59 && tmp48;
    if (tmp106) {
      tmp106 = null != first || tmp66;
    }
    if (tmp106) {
      if (null != first) {
        setMode(first);
      }
      tmp53(false);
    }
    tmp60(true === preview_ready);
  }
  const width = tmp4(tmp2[42])().width;
  let obj6 = { items: memo3, pageWidth: width - 2 * closure_23, onSetActiveIndex: callback1 };
  const tmpResult48 = tmp(tmp2[43]);
  const segmentedControlState = tmpResult48.useSegmentedControlState(obj6);
  if (tmp52) {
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
        const obj = guildId(navigation[44]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items31);
  const items32 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[45])(previewAppId)) : undefined, items32);
  ({ publishOptions, publish, indicator, hint, text, pendingChanges } = tmp4(tmp2[46])(projectId, guildId));
  tmp4(tmp2[46])(projectId, guildId);
  closure_35 = tmp4(tmp2[47])(projectId, publish, publishOptions);
  const tmp116 = tmp4(tmp2[48])(stateFromStores);
  canShare = tmp4(tmp2[49])(projectId).canShare;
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
        closure_1_2.push(guildId(navigation[28]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        const obj = guildId(navigation[28]);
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
  _require = tmp49(function*(arg0, value) {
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
        return { value: "IconComponent", done: "IconComponent" };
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
            return { value: "format", done: null };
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
              const obj6 = { text: intl2.string(projectId(navigation[33]).qqlUiW), icon: closure_0(navigation[56]).UndoIcon };
              const open = projectId(navigation[31]).open;
              const tmp40 = projectId(navigation[31]);
              intl2 = closure_0(navigation[32]).intl;
              open("CONJURE_VERSION_RESTORING", obj6);
              c5 = 2;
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
              closure_2 = value;
              if (null != closure_2) {
                const obj12 = closure_0(navigation[58]);
                obj12.presentError(closure_2);
              }
            }
            c5 = 0;
            ref.current = false;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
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
  const tmpResult51 = tmp(tmp2[62]);
  conjureDebugPaneEnabled = tmpResult51.useConjureDebugPaneEnabled();
  const tmpResult52 = tmp(tmp2[63]);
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
  const tmp132 = view(tmp4(tmp2[65])(previewAppId, memo6));
  closure_53 = tmp132;
  const items46 = [previewAppId];
  callback10 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items46);
  const tmpResult53 = tmp(tmp2[67]);
  key = tmpResult53.useRoute().key;
  let tmp134;
  const tmpResult54 = tmp(tmp2[67]);
  if (tmpResult54.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp134 = onExit;
  }
  onExit = tmp134;
  const items47 = [tmp134, navigation];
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
    home: tmp140,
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
  tmp140 = null;
  const tmp4Result = tmp4(tmp2[68]);
  if (!tmp6) {
    tmp140 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp143 };
  const modes2 = availability.modes;
  tmp143 = null;
  const tmp4Result7 = tmp4(tmp2[69]);
  if (modes2.includes("widget")) {
    tmp143 = null;
    if ("available" === availability.profileState) {
      tmp143 = widgetApplicationId;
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
  const items52 = [stateFromStores7, canShare, conjureDebugPaneEnabled, tmp77, guildId, callback6, callback9, callback8, callback4, callback2, callback5, callback10, isConjureMcpUiEnabled, tmp132, tmp4Result1Result, stateFromStores, conjureRemoveTarget];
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
    let intl2 = tmp(tmp2[32]).intl;
    if (!projectExists) {
      if (!tmp24) {
        let uk6jhJ;
        if (tmp45 !== projectId) {
          uk6jhJ = tmp4(tmp2[33]).G1WwgK;
        }
        projectName = tmp149(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[33]).uk6jhJ;
  }
  let tmp152 = null;
  if (null != tmp134) {
    let obj9 = { onExit: tmp134 };
    tmp152 = setView(memo1, obj9);
  }
  const items53 = [tmp152, ];
  let obj10 = { onBack: callback11, showBorder: tmp157, title: setView(tmp4Result9, { project: tmp159, title: projectName, onPressIcon: callback2, draft: pendingChanges }), actions: tmp150Result };
  tmp157 = !tmp71;
  const tmp4Result8 = tmp4(tmp2[73]);
  if (tmp71) {
    tmp157 = !projectExists;
  }
  if (!tmp157) {
    tmp157 = stateFromStores7;
  }
  tmp159 = null;
  tmp4Result9 = tmp4(tmp2[74]);
  if (projectExists) {
    tmp159 = null;
    if (!stateFromStores7) {
      tmp159 = stateFromStores;
    }
  }
  tmp150Result = null;
  if (projectExists) {
    let tmp155Result = null;
    if (null != stateFromStores) {
      tmp155Result = null;
      if (tmp116) {
        tmp155Result = null;
        if (appChannel(stateFromStores)) {
          let obj11 = { IconComponent: tmp(tmp2[76]).PaperPlusIcon, onPress: callback3, accessibilityLabel: intl3.string(tmp4(tmp2[33]).XWgAfc) };
          const tmp4Result10 = tmp4(tmp2[75]);
          intl3 = tmp(tmp2[32]).intl;
          tmp155Result = tmp155(tmp4Result10, obj11);
        }
      }
    }
    const items54 = [tmp155Result, , ];
    let tmp155Result8 = null;
    if (null != publish) {
      let obj12 = {
        IconComponent: tmp(tmp2[77]).UploadIcon,
        onPress() {
              return closure_35("header");
            },
        disabled: "publishing" === indicator,
        dimmed: null == indicator,
        accessibilityLabel: text,
        accessibilityHint: hint,
        badge: tmp155Result7,
        badgeSize: result1
      };
      tmp155Result7 = undefined;
      const tmp4Result11 = tmp4(tmp2[75]);
      if (null != indicator) {
        let obj13 = { indicator };
        tmp155Result7 = tmp155(tmp4(tmp2[78]), obj13);
      }
      result1 = undefined;
      if (null != indicator) {
        const tmpResult58 = tmp(tmp2[78]);
        result1 = tmpResult58.conjurePublishBadgeSize(indicator);
      }
      tmp155Result8 = tmp155(tmp4Result11, obj12);
    }
    let obj14 = { children: items54 };
    items54[1] = tmp155Result8;
    let obj15 = { IconComponent: tmp(tmp2[79]).MoreHorizontalIcon, onPress: callback13, accessibilityLabel: intl4.string(tmp(tmp2[32]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[75]);
    intl4 = tmp(tmp2[32]).intl;
    items54[2] = setView(tmp4Result12, obj15);
    tmp150Result = tmp150(tmp151, obj14);
  }
  const obj16 = { children: items53 };
  items53[1] = setView(tmp4Result8, obj10);
  const tmp150Result4 = onAddBot(c20, obj16);
  const tmpResult59 = tmp(tmp2[67]);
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
  closure_64 = tmp174;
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
    if (tmp45 !== projectId) {
      if (!stateFromStores7) {
        const obj17 = { style: tmp7.contentBare, children: items59 };
        items59 = [setView(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp150Result4, ];
        const obj18 = { style: items60, children: tmp155Result9 };
        items60 = [, ];
        ({ content: arr62[0], centered: arr62[1] } = tmp7);
        if (tmp24) {
          tmp155Result9 = tmp155(stateFromStores1, {});
        } else {
          const obj19 = { style: tmp7.listError, children: items61 };
          const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: intl5.string(tmp4(tmp2[33]).G1WwgK) };
          const Text = tmp(tmp2[81]).Text;
          intl5 = tmp(tmp2[32]).intl;
          items61 = [setView(Text, obj20), , ];
          const obj21 = { variant: "body-md/normal", color: "text-muted", children: intl6.string(tmp4(tmp2[33]).fINulo) };
          const Text2 = tmp(tmp2[81]).Text;
          intl6 = tmp(tmp2[32]).intl;
          items61[1] = setView(Text2, obj21);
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
          items61[2] = setView(Button, obj22);
          tmp155Result9 = tmp150(tmp177, obj19);
        }
        items59[2] = setView(stateFromStores3, obj18);
        tmp150Result5 = tmp150(tmp177, obj17);
      }
      return tmp150Result5;
    }
  }
  if (!stateFromStores7) {
    let tmp150Result6;
    if (projectExists) {
      const obj23 = { style: items62, children: items63 };
      items62 = [tmp7.contentBare, animatedStyle];
      const View = tmp4(tmp2[38]).View;
      items63 = [setView(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp150Result4, , ];
      let tmp155Result10 = null;
      if (tmp71) {
        const obj24 = { style: tmp7.segments, children: setView(tmp4(tmp2[83]), obj25) };
        obj25 = { state: segmentedControlState, extras: memo4 };
        tmp155Result10 = tmp155(stateFromStores3, obj24);
      }
      items63[2] = tmp155Result10;
      let tmp155Result11 = null;
      const obj26 = { style: tmp7.panes, children: items64 };
      if (hasItem1) {
        tmp155Result11 = null;
        if (null != previewAppId) {
          const obj27 = { style: hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode ? tmp7.pane : tmp7.paneBackstage, pointerEvents: str8, accessibilityElementsHidden: !(hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode), importantForAccessibility: str9, children: setView(tmp(tmp2[84]).PreviewFrame, obj28) };
          str8 = "none";
          if (hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode) {
            str8 = "auto";
          }
          str9 = "no-hide-descendants";
          if (hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode) {
            str9 = "auto";
          }
          obj28 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode, moved: "settled" === conjureMoveSettlingState };
          tmp155Result11 = tmp155(tmp183, obj27);
        }
      }
      items64 = [tmp155Result11, , ];
      let tmp155Result12 = null;
      if (tmp71 && !tmp52) {
        tmp155Result12 = null;
        if (null != previewAppId) {
          tmp155Result12 = null;
          if (!(hasItem1 && (tmp71 && !tmp52) && "frame" === activeMode)) {
            const obj29 = { style: tmp7.pane, children: setView(tmp4(tmp2[84]), obj30) };
            obj30 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp47, botInstall: memo, waitingForPreviewBot: tmp75, moveSettling: conjureMoveSettlingState };
            tmp155Result12 = tmp155(tmp183, obj29);
          }
        }
      }
      items64[1] = tmp155Result12;
      const items65 = [tmp7.chatPane, , ];
      let paneHidden = tmp72;
      const View2 = tmp4(tmp2[38]).View;
      if (tmp71 && !tmp52) {
        paneHidden = tmp7.paneHidden;
      }
      items65[1] = paneHidden;
      items65[2] = animatedStyle1;
      const obj31 = { style: items65, children: setView(Provider, obj32) };
      obj32 = { value: publishOptions, children: setView(Provider2, obj33) };
      Provider = tmp(tmp2[85]).ConjurePublishActionContext.Provider;
      obj33 = { value: projectId, children: setView(tmp4(tmp2[87]), obj34) };
      Provider2 = tmp(tmp2[86]).ConjureFileMentionProjectContext.Provider;
      obj34 = { projectId, transcriptTopInset: tmp11, onRestoreVersion: callback7, hidden: tmp71 && !tmp52 };
      items64[2] = setView(View2, obj31);
      items63[3] = onAddBot(stateFromStores3, obj26);
      tmp150Result6 = tmp150(View, obj23);
    }
    tmp150Result5 = tmp150Result6;
  }
  const obj35 = { style: tmp7.contentBare, children: items66 };
  items66 = [setView(tmp4(tmp2[80]), { absolute: true, mix: true }), tmp150Result4, ];
  const obj36 = { style: items67, children: setView(stateFromStores3, obj37) };
  items67 = [, ];
  ({ content: arr69[0], centered: arr69[1] } = tmp7);
  obj37 = { style: tmp7.listError, children: setView(Text3, obj38) };
  obj38 = { variant: "heading-lg/semibold", color: "text-default", children: intl8.string(tmp4(tmp2[33]).Y2sGrh) };
  Text3 = tmp(tmp2[81]).Text;
  intl8 = tmp(tmp2[32]).intl;
  items66[2] = setView(stateFromStores3, obj36);
  tmp150Result6 = tmp150(stateFromStores3, obj35);
};
