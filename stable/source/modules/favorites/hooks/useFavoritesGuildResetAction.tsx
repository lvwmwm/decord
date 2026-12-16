// Module ID: 18291
// Function ID: 18292
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5221, 1071, 5013, 5062, 1099, 10728, 1113, 3922, 2]
// Exports: default

// Module 18291 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import UserSettings from "UserSettings" /* 5013 */;
import FavoritesUtils from "FavoritesUtils" /* 5062 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10728 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5221 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3922.YkET6R), subLabel: intl2.string(_modDef3922.ZzcwNk), perform: callback };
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
