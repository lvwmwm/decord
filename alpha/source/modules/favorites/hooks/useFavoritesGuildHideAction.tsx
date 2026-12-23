// Module ID: 18869
// Function ID: 18870
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5767, 1071, 10998, 5601, 1100, 1114, 4077, 2]
// Exports: default

// Module 18869 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import FavoritesUtils from "FavoritesUtils" /* 5601 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10998 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5767 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef4077["8FO0y9"]), subLabel: intl2.string(_modDef4077.FaHxWl), perform: callback };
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
