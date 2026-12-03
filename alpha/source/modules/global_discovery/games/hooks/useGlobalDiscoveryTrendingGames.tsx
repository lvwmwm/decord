// Module ID: 18300
// Function ID: 18301
// Name: useGlobalDiscoveryTrendingGames
// Dependencies: [5, 1388, 18301, 1071, 504, 1088, 1286, 572, 18303, 2]
// Exports: default

// Module 18300 (useGlobalDiscoveryTrendingGames)
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import HTTPUtils from "HTTPUtils" /* 1286 */;
import useVisibleTrendingGamesDefault from "useVisibleTrendingGames" /* 18303 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import UserStore from "UserStore" /* 1388 */;
import GlobalDiscoveryGamesStore from "GlobalDiscoveryGamesStore" /* 18301 */;
import get_initialized from "get initialized" /* 504 */;
import size from "module_2" /* 2 */;

let c3, c4;

const Endpoints = Constants.Endpoints;
let obj = {
  getQueryId(arg0) {
    let combined = null;
    if (null != arg0) {
      const _HermesInternal = HermesInternal;
      combined = "global-discovery-games-trending:" + arg0;
    }
    return combined;
  },
  staleAfter: 6 * DurationsDefault.Seconds.HOUR,
  failureStaleAfter: 5 * DurationsDefault.Seconds.MINUTE,
  get() {
    return GlobalDiscoveryGamesStore.getTrendingGames();
  },
  load() {
    return closure_3(...arguments);
  }
};
const createFetchStore = get_initialized.createFetchStore;
let closure_3 = _asyncToGenerator(async (arg0, value) => {
  let closure_0 = arg0;
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp3 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      let body;
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          let closure_2 = tmp;
          body = undefined;
          const HTTP = HTTPUtils.HTTP;
          const obj4 = { url: Endpoints.GAMES_TRENDING, rejectWithError: true };
          c3 = 1;
          c4 = 1;
          const obj5 = { value: HTTP.get(obj4), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj6 = { value, done: true };
        return obj6;
      } else {
        body = value;
        const currentUser = closure_130_4.getCurrentUser();
        let id;
        if (currentUser != null) {
          id = currentUser.id;
        }
        if (id === closure_0) {
          const obj7 = { type: "GLOBAL_DISCOVERY_GAMES_TRENDING_FETCH_SUCCESS", data: body.body };
          const obj = closure_130_1(closure_130_2[7]);
          obj.dispatch(obj7);
        }
        c4 = 3;
        return { value: "JSON", done: null };
      }
    } catch (tmp17) {
      c4 = 3;
      throw tmp17;
    }
  }
});
let closure_7 = createFetchStore(GlobalDiscoveryGamesStore, obj);
const result = size.fileFinishedImporting("modules/global_discovery/games/hooks/useGlobalDiscoveryTrendingGames.tsx");

export default function useGlobalDiscoveryTrendingGames() {
  const items = [UserStore];
  const obj = get_initialized;
  const tmp = closure_7(obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  }));
  let tmp3 = null == tmp.data;
  const tmp2 = useVisibleTrendingGamesDefault(tmp.data);
  if (tmp3) {
    tmp3 = tmp.isLoading || null == tmp.error;
  }
  return { data: tmp.data, error: tmp.error, loading: tmp3, rows: tmp2 };
};
