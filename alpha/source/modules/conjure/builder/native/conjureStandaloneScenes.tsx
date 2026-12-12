// Module ID: 19078
// Function ID: 19079
// Name: conjureStandaloneScenes
// Dependencies: [1071, 5100, 12401, 10839, 2]
// Exports: projectOpener, pushServerProjectScreen, takeServerProjectEntryPoint

// Module 19078 (conjureStandaloneScenes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5100 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10839 */;
import openConjureProject from "openConjureProject" /* 12401 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/builder/native/conjureStandaloneScenes.tsx");

export const ConjureScreenScenes = { PROJECTS: "PROJECTS", CHAT: "CHAT", DEBUG: "DEBUG" };
export function pushServerProjectScreen(guildId, id, project_list) {
  const CHANNELResult = Routes.CHANNEL(guildId, StaticChannelRoute.CONJURE_PROJECT, id);
  if (null != project_list) {
    const result = map.set(CHANNELResult, project_list);
  } else {
    map.delete(CHANNELResult);
  }
  const obj = openConjureProject;
  obj.openConjureProject(guildId, id, { navigationReplace: false });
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
      const obj = openConjureProject;
      obj.openConjureProject(guildId, id);
    }
  };
}
