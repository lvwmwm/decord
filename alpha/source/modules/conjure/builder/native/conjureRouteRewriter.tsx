// Module ID: 14440
// Function ID: 14441
// Name: conjureRouteRewriter
// Dependencies: [1071, 5042, 5237, 5224, 2]
// Exports: default

// Module 14440 (conjureRouteRewriter)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5042 */;
import matchPathCompat from "matchPathCompat" /* 5224 */;
import RouteUtils from "RouteUtils" /* 5237 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CHANNEL = Routes.CHANNEL;
const RouteParam = RouteUtils.RouteParam;
const path = CHANNEL(RouteParam.guildId(), StaticChannelRoute.CONJURE, ":projectId?");
const result = size.fileFinishedImporting("modules/conjure/builder/native/conjureRouteRewriter.tsx");

export default function conjureRouteRewriter(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path, exact: true };
  const matchPathResult = obj.matchPath(pathname.pathname, obj2);
  if (null == matchPathResult) {
    return null;
  } else {
    const params = matchPathResult.params;
    const obj3 = { path: Routes.CHANNEL(params.guildId, StaticChannelRoute.CONJURE_PROJECT, params.projectId), state: pathname.state };
    return obj3;
  }
};
