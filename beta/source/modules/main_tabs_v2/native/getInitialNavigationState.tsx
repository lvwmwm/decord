// Module ID: 5364
// Function ID: 5365
// Name: getInitialNavigationState
// Dependencies: [32, 502, 5223, 5089, 1071, 3, 5365, 5368, 6020, 1099, 5224, 5237, 15874, 2]
// Exports: computeInitialNavigationState, default, getInitialAuthState, selectInitialPrivateChannel, wrapRouteForRootNavigator

// Module 5364 (getInitialNavigationState)
import LoggerDefault from "Logger" /* 3 */;
import router_utils from "router_utils" /* 1099 */;
import matchPathCompat from "matchPathCompat" /* 5224 */;
import RouteUtils from "RouteUtils" /* 5237 */;
import useChatLayout from "useChatLayout" /* 5365 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6020 */;
import HomeDrawerExperiment from "HomeDrawerExperiment" /* 15874 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import DefaultRouteStore from "DefaultRouteStore" /* 5223 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5089 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let routes;

let metroImportAll;
let metroImportDefault;
let tmp2;
const getGuildTransitionRoute = tmp2(5368);
function getInitialGuildState(guildId, channelId, flag, flag2) {
  let items1;
  let items3;
  let items5;
  let items7;
  let obj10;
  let obj13;
  let obj16;
  let obj4;
  let obj6;
  let obj8;
  flag = flag2;
  if (flag2 === undefined) {
    flag = false;
  }
  const obj = useChatLayout;
  const chatLayout = obj.getChatLayout();
  const isChatLockedOpen = chatLayout.isChatLockedOpen;
  const isChatBesideChannelList = chatLayout.isChatBesideChannelList;
  if (channelId == null) {
    channelId = SelectedChannelStore.getChannelId(guildId);
  }
  if (channelId == null) {
    let tmp7;
    if (guildId === metroImportDefault) {
      if (isChatBesideChannelList) {
        const tmp2Result = getGuildTransitionRoute;
        const first = _slicedToArray(tmp2Result.getGuildTransitionRoute(tmp6), 1)[0];
        tmp7 = first;
      }
    }
    channelId = tmp7;
  }
  const tmp10 = flag;
  if (tmp10) {
    if (null != channelId) {
      if (!isChatLockedOpen) {
        let items;
        if (!flag) {
          items = [true, ];
          const obj3 = { name: "tabs", state: obj4 };
          const obj5 = { name: "guilds", params: obj6 };
          obj4 = { routes: items1, index: 0 };
          items1 = [obj5];
          const items2 = [obj3, ];
          const obj7 = { name: "channel", params: obj8 };
          const obj2 = { index: 0, routes: items3 };
          obj6 = { guildId, channelId };
          obj8 = { guildId, channelId };
          items2[1] = obj7;
          const obj9 = { name: "main", state: obj10 };
          items3 = [obj9];
          obj10 = { routes: items2, index: items2.length - 1 };
          items[1] = obj2;
        }
        return items;
      }
    }
  }
  const items4 = [, ];
  const tmp11 = isChatLockedOpen && null != channelId;
  items4[0] = tmp11;
  const obj12 = { name: "tabs", state: obj13 };
  obj13 = { routes: items5, index: 0 };
  items5 = [];
  const obj11 = { index: 0, routes: items7 };
  const obj14 = { name: "guilds", params: { guildId, channelId, drawerOpen: flag } };
  items5[0] = obj14;
  const items6 = [obj12];
  const obj15 = { name: "main", state: obj16 };
  items7 = [obj15];
  obj16 = { routes: items6, index: items6.length - 1 };
  items4[1] = obj11;
  items = items4;
}
function computeInitialNavigationStateWithoutLogging() {
  let CHANNEL;
  let CHANNEL2;
  let RouteParam2;
  let RouteParam4;
  let channelId;
  let guildId;
  let guildIdResult;
  let guildIdResult1;
  let items4;
  if (null != AuthenticationStore.getToken()) {
    let matchPath2Result;
    let flag;
    const obj2 = router_utils;
    const _location = obj2.getHistory().location;
    const obj3 = { path: CHANNEL(guildIdResult, RouteParam2.channelId({ optional: true }), ":messageId?") };
    const matchPath = matchPathCompat.matchPath;
    const pathname = _location.pathname;
    CHANNEL = metroImportAll.CHANNEL;
    matchPathCompat;
    const RouteParam = RouteUtils.RouteParam;
    guildIdResult = RouteParam.guildId();
    RouteParam2 = RouteUtils.RouteParam;
    const matchPathResult = matchPath(pathname, obj3);
    const MobileHomeDrawerExperiment = HomeDrawerExperiment.MobileHomeDrawerExperiment;
    const tmp7 = MobileHomeDrawerExperiment.getConfig({ location: "app-start" }).landOnHome && null == matchPathResult;
    const tmp4 = metroImportAll;
    if (null == matchPathResult) {
      const obj4 = { path: CHANNEL2(guildIdResult1, RouteParam4.channelId({ optional: true }), ":messageId?") };
      const matchPath2 = matchPathCompat.matchPath;
      const lastNonVoiceRoute = DefaultRouteStore.lastNonVoiceRoute;
      CHANNEL2 = tmp4.CHANNEL;
      matchPathCompat;
      const RouteParam3 = tmp(5237).RouteParam;
      guildIdResult1 = RouteParam3.guildId();
      RouteParam4 = tmp(5237).RouteParam;
      matchPath2Result = matchPath2(lastNonVoiceRoute, obj4);
      flag = false;
    } else {
      flag = _location.openChannel;
      if (flag == null) {
        flag = false;
      }
      matchPath2Result = matchPathResult;
    }
    let params;
    if (matchPath2Result != null) {
      params = matchPath2Result.params;
    }
    if (params == null) {
      params = {};
    }
    ({ channelId, guildId } = params);
    if (null == guildId) {
      const items = [{ page: "private-channels" }, ];
      let flag2 = tmp7;
      if (tmp7 === undefined) {
        flag2 = false;
      }
      items[1] = getInitialGuildState(metroImportDefault, undefined, false, flag2)[1];
      return items;
    } else {
      let items2;
      if (!flag) {
        flag = guildId !== metroImportDefault;
      }
      const tmp19 = _slicedToArray(getInitialGuildState(guildId, channelId, flag, tmp7), 2);
      let str2 = "other";
      if (!tmp19[0]) {
        let str3 = "guild-channels";
        if (guildId === metroImportDefault) {
          str3 = "private-channels";
        }
        str2 = str3;
      }
      if ("private-channels" === str2) {
        const items1 = [{ page: str2 }, tmp19[1]];
        items2 = items1;
        const obj5 = { page: str2 };
      } else {
        items2 = [{ page: str2, guildId }, tmp19[1]];
        const obj6 = { page: str2, guildId };
      }
      return items2;
    }
  } else {
    const items3 = [{ page: "other" }, ];
    const obj = { routes: items4, index: 0 };
    items4 = [{ name: "auth" }];
    items3[1] = obj;
    return items3;
  }
}
({ ME: metroImportDefault, Routes: metroImportAll } = Constants);
const tmp3 = new LoggerDefault("getInitialNavigationState");
const logger = tmp3;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/getInitialNavigationState.tsx");

export default function getInitialNavigationState(arr) {
  const tmp = computeInitialNavigationStateWithoutLogging()[1];
  let closure_0 = tmp;
  if (null != arr) {
    const item = arr.forEach((item) => {
      routes = routes.routes;
      return routes.push(item);
    });
  }
  return tmp;
};
export function wrapRouteForRootNavigator(items) {
  const obj = { name: "main", state: obj2 };
  items = [obj];
  return items;
}
export function getInitialAuthState() {
  let items;
  const obj = { routes: items, index: 0 };
  items = [{ name: "auth" }];
  return obj;
}
export { getInitialGuildState };
export function selectInitialPrivateChannel(arg0, channelId) {
  let isChatBesideChannelList = arg0 === metroImportDefault && null != channelId;
  if (isChatBesideChannelList) {
    const obj = useChatLayout;
    isChatBesideChannelList = obj.getChatLayout().isChatBesideChannelList;
  }
  if (isChatBesideChannelList) {
    isChatBesideChannelList = SelectedChannelStore.getChannelId(tmp) !== channelId;
  }
  if (isChatBesideChannelList) {
    const obj3 = { guildId: metroImportDefault, channelId, opensChannel: false };
    const obj2 = SelectedChannelActionCreatorsDefault;
    const channel = obj2.selectChannel(obj3);
  }
}
export function computeInitialNavigationState() {
  const tmp = computeInitialNavigationStateWithoutLogging();
  logger.log("Initial State:", tmp);
  return tmp;
}
