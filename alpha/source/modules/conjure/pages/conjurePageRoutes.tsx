// Module ID: 5556
// Function ID: 5557
// Name: conjurePageRoutes
// Dependencies: [1071, 5256, 5557, 5570, 2]
// Exports: conjureAppProjectId, conjureAppRoute, conjureOpenProjectId, conjurePageProjectId, conjurePageRoute, conjureServerHomeRoute, conjureServerProjectRoute, isConjureAppPath, isConjurePagePath

// Module 5556 (conjurePageRoutes)
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import matchPathCompat from "matchPathCompat" /* 5557 */;
import RouteUtils from "RouteUtils" /* 5570 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const items = [Routes.CONJURE, Routes.CONJURE_PROJECT(":projectId")];
const CONJURE_APPResult = Routes.CONJURE_APP(":projectId");
const hasOwnProperty = CONJURE_APPResult;
const CHANNEL = Routes.CHANNEL;
const RouteParam = RouteUtils.RouteParam;
const CHANNELResult = CHANNEL(RouteParam.guildId(), StaticChannelRoute.CONJURE_PROJECT, ":projectId");
const metroRequire = CHANNELResult;
const result = size.fileFinishedImporting("modules/conjure/pages/conjurePageRoutes.tsx");

export const CONJURE_PAGE_PATHS = items;
export const CONJURE_APP_PATH = CONJURE_APPResult;
export function conjurePageRoute(arg0) {
  let CONJURE;
  if (null == arg0) {
    CONJURE = Routes.CONJURE;
  } else {
    CONJURE = Routes.CONJURE_PROJECT(arg0);
  }
  return CONJURE;
}
export function conjureAppRoute(arg0) {
  return Routes.CONJURE_APP(arg0);
}
export function isConjurePagePath(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path: items, exact: true };
  return null != obj.matchPath(pathname, obj2);
}
export function isConjureAppPath(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path: hasOwnProperty, exact: true };
  return null != obj.matchPath(pathname, obj2);
}
export const CONJURE_SERVER_PROJECT_PATH = CHANNELResult;
export function conjureServerProjectRoute(result, arg1) {
  return Routes.CHANNEL(result, StaticChannelRoute.CONJURE_PROJECT, arg1);
}
export function conjureServerHomeRoute(arg0) {
  return Routes.CHANNEL(arg0, StaticChannelRoute.CONJURE);
}
export function conjurePageProjectId(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path: Routes.CONJURE_PROJECT(":projectId"), exact: true };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
export function conjureAppProjectId(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path: hasOwnProperty, exact: true };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
export function conjureOpenProjectId(pathname) {
  const obj = matchPathCompat;
  const obj2 = { path: hasOwnProperty, exact: true };
  const matchPathResult = obj.matchPath(pathname, obj2);
  let projectId;
  if (matchPathResult != null) {
    projectId = matchPathResult.params.projectId;
  }
  if (projectId == null) {
    projectId = null;
  }
  if (projectId == null) {
    const obj3 = { path: Routes.CONJURE_PROJECT(":projectId"), exact: true };
    const matchPath = matchPathCompat.matchPath;
    matchPathCompat;
    const matchPathResult1 = matchPath(pathname, obj3);
    let projectId1;
    if (matchPathResult1 != null) {
      projectId1 = matchPathResult1.params.projectId;
    }
    if (projectId1 == null) {
      projectId1 = null;
    }
    projectId = projectId1;
  }
  if (projectId == null) {
    const obj4 = { path: metroRequire, exact: true };
    const tmpResult2 = matchPathCompat;
    const matchPathResult2 = tmpResult2.matchPath(pathname, obj4);
    let projectId2;
    if (matchPathResult2 != null) {
      projectId2 = matchPathResult2.params.projectId;
    }
    projectId = projectId2;
  }
  if (projectId == null) {
    projectId = null;
  }
  return projectId;
}
