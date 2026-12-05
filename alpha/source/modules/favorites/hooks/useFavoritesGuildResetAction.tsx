// Module ID: 18167
// Function ID: 18168
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5251, 1071, 5043, 5092, 1099, 10640, 1113, 3952, 2]
// Exports: default

// Module 18167 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1099 */;
import intl3 from "intl" /* 1113 */;
import _modDef3952 from "module_3952" /* 3952 */;
import UserSettings from "UserSettings" /* 5043 */;
import FavoritesUtils from "FavoritesUtils" /* 5092 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10640 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5251 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3952.YkET6R), subLabel: intl2.string(_modDef3952.ZzcwNk), perform: callback };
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
