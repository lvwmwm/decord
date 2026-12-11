// Module ID: 12386
// Function ID: 12387
// Name: openConjureProject
// Dependencies: [1071, 5098, 1099, 2]
// Exports: openConjureProject

// Module 12386 (openConjureProject)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ChannelConstants from "ChannelConstants" /* 5098 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting("modules/conjure/projects/openConjureProject.tsx");

export function openConjureProject(guildId, id, arg2) {
  let CHANNELResult;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const navigationReplace = obj.navigationReplace;
  const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
  if (null == id) {
    CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT);
  } else {
    CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT, id);
  }
  if (null == navigationReplace) {
    const obj4 = router_utils;
    obj4.transitionTo(CHANNELResult);
  } else {
    const obj3 = { navigationReplace };
    const obj2 = router_utils;
    obj2.transitionTo(CHANNELResult, obj3);
  }
}
