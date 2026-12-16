// Module ID: 19184
// Function ID: 19185
// Name: ConjureChatScene
// Dependencies: [5, 32, 19, 17, 2125, 7934, 7889, 5489, 7946, 7897, 5501, 21, 5310, 575, 1507, 19185, 1635, 19186, 1649, 1713, 504, 19187, 7884, 10902, 7738, 10929, 19188, 19189, 15289, 19191, 19192, 5504, 19193, 6022, 10908, 7922, 5490, 19194, 10939, 10944, 1660, 19195, 19197, 5842, 5848, 7964, 7919, 19199, 19205, 19206, 5740, 10900, 19303, 1114, 4451, 17344, 19272, 6021, 19269, 19277, 19268, 19307, 19308, 7900, 14807, 14814, 1508, 19309, 19311, 19314, 19332, 19334, 19198, 7985, 19335, 9183, 10698, 5831, 5845, 19355, 19378, 19380, 19383, 19392, 10946, 19242, 19399, 5482, 5481, 6961, 2]
// Exports: default

// Module 19184 (ConjureChatScene)
import nativeDefault from "native" /* 575 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import RootNavigationRef from "RootNavigationRef" /* 5482 */;
import FramesConstants from "FramesConstants" /* 5501 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import spring_spring from "spring/spring" /* 5842 */;
import useNavigatorBackPressHandler from "useNavigatorBackPressHandler" /* 6961 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7884 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import conjureAppInServer from "conjureAppInServer" /* 7922 */;
import ConjurePreviewActionCreators from "ConjurePreviewActionCreators" /* 7964 */;
import ConjureRemixSheet from "ConjureRemixSheet" /* 10900 */;
import ConjureRemix from "ConjureRemix" /* 10902 */;
import openConjureDestination2 from "openConjureDestination" /* 10908 */;
import restartFrames from "restartFrames" /* 14814 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19192 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 19195 */;
import ConjureSettingsSheet from "ConjureSettingsSheet" /* 19206 */;
import ConjureHistorySheet from "ConjureHistorySheet" /* 19268 */;
import ConjureConnectToolSheet from "ConjureConnectToolSheet" /* 19303 */;
import ConjureProjectMoreSheet from "ConjureProjectMoreSheet" /* 19314 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AppStateStore from "AppStateStore" /* 2125 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7934 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7889 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ConjureLastPublishStatusStore from "ConjureLastPublishStatusStore" /* 7946 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;
let _require, c6, navigation, set;

let c10;
let c9;
let closure_17;
let closure_18;
let closure_19;
let metroImportDefault;
let metroRequire;
let tmp2;
const springPresets = tmp2(5848);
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
({ ActivityIndicator: metroRequire, View: metroImportDefault } = react_native);
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ closeConnection: c9, openConjureBuilder: c10 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_17, Fragment: closure_18, jsxs: closure_19 } = Fragment);
let closure_20 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { flex: 1, paddingBottom }, contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 }, listError: { alignItems: "center", gap: nativeDefault.space.PX_12 }, externalAppPanel: { alignItems: "center", gap: nativeDefault.space.PX_12 }, editor: { flex: 1 }, stage: { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 }, card: { flex: 1, borderRadius: nativeDefault.radii.xl, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" }, pane: { flex: 1 }, chatPane: { flex: 1, paddingBottom }, paneBackstage: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ alignItems: "center", gap: nativeDefault.space.PX_12 });
  ({ flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 });
  ({ flex: 1, borderRadius: nativeDefault.radii.xl, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER, overflow: "hidden" });
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_22 = { code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})" };
let closure_23 = { code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})" };
let closure_24 = { code: "(function ConjureChatSceneTsx3(){let[chatShown,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:chatShown?-Math.max(0,keyboardHeight.get()-safeAreaBottom):0}]};})" };
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  let PreviewFrame;
  let Provider;
  let Provider2;
  let Text3;
  let View2;
  let _undefined;
  let _undefined2;
  let bottom;
  let c20;
  let c32;
  let closure_3;
  let entryPoint;
  let frameLaunchParams;
  let has_activity;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isResolving;
  let items51;
  let items57;
  let items58;
  let items59;
  let items60;
  let items61;
  let items62;
  let items63;
  let items64;
  let items65;
  let items66;
  let items67;
  let items68;
  let items69;
  let items70;
  let obj15;
  let obj21;
  let obj23;
  let obj32;
  let obj34;
  let obj38;
  let obj39;
  let obj40;
  let obj41;
  let obj42;
  let obj45;
  let obj46;
  let onExit;
  let previewAppId;
  let projectExists;
  let projectGuildId;
  let projectName;
  let prop;
  let prop1;
  let prop2;
  let prop3;
  let str7;
  let str8;
  let sum;
  let tmp107;
  let tmp108;
  let tmp111;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp117;
  let tmp118;
  let tmp119;
  let tmp12;
  let tmp120;
  let tmp13;
  let tmp132;
  let tmp15;
  let tmp16;
  let tmp164;
  let tmp167;
  let tmp17;
  let tmp176Result;
  let tmp178Result10;
  let tmp18;
  let tmp181;
  let tmp202;
  let tmp206;
  let tmp4Result11;
  let tmp4Result13;
  let tmp53;
  let tmp63;
  let tmp64;
  let tmp67;
  let tmp68;
  let tmp71;
  let tmp72;
  let tmpResult48;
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
  let closure_21;
  let onAddBot;
  let callback1;
  let c24;
  let ref;
  let closure_26;
  let closure_27;
  let canAnnotate;
  let c29;
  let result1;
  let c31;
  c32 = undefined;
  let sharedValue;
  let callback5;
  let memo4;
  let callback8;
  let callback9;
  let closure_38;
  let callback10;
  let callback11;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback12;
  let customId;
  let closure_45;
  let callback13;
  let key;
  onExit = undefined;
  let callback14;
  let callback15;
  let stateFromStores6;
  let preview;
  let conjurePreviewOpenDestination;
  let memo6;
  let closure_55;
  let isFocused;
  let stateFromStores7;
  let closure_58;
  let tmp = guildId;
  let tmp2 = navigation;
  ({ entryPoint, onExit } = guildId);
  let obj = guildId(navigation[14]);
  navigation = obj.useNavigation();
  let obj2 = previewAppId;
  let tmp4 = projectId;
  const context = previewAppId.useContext(projectId(navigation[15]));
  _asyncToGenerator = tmp6;
  let tmp7 = projectId(navigation[16])();
  ({ top, bottom } = tmp7);
  const tmp8 = c20(bottom);
  let tmp9 = projectId(navigation[17])();
  [tmp12, tmp13] = stateFromStores(previewAppId.useState(0), 2);
  const tmp11 = stateFromStores(previewAppId.useState(0), 2);
  const tmp14 = guildId(navigation[18]);
  let items = [onAddBot, , , ];
  const useKeyboardHandler = tmp14.useKeyboardHandler;
  items[1] = guildId(navigation[19]).scheduleOnRN;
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
  const items5 = [frameSurface];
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
  const items7 = [frameSurface];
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
  const items9 = [frameSurface];
  const items10 = [guildId, tmp6];
  const tmpResult34 = tmp(tmp2[20]);
  let tmp25 = tmpResult34.useStateFromStores(items9, () => {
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
  const items13 = [setFrameSurface];
  const items14 = [projectId];
  const tmpResult37 = tmp(tmp2[20]);
  const stateFromStores3 = tmpResult37.useStateFromStores(items13, () => ConjurePublishStatusStore.getPublishStatus(projectId), items14);
  const items15 = [frameSurfaceOptions];
  const items16 = [projectId];
  const tmpResult38 = tmp(tmp2[20]);
  const stateFromStores4 = tmpResult38.useStateFromStores(items15, () => ConjureLastPublishStatusStore.getPublishStatus(projectId), items16);
  const tmpResult39 = tmp(tmp2[25]);
  const fallbackConjurePublishStatus = tmpResult39.resolveFallbackConjurePublishStatus(stateFromStores3, stateFromStores4, stateFromStores, stateFromStores2);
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
  let publishState;
  if (stateFromStores3 != null) {
    publishState = stateFromStores3.publishState;
  }
  if (publishState == null) {
    let publishState1;
    if (stateFromStores4 != null) {
      publishState1 = stateFromStores4.publishState;
    }
    publishState = publishState1;
  }
  if (publishState == null) {
    publishState = null;
  }
  const items17 = [activeMode];
  const items18 = [projectId];
  const tmpResult40 = tmp(tmp2[20]);
  const stateFromStores5 = tmpResult40.useStateFromStores(items17, () => {
    const connState = ConjureConnectionStore.getConnState(projectId);
    return "failed" === connState || "closed" === connState;
  }, items18);
  const tmp43 = tmp4(tmp2[26])(projectId);
  let obj4 = { applicationId: previewAppId, previewApplicationId: previewAppId, declaredActivity: true === has_activity, previewSupportedSurfaces: prop, installScope: install_scope, ownerAuthorizationRevoked: true === prop1, testAppAuthorizationMissing: true === prop2, mainCardOnly: true, previewAppChannels, previewViews: tmp38 };
  has_activity = undefined;
  const useConjurePreviewMode = tmp(tmp2[27]).useConjurePreviewMode;
  tmp(tmp2[27]);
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
  const tmpResult42 = tmp(tmp2[28]);
  const conjurePreviewModeRequests = tmpResult42.useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult43 = tmp(tmp2[29]);
  const conjureTraceRequests = tmpResult43.useConjureTraceRequests(projectId, () => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  });
  [tmp53, c20] = stateFromStores(obj2.useState(null), 2);
  stateFromStores(obj2.useState(null), 2);
  const tmp10Result8 = stateFromStores(obj2.useState(null), 2);
  closure_21 = tmp10Result8[1];
  const items19 = [projectId, tmp6, stateFromStores1];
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
  }, items19);
  const tmp57 = null != previewAppId && null != tmp4(tmp2[31])(previewAppId);
  const tmp58 = true === preview_ready;
  const items20 = [projectId, guildId];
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
            const obj5 = { value, done: true };
            return obj5;
          } else {
            projectId = 1;
            const obj4 = tmp3(navigation[32]);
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
            const open = projectId(navigation[33]).open;
            const tmp7 = projectId(navigation[33]);
            obj2 = tmp3(navigation[32]);
            open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj);
          }
          navigation = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp17) {
        navigation = 3;
        throw tmp17;
      }
    }
  }), items20);
  const items21 = [stateFromStores];
  callback1 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { type: "bot_dm", botUserId: obj2.conjureProductionBotUserId(tmp) };
      const openConjureDestination = openConjureDestination2.openConjureDestination;
      openConjureDestination2;
      obj2 = conjureAppInServer;
      const result = openConjureDestination(obj);
    }
  }, items21);
  [tmp63, tmp64] = stateFromStores(obj2.useState(false), 2);
  c24 = tmp64;
  stateFromStores(obj2.useState(false), 2);
  ref = obj2.useRef(null);
  [tmp67, tmp68] = stateFromStores(obj2.useState(false), 2);
  let tmp69 = null;
  const useState = obj2.useState;
  stateFromStores(obj2.useState(false), 2);
  const tmp59 = _asyncToGenerator;
  if (null != stateFromStores2) {
    tmp69 = tmp58;
  }
  [tmp71, tmp72] = stateFromStores(useState(tmp69), 2);
  stateFromStores(useState(tmp69), 2);
  const tmp10Result12 = stateFromStores(obj2.useState(projectId), 2);
  if (tmp10Result12[0] !== projectId) {
    tmp10Result12[1](projectId);
    tmp64(false);
    tmp68(false);
    tmp72(null);
  }
  let tmp78 = 0 === availability.modes.length;
  if (tmp78) {
    let tmp79 = "automod" === surface;
    if (!tmp79) {
      let tmp80 = null == surface;
      if (tmp80) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(tmp2[36]).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp80 = true === hasItem;
      }
      tmp79 = tmp80;
    }
    tmp78 = tmp79;
  }
  let tmp84 = null == stateFromStores2 && first !== projectId;
  if (!tmp84) {
    tmp84 = tmp58 && null != previewAppId && isResolving;
    const tmp85 = tmp58 && null != previewAppId && isResolving;
  }
  closure_26 = tmp87;
  const tmpResult44 = tmp(tmp2[37]);
  const conjureAgentNeedsPreview = tmpResult44.useConjureAgentNeedsPreview(projectId);
  const tmpResult45 = tmp(tmp2[38]);
  const conjureMoveSettlingState = tmpResult45.useConjureMoveSettlingState(projectId);
  let tmp90 = tmp4(tmp2[32])(stateFromStores, stateFromStores2, activeMode);
  closure_27 = tmp90;
  let hasItem1 = tmp83 && tmp57;
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp90;
  }
  canAnnotate = tmp92;
  if (hasItem1) {
    hasItem1 = tmp67 || tmp92 || conjureAgentNeedsPreview;
  }
  const tmp94 = hasItem1 && !tmp67;
  if (tmp94) {
    tmp68(true);
  }
  const modes2 = availability.modes;
  let hasItem2 = modes2.includes("frame");
  if (!hasItem2) {
    let hasItem3;
    if (stateFromStores != null) {
      const preview_supported_surfaces2 = stateFromStores.preview_supported_surfaces;
      if (preview_supported_surfaces2 != null) {
        hasItem3 = preview_supported_surfaces2.includes(tmp(tmp2[36]).ConjureSupportedSurface.OVERLAY);
      }
    }
    hasItem2 = true === hasItem3;
  }
  let obj5 = { installScope: install_scope, previewReady: tmp58, integrationInstalled: prop3 };
  prop3 = undefined;
  const previewBotInstallBlocksMode = tmp(tmp2[39]).previewBotInstallBlocksMode;
  tmp(tmp2[39]);
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  let result = previewBotInstallBlocksMode(activeMode, obj5);
  c29 = result;
  result1 = null != stateFromStores;
  if (result1) {
    let obj6 = { installScope: install_scope, previewReady: tmp58, publishState, hasFrame: hasItem2, usesPreviewApp: tmpResult48.usesPreviewApp(stateFromStores) };
    const previewBotReleasedForLiveApp = tmp(tmp2[39]).previewBotReleasedForLiveApp;
    tmp(tmp2[39]);
    tmpResult48 = tmp(tmp2[36]);
    result1 = previewBotReleasedForLiveApp(activeMode, obj6);
  }
  let usesPreviewAppResult = result && !result1 && !hasItem2 && null != stateFromStores;
  if (usesPreviewAppResult) {
    const tmpResult49 = tmp(tmp2[36]);
    usesPreviewAppResult = tmpResult49.usesPreviewApp(stateFromStores);
  }
  if (usesPreviewAppResult) {
    const supported_surfaces = stateFromStores.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    usesPreviewAppResult = num > 0;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = null == publishState;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = !stateFromStores5;
  }
  c31 = usesPreviewAppResult;
  const items22 = [tmp90, result, result1, onAddBot, isLoading, usesPreviewAppResult];
  const items23 = [result1, callback1];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c29) {
      tmp = null;
      if (!result1) {
        tmp = null;
        if (!c31) {
          tmp = { onAddBot, loading: isLoading || closure_27 };
          const obj = { onAddBot, loading: isLoading || closure_27 };
        }
      }
    }
    return tmp;
  }, items22);
  const memo1 = obj2.useMemo(() => {
    let tmp = null;
    if (result1) {
      tmp = { onOpenBotDm: callback1 };
      const obj = { onOpenBotDm: callback1 };
    }
    return tmp;
  }, items23);
  [tmp107, tmp108] = stateFromStores(obj2.useState(0), 2);
  stateFromStores(obj2.useState(0), 2);
  const items24 = [callback1, tmp86 || tmp63, , , ];
  let tmp110 = tmp83;
  const useAnimatedStyle = tmp(tmp2[40]).useAnimatedStyle;
  tmp(tmp2[40]);
  if (tmp58 && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp78)) {
    tmp110 = "bot" === activeMode;
  }
  items24[2] = tmp110;
  items24[3] = tmp107;
  items24[4] = tmp9;
  [tmp111, tmp112, tmp113, tmp114, tmp115] = items24;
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
  const items25 = [tmp112, tmp113, tmp114, tmp115];
  ConjureChatSceneTsx2.__closure = items25;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp111;
  const animatedStyle = useAnimatedStyle(ConjureChatSceneTsx2);
  const items26 = [c24, tmp86 || tmp63, tmp9, bottom];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp117, tmp118, tmp119, tmp120] = items26;
  const tmpResult51 = tmp(tmp2[40]);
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
  const items27 = [tmp118, tmp119, tmp120];
  ConjureChatSceneTsx3.__closure = items27;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp117;
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, tmp38];
  const animatedStyle1 = tmpResult51.useAnimatedStyle(ConjureChatSceneTsx3);
  const memo2 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views);
  }, items28);
  const items29 = [activeMode, frameSurface, appChannel, view];
  const memo3 = obj2.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.activePreviewTarget(activeMode, frameSurface, appChannel, view);
  }, items29);
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  const first1 = availability.modes[0];
  let tmp125 = null != stateFromStores2;
  const callback2 = obj2.useCallback((mode) => {
    const obj = conjurePreviewTargets;
    return obj.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView);
  }, items30);
  if (tmp125) {
    tmp125 = tmp58 !== tmp71;
  }
  if (tmp125) {
    let tmp126 = false === tmp71 && tmp58;
    if (tmp126) {
      tmp126 = null != first1 || tmp78;
    }
    if (tmp126) {
      if (null != first1) {
        setMode(first1);
      }
      tmp64(false);
    }
    tmp72(tmp58);
  }
  [tmp132, c32] = stateFromStores(obj2.useState(top + tmp(tmp2[42]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  stateFromStores(obj2.useState(top + tmp(tmp2[42]).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined2(nativeEvent.nativeEvent.layout.height), []);
  if (!(!tmp83 && !tmp84)) {
    sum = top + closure_21;
  }
  let num2 = 0;
  const useSharedValue = tmp(tmp2[40]).useSharedValue;
  tmp(tmp2[40]);
  if (!tmp83 && !tmp84 || tmp63) {
    num2 = 1;
  }
  sharedValue = useSharedValue(num2);
  const items31 = [tmp86 || tmp63, sharedValue];
  const effect1 = obj2.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withSpring = spring_spring.withSpring;
    spring_spring;
    if (closure_26) {
      num = 1;
    }
    const result = set(withSpring(num, springPresets.springStandard));
  }, items31);
  const callback4 = obj2.useCallback(() => {
    _undefined(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  callback5 = obj2.useCallback(() => _undefined(true), []);
  const items32 = [previewAppId];
  const callback6 = obj2.useCallback(() => _undefined(false), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      let obj = ConjurePreviewActionCreators;
      const result = obj.setBuilderPreviewApplicationId(tmp);
      return () => {
        const obj = guildId(navigation[45]);
        return obj.setBuilderPreviewApplicationId(null);
      };
    }
  }, items32);
  const items33 = [previewAppId];
  const effect2 = obj2.useEffect(() => null != previewAppId ? (() => projectId(navigation[46])(previewAppId)) : undefined, items33);
  const tmp143 = tmp4(tmp2[47])(projectId, guildId);
  const tmp144 = tmp4(tmp2[48])(projectId);
  const items34 = [guildId, callback5, projectId];
  const items35 = [guildId, navigation, tmp6];
  const callback7 = obj2.useCallback(() => {
    const obj = ConjureSettingsSheet;
    return obj.openConjureProjectSettings(projectId, guildId, callback5);
  }, items34);
  memo4 = obj2.useMemo(() => {
    let openHere;
    const tmp = closure_3;
    if (tmp) {
      openHere = function openHere(projectId) {
        const obj = { projectId, entryPoint: "remix" };
        closure_1_2.push(guildId(navigation[30]).ConjureScreenScenes.CHAT, obj);
      };
    } else {
      let obj = conjureStandaloneScenes;
      openHere = obj.projectOpener(guildId, (id) => {
        const obj = guildId(navigation[30]);
        return obj.pushServerProjectScreen(closure_1_0, id, "remix");
      });
    }
    return openHere;
  }, items35);
  const items36 = [guildId, memo4, stateFromStores];
  callback8 = obj2.useCallback(() => {
    let obj2;
    if (null != stateFromStores) {
      const obj = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: authStore4(ConjureRemixSheetDefault, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, currentGuildId: guildId, onRemixed: memo4 };
      showActionSheet(obj);
    }
  }, items36);
  const items37 = [projectId];
  callback9 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY, content: authStore4(ConjureConnectToolSheetDefault, obj2) };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items37);
  closure_38 = obj2.useRef(false);
  const useCallback = obj2.useCallback;
  _require = tmp59(function*(arg0, value) {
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
        const obj6 = { text: intl2.string(projectId(navigation[54]).qqlUiW), icon: closure_0(navigation[55]).UndoIcon };
        const open = projectId(navigation[33]).open;
        const tmp40 = projectId(navigation[33]);
        intl2 = closure_0(navigation[53]).intl;
        open("CONJURE_VERSION_RESTORING", obj6);
        let c5 = 2;
        c6 = 4;
        c7 = 1;
        const obj8 = { value: obj7.restoreSourceHistoryEntry(closure_1, closure_0.sha), done: false };
        obj7 = closure_0(navigation[56]);
        return obj8;
      }
    } else if (2 === c6) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === c6) {
      const presentError = closure_0(navigation[57]).presentError;
      const tmp23 = closure_0(navigation[57]);
      const intl = closure_0(navigation[53]).intl;
      presentError(intl.string(projectId(navigation[54])["PSdo+w"]));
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
          const obj11 = { text: formatToPlainString(Z4n6LX, obj13), icon: closure_0(navigation[55]).UndoIcon };
          const open2 = projectId(navigation[33]).open;
          const tmp73 = projectId(navigation[33]);
          const intl3 = closure_0(navigation[53]).intl;
          formatToPlainString = intl3.formatToPlainString;
          obj13 = { title: obj15.versionTitle(closure_0.subject).short };
          Z4n6LX = projectId(navigation[54]).Z4n6LX;
          obj15 = closure_0(navigation[58]);
          open2("CONJURE_VERSION_RESTORED", obj11);
          if (null != c1) {
            c6 = 5;
            c7 = 1;
            const obj14 = { value: obj2.rewindDataAfterVersionRestore(closure_1, c1), done: false };
            obj2 = closure_0(navigation[59]);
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
          const obj12 = closure_0(navigation[57]);
          obj12.presentError(closure_2);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield "IconComponent";
    closure_2 = tmp4;
    let tmp55 = closure_1;
    if (closure_1 === undefined) {
      tmp55 = null;
    }
    c1 = tmp55;
    return "format";
  });
  const items38 = [projectId];
  callback10 = useCallback(function() {
    return closure_0(...arguments);
  }, items38);
  const items39 = [callback10, projectId];
  callback11 = obj2.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY, content: authStore4(ConjureHistorySheetDefault, obj2) };
    obj2 = { projectId, onRestoreVersion: callback10 };
    showActionSheet(obj);
  }, items39);
  const tmpResult53 = tmp(tmp2[61]);
  conjureDebugPaneEnabled = tmpResult53.useConjureDebugPaneEnabled();
  const tmpResult54 = tmp(tmp2[62]);
  isConjureMcpUiEnabled = tmpResult54.useIsConjureMcpUiEnabled("ConjureChatScene");
  const items40 = [navigation, projectId];
  callback12 = obj2.useCallback(() => {
    const obj = { projectId };
    return navigation.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, obj);
  }, items40);
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items41 = [frameSurface, customId];
  const memo5 = obj2.useMemo(() => {
    const obj = conjurePreviewSurface;
    return obj.getConjurePreviewSurface(undefined, frameSurface, customId);
  }, items41);
  const tmp156 = appChannel(tmp4(tmp2[64])(previewAppId, memo5));
  closure_45 = tmp156;
  const items42 = [previewAppId];
  callback13 = obj2.useCallback(() => {
    if (null != previewAppId) {
      const obj = restartFrames;
      obj.restartAppFrames(tmp);
    }
  }, items42);
  const tmpResult55 = tmp(tmp2[66]);
  key = tmpResult55.useRoute().key;
  let tmp158;
  const tmpResult56 = tmp(tmp2[66]);
  if (tmpResult56.useNavigationState((arg0) => {
    const first = arg0.routes[0];
    key = undefined;
    if (first != null) {
      key = first.key;
    }
    return key === key;
  })) {
    tmp158 = onExit;
  }
  onExit = tmp158;
  const items43 = [tmp158, navigation];
  callback14 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      navigation.goBack();
    }
  }, items43);
  const items44 = [callback14, projectId];
  callback15 = obj2.useCallback(() => {
    React4(projectId);
    callback14();
  }, items44);
  const items45 = [tmp20];
  const items46 = [projectId];
  const tmpResult57 = tmp(tmp2[20]);
  stateFromStores6 = tmpResult57.useStateFromStores(items45, () => ConjureProjectStore.isProjectDeleting(projectId), items46);
  const items47 = [stateFromStores6, callback15, projectId, tmp6, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores6;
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
      callback15();
    }
  }, items47);
  let obj7 = {
    projectId,
    home: tmp164,
    isShowing() {
      let tmp3 = null;
      const tmp = isShowingProject;
      const tmp2 = projectId;
      if (closure_3) {
        tmp3 = navigation;
      }
      return tmp(tmp2, tmp3);
    },
    onBack: callback14,
    onClose: callback15
  };
  tmp164 = null;
  const tmp4Result = tmp4(tmp2[67]);
  if (null == context) {
    tmp164 = guildId;
  }
  tmp4Result(obj7);
  let obj8 = { projectId, refreshApplicationId: tmp167 };
  const modes3 = availability.modes;
  tmp167 = null;
  const tmp4Result9 = tmp4(tmp2[68]);
  if (modes3.includes("widget")) {
    tmp167 = null;
    if ("available" === availability.profileState) {
      tmp167 = widgetApplicationId;
    }
  }
  const tmp4Result1Result = tmp4Result9(obj8);
  preview = tmp4Result1Result;
  const effect4 = obj2.useEffect(() => () => {
    const obj = projectId(navigation[50]);
    return obj.hideActionSheet(guildId(navigation[69]).CONJURE_PROJECT_MORE_SHEET_KEY);
  }, []);
  const tmpResult58 = tmp(tmp2[70]);
  conjurePreviewOpenDestination = tmpResult58.useConjurePreviewOpenDestination(stateFromStores, memo3);
  const items48 = [conjurePreviewOpenDestination];
  memo6 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => {
        const obj = guildId(navigation[34]);
        return obj.openConjureDestination(conjurePreviewOpenDestination);
      };
    }
    return fn;
  }, items48);
  const items49 = [conjureDebugPaneEnabled, tmp92, guildId, callback9, callback12, callback11, memo6, callback8, callback13, callback5, isConjureMcpUiEnabled, tmp156, tmp4Result1Result, stateFromStores];
  const callback16 = obj2.useCallback(() => {
    let obj2;
    let tmp15;
    let tmp17;
    let tmp2;
    let tmp7;
    let tmp9;
    if (null != stateFromStores) {
      const obj = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: tmp15(tmp17, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      obj2 = { project: tmp, canAnnotate, guildId, openChat: callback5, onRefresh: tmp2, onOpenChannel: memo6, onHistory: callback11, onMakeCopy: callback8, onDebug: tmp7, onConnectTool: tmp9, preview };
      tmp2 = undefined;
      tmp15 = authStore4;
      tmp17 = ConjureProjectMoreSheetDefault;
      if (closure_45) {
        tmp2 = callback13;
      }
      tmp7 = undefined;
      if (conjureDebugPaneEnabled) {
        tmp7 = callback12;
      }
      tmp9 = undefined;
      if (isConjureMcpUiEnabled) {
        tmp9 = callback9;
      }
      showActionSheet(obj);
    }
  }, items49);
  let tmp174Result = projectName;
  if (projectName == null) {
    let intl = tmp(tmp2[53]).intl;
    if (!projectExists) {
      if (!tmp25) {
        let uk6jhJ;
        if (tmp53 !== projectId) {
          uk6jhJ = tmp4(tmp2[54]).G1WwgK;
        }
        tmp174Result = tmp174(uk6jhJ);
      }
    }
    uk6jhJ = tmp4(tmp2[54]).uk6jhJ;
  }
  closure_55 = tmp175;
  const items50 = [tmp158, tmp63 && !tmp86];
  let obj9 = { onLayout: callback3, children: items51 };
  let obj10 = {
    onBackPress: obj2.useCallback(() => {
      let flag;
      const tmp = closure_55;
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
    }, items50)
  };
  items51 = [setAppChannel(closure_26, obj10), ];
  let obj11 = { onClose: callback14, title: setAppChannel(tmp4Result11, { project: tmp181, title: tmp174Result, onPressIcon: callback7 }), actions: tmp176Result };
  tmp181 = null;
  const tmp4Result10 = tmp4(tmp2[42]);
  tmp4Result11 = tmp4(tmp2[71]);
  if (projectExists) {
    tmp181 = null;
    if (!tmp144) {
      tmp181 = stateFromStores;
    }
  }
  tmp176Result = null;
  if (projectExists) {
    if (projectExists) {
      if (!tmp144) {
        let tmp178Result8;
        if (null == tmp43) {
          tmp178Result8 = null;
        }
        const items52 = [tmp178Result8, ];
        let tmp178Result = null;
        if (null == tmp43) {
          let obj12 = { projectId, button: tmp143 };
          tmp178Result = tmp178(tmp4(tmp2[74]), obj12);
        }
        let obj13 = { children: items52 };
        items52[1] = tmp178Result;
        tmp176Result = tmp176(tmp183, obj13);
      }
    }
    let obj14 = { IconComponent: tmp(tmp2[73]).MoreHorizontalIcon, onPress: callback16, accessibilityLabel: intl2.string(tmp(tmp2[53]).t["UKOtz+"]) };
    const tmp4Result12 = tmp4(tmp2[72]);
    intl2 = tmp(tmp2[53]).intl;
    tmp178Result8 = tmp178(tmp4Result12, obj14);
  }
  items51[1] = setAppChannel(tmp4Result10, obj11);
  const tmp176Result3 = setView(isLoading, obj9);
  let tmp178Result9 = null;
  if (tmp4(tmp2[75])()) {
    tmp178Result9 = tmp178(tmp4(tmp2[76]), { absolute: true, mix: true });
  }
  const tmpResult59 = tmp(tmp2[66]);
  isFocused = tmpResult59.useIsFocused();
  const items53 = [previewAppChannels];
  const tmpResult60 = tmp(tmp2[20]);
  stateFromStores7 = tmpResult60.useStateFromStores(items53, () => "active" === previewAppChannels.getState(), []);
  const items54 = [stateFromStores7, isFocused, projectId];
  const effect5 = obj2.useEffect(() => {
    const tmp = isFocused;
    if (tmp) {
      const tmp2 = stateFromStores7;
      if (tmp2) {
        return authStore(projectId);
      }
    }
  }, items54);
  let routeFocused;
  if (context != null) {
    routeFocused = context.routeFocused;
  }
  closure_58 = tmp193;
  const items55 = [true === routeFocused && isFocused, projectId];
  const effect6 = obj2.useEffect(() => {
    if (closure_58) {
      let obj = ConjureActionCreators;
      const globalChatProject = obj.selectGlobalChatProject(projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.clearGlobalChatProject(projectId);
      };
    }
  }, items55);
  const items56 = [guildId, projectId, tmp6];
  const effect7 = obj2.useEffect(() => {
    if (!closure_3) {
      let obj = ConjureActionCreators;
      const result = obj.setSelectedProjectForGuild(guildId, projectId);
      return () => {
        const obj = guildId(navigation[22]);
        return obj.setSelectedProjectForGuild(closure_1_0, null);
      };
    }
  }, items56);
  if (!projectExists) {
    if (tmp53 !== projectId) {
      if (!tmp144) {
        obj15 = { style: tmp8.contentBare, children: items57 };
        items57 = [tmp178Result9, tmp176Result3, ];
        const obj16 = { style: items58, children: tmp178Result10 };
        items58 = [, ];
        ({ content: arr61[0], centered: arr61[1] } = tmp8);
        if (tmp25) {
          tmp178Result10 = tmp178(stateFromStores1, {});
        } else {
          const obj17 = { style: tmp8.listError, children: items59 };
          const obj18 = { variant: "heading-lg/semibold", color: "text-default", children: intl3.string(tmp4(tmp2[54]).G1WwgK) };
          const Text = tmp(tmp2[77]).Text;
          intl3 = tmp(tmp2[53]).intl;
          items59 = [setAppChannel(Text, obj18), , ];
          const obj19 = { variant: "body-md/normal", color: "text-muted", children: intl4.string(tmp4(tmp2[54]).fINulo) };
          const Text2 = tmp(tmp2[77]).Text;
          intl4 = tmp(tmp2[53]).intl;
          items59[1] = setAppChannel(Text2, obj19);
          const obj20 = {
            variant: "secondary",
            size: "sm",
            text: intl5.string(tmp4(tmp2[54])["WFJ/vb"]),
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
          const Button = tmp(tmp2[78]).Button;
          intl5 = tmp(tmp2[53]).intl;
          items59[2] = setAppChannel(Button, obj20);
          tmp178Result10 = tmp176(tmp177, obj17);
        }
        items57[2] = setAppChannel(isLoading, obj16);
      }
      return setView(isLoading, obj15);
    }
  }
  if (null != tmp43) {
    if (!tmp144) {
      if (projectExists) {
        obj21 = { style: tmp8.contentBare, children: items60 };
        items60 = [tmp178Result9, tmp176Result3, ];
        const obj22 = { style: items61, children: setView(isLoading, obj23) };
        items61 = [, ];
        ({ content: arr64[0], centered: arr64[1] } = tmp8);
        obj23 = { style: tmp8.externalAppPanel, children: items62 };
        const obj24 = { variant: "heading-lg/semibold", color: "text-default", children: tmp43.title };
        items62 = [setAppChannel(tmp(tmp2[77]).Text, obj24), ];
        const obj25 = { variant: "body-md/normal", color: "text-muted", children: tmp43.body };
        items62[1] = setAppChannel(tmp(tmp2[77]).Text, obj25);
        items60[2] = setAppChannel(isLoading, obj22);
      }
      obj15 = obj21;
    }
  }
  if (!tmp144) {
    let obj26;
    if (projectExists) {
      obj26 = { style: tmp8.contentBare, children: items63 };
      items63 = [tmp178Result9, , ];
      const obj27 = { style: items64, children: items65 };
      items64 = [tmp8.editor, animatedStyle];
      items65 = [tmp176Result3, , ];
      let tmp176Result4 = null;
      const View = tmp4(tmp2[40]).View;
      if (!(!tmp83 && !tmp84)) {
        let tmp178Result11 = null;
        const obj28 = { style: tmp8.stage, children: items67 };
        const obj29 = { style: tmp8.card, children: items66 };
        if (tmp84) {
          const obj30 = { style: tmp8.centered, children: setAppChannel(stateFromStores1, {}) };
          tmp178Result11 = tmp178(tmp177, obj30);
        }
        items66 = [tmp178Result11, , ];
        let tmp178Result12 = null;
        if (hasItem1) {
          tmp178Result12 = null;
          if (null != previewAppId) {
            const obj31 = { style: hasItem1 && "frame" === activeMode ? tmp8.pane : tmp8.paneBackstage, pointerEvents: str7, accessibilityElementsHidden: !(hasItem1 && "frame" === activeMode), importantForAccessibility: str8, children: setAppChannel(PreviewFrame, obj32) };
            str7 = "none";
            if (hasItem1 && "frame" === activeMode) {
              str7 = "auto";
            }
            str8 = "no-hide-descendants";
            if (hasItem1 && "frame" === activeMode) {
              str8 = "auto";
            }
            obj32 = { applicationId: previewAppId, projectId, frameSurface, launch: frameLaunchParams, visible: tmp202, moved: "settled" === conjureMoveSettlingState };
            tmp202 = tmp92;
            PreviewFrame = tmp(tmp2[79]).PreviewFrame;
            if (hasItem1 && "frame" === activeMode) {
              tmp202 = !tmp63;
            }
            tmp178Result12 = tmp178(tmp177, obj31);
          }
        }
        items66[1] = tmp178Result12;
        let tmp178Result13 = null;
        if (tmp58 && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp78)) {
          tmp178Result13 = null;
          if (null != previewAppId) {
            tmp178Result13 = null;
            if (!(hasItem1 && "frame" === activeMode)) {
              const obj33 = { style: tmp8.pane, children: setAppChannel(tmp4Result13, obj34) };
              obj34 = { projectId, previewApplicationId: previewAppId, mode: activeMode, availability, frameSurface, frameLaunchParams, widgetApplicationId, frameHostAvailable: tmp57, botInstall: memo, botLive: memo1, waitingForPreviewBot: tmp90, moveSettling: conjureMoveSettlingState };
              tmp4Result13 = tmp4(tmp2[79]);
              if (!tmp90) {
                tmp90 = usesPreviewAppResult;
              }
              tmp178Result13 = tmp178(tmp177, obj33);
            }
          }
        }
        items66[2] = tmp178Result13;
        items67 = [setView(isLoading, obj29), ];
        const obj35 = { projectId, hidden: tmp206, onOpenChat: callback5 };
        tmp206 = tmp87;
        const tmp4Result14 = tmp4(tmp2[80]);
        if (!(!tmp83 && !tmp84 || tmp63)) {
          tmp206 = !isFocused;
        }
        if (!tmp206) {
          tmp206 = !stateFromStores7;
        }
        items67[1] = setAppChannel(tmp4Result14, obj35, projectId);
        tmp176Result4 = tmp176(tmp177, obj28);
      }
      items65[1] = tmp176Result4;
      let tmp178Result14 = null;
      if (!(!tmp83 && !tmp84)) {
        tmp178Result14 = null;
        if (tmp58 && null != previewAppId && !isResolving && (availability.modes.length > 0 || tmp78)) {
          tmp178Result14 = null;
          if (memo2.length > 1) {
            const obj36 = { targets: memo2, activeTarget: memo3, projectName, onSelect: callback2 };
            const tmp4Result15 = tmp4(tmp2[81]);
            if (projectName == null) {
              projectName = "";
            }
            tmp178Result14 = tmp178(tmp4Result15, obj36);
          }
        }
      }
      items65[2] = tmp178Result14;
      items63[1] = setView(View, obj27);
      const obj37 = { projectId, guildId: projectGuildId, progress: sharedValue, open: tmp63, docked: !tmp83 && !tmp84, top: sum, onOpen: callback5, onClose: callback6, onRestingHeightChange: tmp108, bar: setAppChannel(tmp4(tmp2[83]), obj38), children: setAppChannel(View2, obj39) };
      const tmp4Result16 = tmp4(tmp2[82]);
      if (projectGuildId == null) {
        projectGuildId = guildId;
      }
      obj38 = { projectId, onOpenMenu: callback16, onOpenChat: callback4 };
      obj39 = { style: items68, children: setAppChannel(Provider, obj40) };
      items68 = [tmp8.chatPane, animatedStyle1];
      View2 = tmp4(tmp2[40]).View;
      obj40 = { value: tmp143.publishOptions, children: setAppChannel(Provider2, obj41) };
      Provider = tmp(tmp2[84]).ConjurePublishActionContext.Provider;
      obj41 = { value: projectId, children: setAppChannel(tmp4(tmp2[86]), obj42) };
      Provider2 = tmp(tmp2[85]).ConjureFileMentionProjectContext.Provider;
      obj42 = { projectId, transcriptTopInset: tmp12, onRestoreVersion: callback10, hidden: !(!tmp83 && !tmp84 || tmp63), composerRef: ref };
      items63[2] = setAppChannel(tmp4Result16, obj37);
    }
    obj21 = obj26;
  }
  const obj43 = { style: tmp8.contentBare, children: items69 };
  items69 = [tmp178Result9, tmp176Result3, ];
  const obj44 = { style: items70, children: setAppChannel(isLoading, obj45) };
  items70 = [, ];
  ({ content: arr73[0], centered: arr73[1] } = tmp8);
  obj45 = { style: tmp8.listError, children: setAppChannel(Text3, obj46) };
  obj46 = { variant: "heading-lg/semibold", color: "text-default", children: intl6.string(tmp4(tmp2[54]).Y2sGrh) };
  Text3 = tmp(tmp2[77]).Text;
  intl6 = tmp(tmp2[53]).intl;
  items69[2] = setAppChannel(isLoading, obj44);
  obj26 = obj43;
};
