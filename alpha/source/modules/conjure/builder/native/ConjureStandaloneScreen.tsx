// Module ID: 19622
// Function ID: 19623
// Name: ConjureStandaloneScreen
// Dependencies: [32, 19, 17, 5311, 5262, 5330, 5552, 1071, 21, 5398, 575, 9287, 504, 5555, 19623, 1509, 19632, 1510, 19625, 12714, 5355, 19634, 5791, 9927, 7990, 7051, 1114, 4499, 19925, 19944, 19951, 19952, 19670, 7535, 2]
// Exports: default

// Module 19622 (ConjureStandaloneScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import Link from "Link" /* 1510 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureActivity from "ConjureActivity" /* 5555 */;
import NavigatorHeader2 from "NavigatorHeader" /* 7051 */;
import ConjureActionCreators from "ConjureActionCreators" /* 7990 */;
import PressableNavigatorBackIcon from "PressableNavigatorBackIcon" /* 9287 */;
import ConjureChatSceneDefault from "ConjureChatScene" /* 19623 */;
import conjureStandaloneScenes from "conjureStandaloneScenes" /* 19632 */;
import ConjureAddToServerSceneDefault from "ConjureAddToServerScene" /* 19951 */;
import ConjureDebugSceneDefault from "ConjureDebugScene" /* 19952 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation;

let closure_12;
let map1;
let obj2;
let unpackModuleId;
function ServerBackButton(onPress) {
  onPress = onPress.onPress;
  const obj = { style: closure_14().serverBack, children: unpackModuleId(PressableNavigatorBackIcon.PressableNavigatorBackIcon, { onPress }) };
  return unpackModuleId(View, obj);
}
function GlobalChatScene(projectId) {
  let entryPoint;
  let onExit;
  projectId = projectId.projectId;
  const fallbackGuildId = projectId.fallbackGuildId;
  ({ entryPoint, onExit } = projectId);
  let obj = projectId(504);
  const items = [ConjureProjectStore];
  const items1 = [projectId, fallbackGuildId];
  const guildId = obj.useStateFromStores(items, () => {
    const project = ConjureProjectStore.getProject(projectId);
    let result = null;
    if (null != project) {
      const obj = ConjureActivity;
      result = obj.conjureProjectGuildId(project);
    }
    if (result == null) {
      result = fallbackGuildId;
    }
    return result;
  }, items1);
  return closure_11(fallbackGuildId(19623), { guildId, projectId, entryPoint, onExit });
}
function RoutedProjectOpener(request) {
  request = request.request;
  const sceneProjectId = request.sceneProjectId;
  const handledKeyRef = request.handledKeyRef;
  let obj = request(handledKeyRef[15]);
  navigation = obj.useNavigation();
  const items = [request, sceneProjectId, handledKeyRef, navigation];
  const effect = react.useEffect(() => {
    if (null != request) {
      if (request.key !== handledKeyRef.current) {
        if (navigation.isFocused()) {
          tmp21.current = request.key;
          if (request.projectId !== sceneProjectId) {
            if (null != request.projectId) {
              const routes1 = arr2.getState().routes;
              let name;
              if (routes1[routes1.length - 1] != null) {
                name = tmp9.name;
              }
              if (name === conjureStandaloneScenes.ConjureScreenScenes.CHAT) {
                const dispatch = arr2.dispatch;
                const obj3 = { projectId: null, entryPoint: null };
                ({ projectId: obj2.projectId, entryPoint: obj2.entryPoint } = request);
                const str = Link.StackActions;
                dispatch(str.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj3));
              } else {
                const obj = { projectId: null, entryPoint: null };
                ({ projectId: obj.projectId, entryPoint: obj.entryPoint } = request);
                navigation.push(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj);
              }
            } else {
              const routes = arr2.getState().routes;
              if (routes.some((name) => name.name === request(handledKeyRef[16]).ConjureScreenScenes.PROJECTS)) {
                navigation.popTo(conjureStandaloneScenes.ConjureScreenScenes.PROJECTS);
              } else {
                navigation.push(conjureStandaloneScenes.ConjureScreenScenes.PROJECTS);
              }
            }
          }
        }
      }
    }
  }, items);
  return null;
}
const View = react_native.View;
const Permissions = Constants.Permissions;
({ jsx: unpackModuleId, Fragment: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { serverBack: obj2 };
obj2 = { marginLeft: -nativeDefault.space.PX_16 };
let closure_14 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_15 = createStyles.createStyles((height) => {
  const obj = { serverHeader: obj2, framedHeaderRight: { marginEnd: 0 } };
  return obj;
});
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureStandaloneScreen.tsx");

export default function ConjureStandaloneScreen(guildId) {
  let Navigator;
  let fn;
  let framedHeaderRight;
  let inline;
  let intl;
  let obj8;
  let onClose;
  let projectId;
  let serverHeader;
  guildId = guildId.guildId;
  ({ projectId, onClose, inline } = guildId);
  if (inline === undefined) {
    inline = false;
  }
  const onBack = guildId.onBack;
  let focusRequest = guildId.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  onClose = undefined;
  let closure_5;
  projectId = undefined;
  let stateFromStores;
  let isConjureMobileEnabled;
  let requestId;
  let entryPoint;
  let memo;
  let handledKeyRef;
  let tmp2 = guildId;
  let tmp3 = focusRequest;
  let obj = guildId(focusRequest[15]);
  navigation = obj.useNavigation();
  let obj2 = onClose;
  let items = [navigation];
  if (onClose == null) {
    onClose = onClose.useCallback(() => navigation.goBack(), items);
  }
  const context = obj2.useContext(onBack(tmp3[18]));
  closure_5 = tmp7;
  if (closure_5) {
    projectId = context.projectId;
  }
  let isDuoResult = inline;
  const tmp5Result = onBack(tmp3[19]);
  if (!inline) {
    const tmp2Result = tmp2(tmp3[20]);
    isDuoResult = tmp2Result.isDuo();
  }
  const tmp5ResultResult = tmp5Result({ enabled: isDuoResult });
  const hasFrame = tmp5ResultResult.hasFrame;
  let tmp11 = closure_15(tmp5ResultResult.insets.top + tmp2(tmp3[21]).CONJURE_EDITOR_HEADER_HEIGHT);
  let items1 = [stateFromStores];
  const items2 = [guildId];
  const tmp2Result7 = tmp2(tmp3[12]);
  stateFromStores = tmp2Result7.useStateFromStores(items1, () => GuildStore.getGuild(guildId), items2);
  const tmp2Result8 = tmp2(tmp3[22]);
  const isConjureGuildEnabled = tmp2Result8.useIsConjureGuildEnabled({ guildId, location: "ConjureStandaloneScreen" });
  const tmp2Result9 = tmp2(tmp3[23]);
  isConjureMobileEnabled = tmp2Result9.useIsConjureMobileEnabled(isConjureGuildEnabled, "ConjureStandaloneScreen");
  const items3 = [projectId];
  const items4 = [guildId];
  const tmp2Result10 = tmp2(tmp3[12]);
  const stateFromStoresArray = tmp2Result10.useStateFromStoresArray(items3, () => {
    const selfMember = GuildMemberStore.getSelfMember(guildId);
    let roles;
    if (selfMember != null) {
      roles = selfMember.roles;
    }
    if (roles == null) {
      roles = [];
    }
    return roles;
  }, items4);
  const items5 = [stateFromStores, isConjureMobileEnabled];
  const items6 = [guildId];
  const items7 = [isConjureMobileEnabled, tmp7, guildId, stateFromStoresArray, ];
  const tmp2Result11 = tmp2(tmp3[12]);
  items7[4] = tmp2Result11.useStateFromStores(items5, () => {
    const guild = GuildStore.getGuild(guildId);
    const canResult = null != guild && PermissionStore.can(Permissions.MANAGE_GUILD, guild);
    return canResult;
  }, items6);
  const effect = obj2.useEffect(() => {
    const tmp = isConjureMobileEnabled;
    if (tmp) {
      const obj = ConjureActionCreators;
      if (closure_5) {
        obj.listMyProjects();
      } else {
        obj.listGuildProjects(guildId);
      }
    }
  }, items7);
  const items8 = [stateFromStores, isConjureMobileEnabled, onClose];
  const effect1 = obj2.useEffect(() => {
    const tmp = null == stateFromStores || isConjureMobileEnabled;
    if (!tmp) {
      onClose();
    }
  }, items8);
  requestId = undefined;
  if (context != null) {
    requestId = context.requestId;
  }
  entryPoint = undefined;
  if (context != null) {
    entryPoint = context.entryPoint;
  }
  const items9 = [tmp7, requestId, entryPoint, projectId];
  memo = obj2.useMemo(() => {
    let tmp;
    if (closure_5) {
      let num = requestId;
      if (requestId == null) {
        num = 0;
      }
      tmp = { key: num, projectId, entryPoint };
      const obj = { key: num, projectId, entryPoint };
    }
    return tmp;
  }, items9);
  let key;
  const useRef = obj2.useRef;
  if (memo != null) {
    key = memo.key;
  }
  handledKeyRef = useRef(key);
  let obj3 = {
    ignoreKeyboard: true,
    fullscreen: !tmp7,
    headerStyle: serverHeader,
    headerLeft: fn,
    headerTitle() {
      let intl;
      let tmp = null;
      if (closure_5) {
        const obj = { title: intl.string(_modDef4499.uk6jhJ) };
        const NavigatorHeader = NavigatorHeader2.NavigatorHeader;
        intl = intl2.intl;
        tmp = unpackModuleId(NavigatorHeader, obj);
      }
      return tmp;
    },
    render() {
      let tmp9Result;
      let tmp4 = null;
      const tmp = map1;
      const tmp2 = authStore2;
      if (closure_5) {
        const obj = { request: memo, sceneProjectId: "t", handledKeyRef };
        tmp4 = unpackModuleId(RoutedProjectOpener, obj);
      }
      const children = [tmp4, ];
      if (closure_5) {
        const obj2 = { focusRequest };
        tmp9Result = tmp9(tmp10(19925), obj2);
      } else {
        const obj3 = { guildId };
        tmp9Result = tmp9(tmp10(19944), obj3);
      }
      children[1] = tmp9Result;
      return tmp(tmp2, { children });
    }
  };
  serverHeader = undefined;
  const PROJECTS = tmp2(tmp3[16]).ConjureScreenScenes.PROJECTS;
  if (null == context) {
    serverHeader = tmp11.serverHeader;
  }
  if (null != context) {
    const tmp2Result12 = tmp2(tmp3[25]);
    fn = tmp2Result12.getHeaderBackButton(onClose, true);
  } else if (null != onBack) {
    fn = () => {
      const obj = { onPress: onBack };
      return unpackModuleId(ServerBackButton, obj);
    };
  }
  const obj4 = {
    ignoreKeyboard: true,
    headerShown: false,
    render(arg0) {
      let tmp9Result;
      ({ projectId, entryPoint } = arg0);
      let tmp4 = null;
      const tmp = map1;
      const tmp2 = authStore2;
      if (closure_5) {
        const obj = { request: memo, sceneProjectId: projectId, handledKeyRef };
        tmp4 = unpackModuleId(RoutedProjectOpener, obj);
      }
      const children = [tmp4, ];
      if (closure_5) {
        const obj2 = { projectId, entryPoint, fallbackGuildId: guildId, onExit: onClose };
        tmp9Result = tmp9(GlobalChatScene, obj2);
      } else {
        const obj3 = { guildId, projectId, entryPoint, onExit: onBack };
        tmp9Result = tmp9(ConjureChatSceneDefault, obj3);
      }
      children[1] = tmp9Result;
      return tmp(tmp2, { children });
    }
  };
  const obj5 = {
    ignoreKeyboard: true,
    headerShown: false,
    render(arg0) {
      let items;
      let tmp4 = null;
      const tmp = map1;
      const tmp2 = authStore2;
      if (closure_5) {
        const obj = { request: memo, sceneProjectId: tmp3, handledKeyRef };
        tmp4 = unpackModuleId(RoutedProjectOpener, obj);
      }
      const obj2 = { children: items };
      items = [tmp4, ];
      const obj3 = {};
      const tmp9 = ConjureAddToServerSceneDefault;
      const merged = Object.assign(arg0);
      items[1] = unpackModuleId(tmp9, obj3);
      return tmp(tmp2, obj2);
    }
  };
  const obj6 = {
    headerTitle() {
      let intl;
      const obj = { title: intl.string(onBack(focusRequest[27])["Q4FN+H"]) };
      const NavigatorHeader = guildId(focusRequest[25]).NavigatorHeader;
      intl = guildId(focusRequest[26]).intl;
      return memo(NavigatorHeader, obj);
    },
    render(projectId) {
      let items;
      projectId = projectId.projectId;
      let tmp3 = null;
      const tmp = map1;
      const tmp2 = authStore2;
      if (closure_5) {
        const obj = { request: memo, sceneProjectId: projectId, handledKeyRef };
        tmp3 = unpackModuleId(RoutedProjectOpener, obj);
      }
      const obj2 = { children: items };
      items = [tmp3, unpackModuleId(ConjureDebugSceneDefault, { projectId })];
      return tmp(tmp2, obj2);
    }
  };
  const first = navigation(obj2.useState(() => {
    if (null == projectId) {
      const items = [{ name: conjureStandaloneScenes.ConjureScreenScenes.PROJECTS }];
      const obj2 = { name: conjureStandaloneScenes.ConjureScreenScenes.PROJECTS };
      return items;
    } else {
      const tmp11 = closure_5;
      if (tmp11) {
        entryPoint = undefined;
        if (memo != null) {
          entryPoint = memo.entryPoint;
        }
        let result = entryPoint;
      } else {
        const obj = conjureStandaloneScenes;
        result = obj.takeServerProjectEntryPoint(guildId, tmp);
      }
      const obj3 = { name: conjureStandaloneScenes.ConjureScreenScenes.CHAT, params: obj4 };
      const items1 = [obj3];
      return items1;
    }
  }), 1)[0];
  const obj7 = { value: inline, children: memo(Navigator, obj8) };
  const Provider = tmp2(tmp3[32]).ConjureBuilderInlineContext.Provider;
  obj8 = { screens: { [PROJECTS]: obj3, [tmp2(tmp3[16]).ConjureScreenScenes.CHAT]: obj4, [tmp2(tmp3[16]).ConjureScreenScenes.ADD_TO_SERVER]: obj5, [tmp2(tmp3[16]).ConjureScreenScenes.DEBUG]: obj6 }, initialRouteStack: first, headerRightContainerStyle: framedHeaderRight, headerBackTitle: intl.string(onBack(tmp3[27]).uk6jhJ) };
  framedHeaderRight = undefined;
  Navigator = tmp2(tmp3[33]).Navigator;
  if (hasFrame) {
    framedHeaderRight = tmp11.framedHeaderRight;
  }
  intl = tmp2(tmp3[26]).intl;
  return memo(Provider, obj7);
};
