// Module ID: 18290
// Function ID: 18291
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5221, 1071, 10728, 5062, 1099, 1113, 3922, 2]
// Exports: default

// Module 18290 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import FavoritesUtils from "FavoritesUtils" /* 5062 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10728 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5221 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef3922["8FO0y9"]), subLabel: intl2.string(_modDef3922.FaHxWl), perform: callback };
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
