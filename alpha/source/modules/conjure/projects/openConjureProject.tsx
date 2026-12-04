// Module ID: 12191
// Function ID: 12192
// Name: openConjureProject
// Dependencies: [1071, 5074, 1099, 2]
// Exports: openConjureProject

// Module 12191 (openConjureProject)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import ChannelConstants from "ChannelConstants" /* 5074 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const result = size.fileFinishedImporting("modules/conjure/projects/openConjureProject.tsx");

export function openConjureProject(guildId, id) {
  let CHANNELResult;
  const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
  const transitionTo = router_utils.transitionTo;
  router_utils;
  if (null == id) {
    CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT);
  } else {
    CHANNELResult = Routes.CHANNEL(guildId, CONJURE_PROJECT, id);
  }
  transitionTo(CHANNELResult);
}
