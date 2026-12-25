// Module ID: 18883
// Function ID: 18884
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5767, 1071, 5226, 5601, 1100, 11001, 1114, 4077, 2]
// Exports: default

// Module 18883 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import UserSettings from "UserSettings" /* 5226 */;
import FavoritesUtils from "FavoritesUtils" /* 5601 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 11001 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5767 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef4077.YkET6R), subLabel: intl2.string(_modDef4077.ZzcwNk), perform: callback };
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
