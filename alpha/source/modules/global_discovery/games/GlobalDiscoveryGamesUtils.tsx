// Module ID: 18304
// Function ID: 18305
// Name: GlobalDiscoveryGamesUtils
// Dependencies: [18302, 18305, 2346, 1112, 18306, 2]
// Exports: getTrendingCategoryLabels, isNewReleaseTrendingGame

// Module 18304 (GlobalDiscoveryGamesUtils)
import intl2 from "intl" /* 1112 */;
import _modDef2346 from "module_2346" /* 2346 */;
import CategoryId from "CategoryId" /* 18305 */;
import _mod18306 from "module_18306" /* 18306 */;
import GlobalDiscoveryGamesConstants from "GlobalDiscoveryGamesConstants" /* 18302 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
({ GLOBAL_DISCOVERY_GAMES_TRENDING_MAX_CATEGORY_LABELS: c2, GLOBAL_DISCOVERY_GAMES_TRENDING_NEW_RELEASE_WINDOW_DAYS: c3 } = GlobalDiscoveryGamesConstants);
let obj = {};
obj[CategoryId.CategoryId.ADVENTURE] = _modDef2346.iscHqp;
obj[CategoryId.CategoryId.CRAFTING] = _modDef2346.xwhzzz;
obj[CategoryId.CategoryId.FANTASY] = _modDef2346["C/c3om"];
obj[CategoryId.CategoryId.FPS] = _modDef2346.k5Z9iC;
obj[CategoryId.CategoryId.HORROR] = _modDef2346.kPg4Tj;
obj[CategoryId.CategoryId.INDIE] = _modDef2346.GrAPLS;
obj[CategoryId.CategoryId.MMO] = _modDef2346.eCCPlU;
obj[CategoryId.CategoryId.OPEN_WORLD] = _modDef2346.Tf238f;
obj[CategoryId.CategoryId.RPG] = _modDef2346.JnJaJN;
obj[CategoryId.CategoryId.SANDBOX] = _modDef2346.HhlHYu;
obj[CategoryId.CategoryId.SCI_FI] = _modDef2346["3CQ9xv"];
obj[CategoryId.CategoryId.SHOOTER] = _modDef2346.wFZTLt;
obj[CategoryId.CategoryId.SIMULATION] = _modDef2346.LhKG5r;
obj[CategoryId.CategoryId.SPORTS] = _modDef2346.OwI6rQ;
obj[CategoryId.CategoryId.STORY_RICH] = _modDef2346.lKH6Ua;
obj[CategoryId.CategoryId.STRATEGY] = _modDef2346["3lGUb7"];
obj[CategoryId.CategoryId.SURVIVAL] = _modDef2346["9MM6LP"];
obj[CategoryId.CategoryId.TACTICAL] = _modDef2346.DnEG4n;
const result = size.fileFinishedImporting("modules/global_discovery/games/GlobalDiscoveryGamesUtils.tsx");

export function getTrendingCategoryLabels(arr) {
  const substr = arr.slice();
  const sorted = substr.sort((rank, rank2) => rank.rank - rank2.rank);
  const flatMapResult = sorted.flatMap((item) => {
    let items1;
    if (null != obj[item.id]) {
      const intl = intl2.intl;
      const items = [intl.string(obj[item.id])];
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  });
  return flatMapResult.slice(0, React2);
}
export function isNewReleaseTrendingGame(total_players_pct_change, firstReleaseDate, arg2) {
  if (0 === total_players_pct_change) {
    if (null != firstReleaseDate) {
      obj = _mod18306;
      const parseISOResult = obj.parseISO(firstReleaseDate.slice(0, 10));
      const obj2 = _mod18306;
      const parseISOResult1 = obj2.parseISO(arg2);
      const obj3 = _mod18306;
      const tmp9 = parseISOResult > obj3.subDays(parseISOResult1, _false) && parseISOResult <= parseISOResult1;
      return tmp9;
    }
  }
  return false;
}
