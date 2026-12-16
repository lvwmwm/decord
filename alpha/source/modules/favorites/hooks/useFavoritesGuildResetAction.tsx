// Module ID: 18543
// Function ID: 18544
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5342, 1071, 5138, 5519, 1100, 10881, 1114, 4031, 2]
// Exports: default

// Module 18543 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import UserSettings from "UserSettings" /* 5138 */;
import FavoritesUtils from "FavoritesUtils" /* 5519 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10881 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef4031.YkET6R), subLabel: intl2.string(_modDef4031.ZzcwNk), perform: callback };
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
