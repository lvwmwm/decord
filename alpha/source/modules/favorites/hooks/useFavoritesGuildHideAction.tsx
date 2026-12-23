// Module ID: 18867
// Function ID: 18868
// Name: useFavoritesGuildHideAction
// Dependencies: [19, 5765, 1071, 10996, 5599, 1100, 1114, 4075, 2]
// Exports: default

// Module 18867 (useFavoritesGuildHideAction)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import FavoritesUtils from "FavoritesUtils" /* 5599 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10996 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
let result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildHideAction.tsx");

export default function useFavoritesGuildHideAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  let obj = { label: intl.string(_modDef4075["8FO0y9"]), subLabel: intl2.string(_modDef4075.FaHxWl), perform: callback };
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
