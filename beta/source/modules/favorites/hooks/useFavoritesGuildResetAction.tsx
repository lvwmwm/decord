// Module ID: 17937
// Function ID: 17938
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5134, 1071, 4926, 4975, 1098, 10800, 1112, 3877, 2]
// Exports: default

// Module 17937 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1098 */;
import intl3 from "intl" /* 1112 */;
import _modDef3877 from "module_3877" /* 3877 */;
import UserSettings from "UserSettings" /* 4926 */;
import FavoritesUtils from "FavoritesUtils" /* 4975 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10800 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5134 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildResetAction.tsx");

export default function useFavoritesGuildResetAction() {
  let callback;
  let guildId;
  let intl;
  let intl2;
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj = { isAvailable: setting, label: intl.string(_modDef3877.YkET6R), subLabel: intl2.string(_modDef3877.ZzcwNk), perform: callback };
  callback = react.useCallback(() => {
    const obj = FavoritesUtils;
    if (obj.isFavoritesGuildId(guildId.getGuildId())) {
      const tmpResult = router_utils;
      tmpResult.transitionTo(constants.ME);
    }
    const tmpResult2 = FavoritesActionCreators;
    tmpResult2.resetFavoritesGuild();
  }, []);
  intl = intl3.intl;
  intl2 = intl3.intl;
  return obj;
};
