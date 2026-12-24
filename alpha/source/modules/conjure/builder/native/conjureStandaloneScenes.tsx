// Module ID: 19512
// Function ID: 19513
// Name: conjureStandaloneScenes
// Dependencies: [1071, 5256, 5543, 5544, 11268, 11269, 2]
// Exports: projectOpener, pushServerProjectScreen, takeServerProjectEntryPoint

// Module 19512 (conjureStandaloneScenes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import openConjureProject2 from "openConjureProject" /* 11268 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = { PROJECTS: "PROJECTS", CHAT: "CHAT", DEBUG: "DEBUG", ADD_TO_SERVER: "ADD_TO_SERVER" };
export function pushServerProjectScreen(guildId, id, project_list) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  let tmp6 = "project_list" === project_list;
  if (tmp6) {
    const coerceChannelRoute = NavigationRouteUtils.coerceChannelRoute;
    NavigationRouteUtils;
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    let currentRoute;
    if (rootNavigationRef != null) {
      currentRoute = rootNavigationRef.getCurrentRoute();
    }
    const coerceChannelRouteResult = coerceChannelRoute(currentRoute);
    let prop;
    if (coerceChannelRouteResult != null) {
      prop = coerceChannelRouteResult.params.conjureListFromChannels;
    }
    tmp6 = prop;
  }
  let obj2;
  const openConjureProject = openConjureProject2.openConjureProject;
  openConjureProject2;
  if (!tmp6) {
    obj2 = { navigationReplace: false };
  }
  openConjureProject(guildId, id, obj2);
}
export function takeServerProjectEntryPoint(guildId, projectId) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, projectId);
  const value = map.get(CHANNELResult);
  map.delete(CHANNELResult);
  return value;
}
export function projectOpener(guildId, arg1) {
  let closure_0 = guildId;
  let closure_1 = arg1;
  return (id, guildId) => {
    if (guildId === guildId) {
      closure_1(id);
    } else if (null == guildId) {
      openConjureHomeScreenDefault(id);
    } else {
      const obj = openConjureProject2;
      obj.openConjureProject(guildId, id);
    }
  };
}
