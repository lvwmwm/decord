// Module ID: 18367
// Function ID: 18368
// Name: GlobalDiscoveryGamesStore
// Dependencies: [18368, 559, 504, 572, 2]

// Module 18367 (GlobalDiscoveryGamesStore)
import get_initializedDefault from "get initialized" /* 504 */;
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import GlobalDiscoveryGamesConstants from "GlobalDiscoveryGamesConstants" /* 18368 */;
import size from "module_2" /* 2 */;

let set;

let c2;
let c3;
({ GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MAX_MS: c2, GLOBAL_DISCOVERY_GAMES_LATEST_ANNOUNCEMENT_BACKOFF_MIN_MS: c3 } = GlobalDiscoveryGamesConstants);
let c4 = null;
let map = new Map();
let closure_6 = 0;
const Store = get_initializedDefault.Store;
class GlobalDiscoveryGamesStore extends Store {
  getTrendingGames() {
    return c4;
  }
  getSessionGeneration() {
    return closure_6;
  }
  getAnnouncement(arg0) {
    const value = map.get(arg0);
    let announcement;
    if (value != null) {
      const latest = value.latest;
      if (latest != null) {
        announcement = latest.announcement;
      }
    }
    return announcement;
  }
  isAnnouncementFresh(arg0, arg1) {
    const value = map.get(arg0);
    let latest;
    if (value != null) {
      latest = value.latest;
    }
    let tmp3 = null != latest;
    if (tmp3) {
      const _Date = Date;
      tmp3 = Date.now() - latest.fetchedAt < arg1;
    }
    return tmp3;
  }
  isAnnouncementRetryDelayed(arg0) {
    const value = map.get(arg0);
    let retry;
    if (value != null) {
      retry = value.retry;
    }
    let tmp3 = null != retry;
    if (tmp3) {
      const _Date = Date;
      tmp3 = Date.now() < retry.retryAt;
    }
    return tmp3;
  }
}
const prototype = GlobalDiscoveryGamesStore.prototype;
GlobalDiscoveryGamesStore.displayName = "GlobalDiscoveryGamesStore";
let obj = {
  GLOBAL_DISCOVERY_GAMES_TRENDING_FETCH_SUCCESS: function handleTrendingFetchSuccess(data) {
    let games;
    data = data.data;
    const obj = { week: data.week, games: games.map((item) => Object.assign(item, Object.assign({ game: 0 }))) };
    games = data.games;
    c4 = obj;
  },
  GLOBAL_DISCOVERY_GAMES_ANNOUNCEMENTS_FETCH_SUCCESS: function handleAnnouncementsFetchSuccess(announcements) {
    announcements = announcements.announcements;
    for (const item10010 of announcements) {
      let obj = { latest: obj2, retry: null };
      let obj2 = { announcement: item10010, fetchedAt: tmp };
      let result = map.set(item10010.gameId, obj);
      continue;
    }
  },
  GLOBAL_DISCOVERY_GAMES_ANNOUNCEMENTS_FETCH_FAILURE: function handleAnnouncementsFetchFailure(gameIds) {
    let obj3;
    gameIds = gameIds.gameIds;
    const timestamp = Date.now();
    const iter = gameIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let obj = map.get(nextResult);
      if (obj == null) {
        obj = { latest: null, retry: null };
      }
      let retry = obj.retry;
      let backoff;
      let tmp5 = obj;
      if (retry != null) {
        backoff = retry.backoff;
      }
      if (backoff == null) {
        let self = this;
        let self2 = this;
        backoff = new BackoffDefault(_false, React2);
      }
      let obj2 = { retry: obj3 };
      set = map.set;
      let merged = Object.assign(tmp5);
      obj3 = { backoff, retryAt: timestamp + backoff.fail() };
      let result = set(tmp3, obj2);
      continue;
    }
    return false;
  },
  LOGOUT: function handleLogout() {
    c4 = null;
    map = new Map();
    closure_6 = closure_6 + 1;
  }
};
const globalDiscoveryGamesStore = new GlobalDiscoveryGamesStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/global_discovery/games/GlobalDiscoveryGamesStore.tsx");

export default globalDiscoveryGamesStore;
