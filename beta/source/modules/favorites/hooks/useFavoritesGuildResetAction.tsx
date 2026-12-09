// Module ID: 18289
// Function ID: 18290
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5219, 1071, 5011, 5060, 1099, 10726, 1113, 3920, 2]
// Exports: default

// Module 18289 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import UserSettings from "UserSettings" /* 5011 */;
import FavoritesUtils from "FavoritesUtils" /* 5060 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10726 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3920.YkET6R), subLabel: intl2.string(_modDef3920.ZzcwNk), perform: callback };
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
