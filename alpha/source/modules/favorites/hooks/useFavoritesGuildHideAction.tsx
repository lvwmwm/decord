// Module ID: 18101
// Function ID: 18102
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5187, 1071, 10573, 5028, 1098, 1112, 3938, 2]
// Exports: default

// Module 18101 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import FavoritesUtils from "FavoritesUtils" /* 5028 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10573 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5187 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef3938["8FO0y9"]), subLabel: intl2.string(_modDef3938.FaHxWl), perform: callback };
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
