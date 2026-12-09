// Module ID: 13775
// Function ID: 13776
// Name: ChannelTabRoutes
// Dependencies: [1071, 5044, 1072, 5239, 1113, 2876, 4340, 2908, 3432, 1100, 5226, 2]
// Exports: getChannelTabPage, getChannelTabPageName, getFriendsTabLocation, getTabLocationForPath, isSameTabLocation

// Module 13775 (ChannelTabRoutes)
import RouteConstants from "RouteConstants" /* 1072 */;
import _mod1100 from "module_1100" /* 1100 */;
import intl2 from "intl" /* 1113 */;
import _modDef2876 from "module_2876" /* 2876 */;
import _modDef2908 from "module_2908" /* 2908 */;
import _modDef3432 from "module_3432" /* 3432 */;
import _modDef4340 from "module_4340" /* 4340 */;
import RouteUtils from "RouteUtils" /* 5239 */;
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5044 */;
import size from "module_2" /* 2 */;

let Routes;
let c3;
let tmp;
const matchPathCompat = tmp(5226);
function getRouteTabForLocation(location) {
  let pathname;
  let search;
  let stringResult;
  ({ pathname, search } = location);
  if (search === undefined) {
    search = "";
  }
  let str = location.hash;
  if (str === undefined) {
    str = "";
  }
  if (pathname !== Routes.APP) {
    const _HermesInternal2 = HermesInternal;
    if (!pathname.startsWith("" + tmp.APP + "/")) {
      const _HermesInternal = HermesInternal;
      const combined = "" + pathname + search + str;
      const obj = _mod1100;
      const pathname2 = obj.parsePath(combined).pathname;
      let str2 = "";
      if (undefined !== pathname2) {
        str2 = pathname2;
      }
      const obj2 = { path: path3 };
      const tmp3Result = matchPathCompat;
      const matchPathResult = tmp3Result.matchPath(str2, obj2);
      if (null != matchPathResult) {
        let obj6;
        let tmp12;
        if (isStaticChannelRoute(matchPathResult.params.page)) {
          obj3 = { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
          obj6 = obj3;
        }
        const page = obj6.page;
        if ("other" !== page) {
          const obj4 = { kind: "route", routePath: combined, routeLabel: stringResult };
          stringResult = undefined;
          if (obj3[page] != null) {
            stringResult = tmp13();
          }
          if (stringResult == null) {
            const intl = tmp3(1113).intl;
            stringResult = intl.string(tmp3(1113).t["/7xJCF"]);
          }
          tmp12 = obj4;
        } else {
          tmp12 = null;
          matchPathCompat;
        }
        return tmp12;
      }
      const found = items.find((path) => {
        let startsWithResult;
        path = path.path;
        if (true === path.exact) {
          startsWithResult = str === path;
        } else {
          startsWithResult = str === path;
          const obj = str;
          if (!startsWithResult) {
            const _HermesInternal = HermesInternal;
            startsWithResult = obj.startsWith("" + path + "/");
          }
        }
        return startsWithResult;
      });
      let str3;
      if (found != null) {
        str3 = found.page;
      }
      if (str3 == null) {
        str3 = "other";
      }
      obj6 = { page: str3, guildId: null };
    }
  }
  return null;
}
({ ME: c3, Routes } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const NOTIFICATIONS_INBOX = RouteConstants.NOTIFICATIONS_INBOX;
const CHANNEL = Routes.CHANNEL;
const RouteParam = RouteUtils.RouteParam;
const guildIdResult = RouteParam.guildId();
const RouteParam2 = RouteUtils.RouteParam;
let path = CHANNEL(guildIdResult, RouteParam2.channelId(), ":messageId?");
const CHANNEL2 = Routes.CHANNEL;
const RouteParam3 = RouteUtils.RouteParam;
const path2 = CHANNEL2(RouteParam3.guildId());
const CHANNEL3 = Routes.CHANNEL;
const RouteParam4 = RouteUtils.RouteParam;
const path3 = CHANNEL3(RouteParam4.guildId(), ":page");
let obj = { page: "friends", path: Routes.FRIENDS, exact: true };
const items = [obj, { page: "collectibles_shop", path: Routes.COLLECTIBLES_SHOP }, { page: "quests", path: Routes.QUEST_HOME }, { page: "nitro", path: Routes.APPLICATION_STORE }, { page: "discover", path: Routes.GLOBAL_DISCOVERY }, { page: "discover", path: Routes.GUILD_DISCOVERY }, { page: "message_requests", path: Routes.MESSAGE_REQUESTS }, { page: "icymi", path: Routes.ICYMI }, { page: "library", path: Routes.APPLICATION_LIBRARY }, { page: "family_center", path: Routes.FAMILY_CENTER }, { page: "my_projects", path: Routes.CONJURE }, ];
let obj2 = { page: "notifications", path: Routes.CHANNEL(NOTIFICATIONS_INBOX), exact: true };
items[11] = obj2;
let obj3 = {
  friends() {
    const intl = intl2.intl;
    return intl.string(intl2.t.TdEu5X);
  },
  collectibles_shop() {
    const intl = intl2.intl;
    return intl.string(intl2.t.pWG4ze);
  },
  quests() {
    const intl = intl2.intl;
    return intl.string(intl2.t.JALI2K);
  },
  nitro() {
    const intl = intl2.intl;
    return intl.string(intl2.t.Ipxkog);
  },
  discover() {
    const intl = intl2.intl;
    return intl.string(intl2.t["4nEZLk"]);
  },
  message_requests() {
    const intl = intl2.intl;
    return intl.string(intl2.t.e7GWjQ);
  },
  icymi() {
    const intl = intl2.intl;
    return intl.string(intl2.t["jnXV/V"]);
  },
  library() {
    const intl = intl2.intl;
    return intl.string(intl2.t.cw57ar);
  },
  family_center() {
    const intl = intl2.intl;
    return intl.string(_modDef2876.RZqaJn);
  },
  my_projects() {
    const intl = intl2.intl;
    return intl.string(_modDef4340.FVmAxT);
  },
  notifications() {
    const intl = intl2.intl;
    return intl.string(intl2.t.HcoRu0);
  }
};
obj3[StaticChannelRoute.CONJURE] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef4340.uk6jhJ);
};
obj3[StaticChannelRoute.CONJURE_PROJECT] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef4340.uk6jhJ);
};
obj3[StaticChannelRoute.ROLE_SUBSCRIPTIONS] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t["KzCF/6"]);
};
obj3[StaticChannelRoute.GAME_SHOP] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.vyaWs7);
};
obj3[StaticChannelRoute.GUILD_SHOP] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.al5EXL);
};
obj3[StaticChannelRoute.MEMBER_APPLICATIONS] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.oclz3Z);
};
obj3[StaticChannelRoute.MEMBER_SAFETY] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.oclz3Z);
};
obj3[StaticChannelRoute.GUILD_HOME] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.VbpLyU);
};
obj3[StaticChannelRoute.CHANNEL_BROWSER] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.et6wav);
};
obj3[StaticChannelRoute.CUSTOMIZE_COMMUNITY] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.h9mGOP);
};
obj3[StaticChannelRoute.GUILD_BOOSTS] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef2908.yv3DJJ);
};
obj3[StaticChannelRoute.GAME_SERVERS] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef3432.vCzwM7);
};
obj3[StaticChannelRoute.GUILD_OFFICIAL_MESSAGES] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t.xHEzFh);
};
obj3[StaticChannelRoute.GUILD_SPACE] = () => {
  const intl = intl2.intl;
  return intl.string(intl2.t["04IVMq"]);
};
const result = size.fileFinishedImporting("modules/tabs/ChannelTabRoutes.tsx");

export function getChannelTabPage(routePath) {
  const obj = _mod1100;
  const pathname = obj.parsePath(routePath).pathname;
  let str = "";
  if (undefined !== pathname) {
    str = pathname;
  }
  const obj2 = { path: path3 };
  const tmpResult = matchPathCompat;
  const matchPathResult = tmpResult.matchPath(str, obj2);
  if (null != matchPathResult) {
    if (isStaticChannelRoute(matchPathResult.params.page)) {
      return { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
    }
  }
  const found = items.find((path) => {
    let startsWithResult;
    path = path.path;
    if (true === path.exact) {
      startsWithResult = str === path;
    } else {
      startsWithResult = str === path;
      const obj = str;
      if (!startsWithResult) {
        const _HermesInternal = HermesInternal;
        startsWithResult = obj.startsWith("" + path + "/");
      }
    }
    return startsWithResult;
  });
  let page;
  if (found != null) {
    page = found.page;
  }
  if (page == null) {
    page = "other";
  }
  return { page, guildId: null };
}
export function getChannelTabPageName(routePath) {
  let str2;
  let obj = _mod1100;
  const pathname = obj.parsePath(routePath).pathname;
  let str = "";
  if (undefined !== pathname) {
    str = pathname;
  }
  const obj2 = { path: path3 };
  const tmpResult = matchPathCompat;
  const matchPathResult = tmpResult.matchPath(str, obj2);
  if (null != matchPathResult) {
    const page = { page: str2, guildId: null }.page;
    if ("friends" !== page) {
      if ("quests" !== page) {
        if ("nitro" !== page) {
          if ("collectibles_shop" === page) {
            return "shop";
          } else if (StaticChannelRoute.CONJURE === page) {
            return "conjure";
          } else {
            return "other";
          }
        }
      }
    }
    return page;
  }
  const found = items.find((path) => {
    let startsWithResult;
    path = path.path;
    if (true === path.exact) {
      startsWithResult = str === path;
    } else {
      startsWithResult = str === path;
      const obj = str;
      if (!startsWithResult) {
        const _HermesInternal = HermesInternal;
        startsWithResult = obj.startsWith("" + path + "/");
      }
    }
    return startsWithResult;
  });
  str2 = undefined;
  if (found != null) {
    str2 = found.page;
  }
  if (str2 == null) {
    str2 = "other";
  }
}
export function getFriendsTabLocation() {
  let intl;
  const obj = { kind: "route", routePath: Routes.FRIENDS, routeLabel: intl.string(intl2.t.TdEu5X) };
  intl = intl2.intl;
  return obj;
}
export { getRouteTabForLocation };
export function getTabLocationForPath(path) {
  let tmp9;
  const obj = _mod1100;
  const parsePathResult = obj.parsePath(path);
  const pathname = parsePathResult.pathname;
  const obj2 = { pathname, search: parsePathResult.search, hash: parsePathResult.hash };
  const tmp4 = getRouteTabForLocation(obj2);
  if (null != tmp4) {
    return tmp4;
  } else {
    obj3 = { path, exact: true };
    const tmpResult = matchPathCompat;
    const matchPathResult = tmpResult.matchPath(pathname, obj3);
    if (null != matchPathResult) {
      if (!isStaticChannelRoute(matchPathResult.params.channelId)) {
        const params = matchPathResult.params;
        const guildId = params.guildId;
        const obj4 = { kind: "channel", channelId: params.channelId, guildId: tmp9 };
        tmp9 = null;
        if (guildId !== _false) {
          tmp9 = guildId;
        }
        return obj4;
      }
    }
    return null;
  }
}
export function isSameTabLocation(atResult, routeTabForLocation2) {
  let tmp;
  if ("route" === atResult.kind) {
    tmp = "route" === routeTabForLocation2.kind && atResult.routePath === routeTabForLocation2.routePath;
  } else {
    tmp = "channel" === routeTabForLocation2.kind && atResult.channelId === routeTabForLocation2.channelId;
  }
  return tmp;
}
