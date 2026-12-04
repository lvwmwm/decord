// Module ID: 18367
// Function ID: 18368
// Name: useVisibleTrendingGames
// Dependencies: [19, 2145, 1389, 9540, 18368, 504, 1257, 2]
// Exports: default

// Module 18367 (useVisibleTrendingGames)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2145 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

let currentUser;

let closure_5 = [];
let result = size.fileFinishedImporting("modules/global_discovery/games/hooks/useVisibleTrendingGames.tsx");

export default function useVisibleTrendingGames(games) {
  let stateFromStores;
  games = undefined;
  if (games != null) {
    games = games.games;
  }
  if (games == null) {
    games = closure_5;
  }
  let week;
  if (games != null) {
    week = games.week;
  }
  if (week == null) {
    week = null;
  }
  let obj = games(week[5]);
  const items = [stateFromStores];
  const items1 = [games];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    let game;
    return games.map((game_id) => game.getGame(game_id.game_id));
  }, items1);
  let obj2 = games(week[5]);
  const items2 = [UserStore];
  stateFromStores = obj2.useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let nsfwAllowed;
    if (currentUser != null) {
      nsfwAllowed = currentUser.nsfwAllowed;
    }
    return nsfwAllowed;
  });
  const items3 = [games, stateFromStoresArray, week, stateFromStores];
  return stateFromStoresArray.useMemo(() => {
    const mapped = games.map((entry, index) => {
      let result;
      let tmp5 = null;
      const obj = games(week[3]);
      const tmp3 = games;
      const tmp4 = week;
      if (obj.isGameDisplayable(stateFromStoresArray[index], stateFromStores)) {
        const obj2 = { entry, game: stateFromStoresArray[index], isNewRelease: result };
        result = null != tmp2;
        if (result) {
          const tmp3Result = tmp3(tmp4[4]);
          result = tmp3Result.isNewReleaseTrendingGame(entry.total_players_pct_change, tmp.firstReleaseDate, tmp2);
        }
        tmp5 = obj2;
      }
      return tmp5;
    });
    return mapped.filter(GlobalUtils.isNotNullish);
  }, items3);
};
