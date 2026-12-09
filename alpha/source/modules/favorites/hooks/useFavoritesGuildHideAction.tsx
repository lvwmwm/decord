// Module ID: 18327
// Function ID: 18328
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5236, 1071, 10749, 5078, 1099, 1113, 3925, 2]
// Exports: default

// Module 18327 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import FavoritesUtils from "FavoritesUtils" /* 5078 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10749 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef3925["8FO0y9"]), subLabel: intl2.string(_modDef3925.FaHxWl), perform: callback };
  callback = react.useCallback(() => {
    const obj = FavoritesActionCreators;
    const result = obj.setFavoritesGuildVisibility(false, "server_context_menu");
    const obj2 = FavoritesUtils;
    const tmp = require;
    const tmp2 = dependencyMap;
    if (obj2.isFavoritesGuildId(guildId.getGuildId())) {
      const tmpResult = tmp(tmp2[5]);
      tmpResult.transitionTo(constants.ME);
    }
  }, []);
  intl = intl3.intl;
  intl2 = intl3.intl;
  return obj;
};
