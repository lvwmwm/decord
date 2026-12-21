// Module ID: 14171
// Function ID: 14172
// Name: ChannelTabRoutes
// Dependencies: [1071, 5157, 1072, 5471, 1114, 2870, 4434, 2902, 3490, 1101, 5458, 5171, 2]
// Exports: getChannelTabPage, getChannelTabPageName, getFriendsTabLocation, getTabLocationForPath, isSameTabLocation

// Module 14171 (ChannelTabRoutes)
import RouteConstants from "RouteConstants" /* 1072 */;
import _mod1101 from "module_1101" /* 1101 */;
import intl2 from "intl" /* 1114 */;
import _modDef2870 from "module_2870" /* 2870 */;
import _modDef2902 from "module_2902" /* 2902 */;
import _modDef3490 from "module_3490" /* 3490 */;
import _modDef4434 from "module_4434" /* 4434 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import RouteUtils from "RouteUtils" /* 5471 */;
import Constants from "Constants" /* 1071 */;
import ChannelConstants from "ChannelConstants" /* 5157 */;
import size from "module_2" /* 2 */;

let Routes;
let c3;
let tmp;
const matchPathCompat = tmp(5458);
function getRouteTabForLocation(location) {
  let identity;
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
      const obj = _mod1101;
      const pathname2 = obj.parsePath(combined).pathname;
      let str2 = "";
      if (undefined !== pathname2) {
        str2 = pathname2;
      }
      const obj2 = { path: path3 };
      const tmp3Result = matchPathCompat;
      const matchPathResult = tmp3Result.matchPath(str2, obj2);
      if (null != matchPathResult) {
        let obj8;
        if (isStaticChannelRoute(matchPathResult.params.page)) {
          obj3 = { page: matchPathResult.params.page, guildId: matchPathResult.params.guildId };
          obj8 = obj3;
        }
        const page = obj8.page;
        if ("other" === page) {
          const obj4 = { path: path2 };
          const tmp11 = path2;
          const tmp3Result4 = matchPathCompat;
          if (null != tmp3Result4.matchPath(pathname, obj4)) {
            const obj5 = { path: tmp11, exact: true };
            const tmp3Result5 = matchPathCompat;
            const matchPathResult1 = tmp3Result5.matchPath(pathname, obj5);
            let pseudoGuild;
            if (null != matchPathResult1) {
              const tmp3Result6 = PseudoGuildLookup;
              pseudoGuild = tmp3Result6.getPseudoGuild(matchPathResult1.params.guildId);
            }
            let tmp16 = null;
            if (null != pseudoGuild) {
              tmp16 = null;
              if (!pseudoGuild.navigation.remembersSelection) {
                const obj6 = { kind: "route", routePath: combined, routeLabel: identity.getDisplayName() };
                identity = pseudoGuild.identity;
                tmp16 = obj6;
              }
            }
            return tmp16;
          }
        }
        const obj7 = { kind: "route", routePath: combined, routeLabel: stringResult };
        stringResult = undefined;
        if (obj3[page] != null) {
          stringResult = tmp12();
        }
        if (stringResult == null) {
          const intl = tmp3(1114).intl;
          stringResult = intl.string(tmp3(1114).t["/7xJCF"]);
        }
        return obj7;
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
      obj8 = { page: str3, guildId: null };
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
    return intl.string(_modDef2870.RZqaJn);
  },
  my_projects() {
    const intl = intl2.intl;
    return intl.string(_modDef4434.uk6jhJ);
  },
  notifications() {
    const intl = intl2.intl;
    return intl.string(intl2.t.HcoRu0);
  }
};
obj3[StaticChannelRoute.CONJURE] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef4434.uk6jhJ);
};
obj3[StaticChannelRoute.CONJURE_PROJECT] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef4434.uk6jhJ);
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
  return intl.string(_modDef2902.yv3DJJ);
};
obj3[StaticChannelRoute.GAME_SERVERS] = () => {
  const intl = intl2.intl;
  return intl.string(_modDef3490.vCzwM7);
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
  const obj = _mod1101;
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
  let obj = _mod1101;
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
  const obj = _mod1101;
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
