// Module ID: 18372
// Function ID: 18373
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5270, 1071, 10785, 5112, 1099, 1113, 3959, 2]
// Exports: default

// Module 18372 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import FavoritesUtils from "FavoritesUtils" /* 5112 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10785 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5270 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef3959["8FO0y9"]), subLabel: intl2.string(_modDef3959.FaHxWl), perform: callback };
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
