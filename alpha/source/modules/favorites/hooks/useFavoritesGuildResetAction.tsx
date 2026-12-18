// Module ID: 18688
// Function ID: 18689
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5697, 1071, 5155, 5530, 1100, 10910, 1114, 4042, 2]
// Exports: default

// Module 18688 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import UserSettings from "UserSettings" /* 5155 */;
import FavoritesUtils from "FavoritesUtils" /* 5530 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10910 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5697 */;
import size from "module_2" /* 2 */;

const Routes = Constants.Routes;
const result = size.fileFinishedImporting("modules/favorites/hooks/useFavoritesGuildResetAction.tsx");

export default function useFavoritesGuildResetAction() {
  let callback;
  let constants;
  let guildId;
  let intl;
  let intl2;
  const DeveloperMode = UserSettings.DeveloperMode;
  const setting = DeveloperMode.useSetting();
  let obj = { isAvailable: setting, label: intl.string(_modDef4042.YkET6R), subLabel: intl2.string(_modDef4042.ZzcwNk), perform: callback };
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
