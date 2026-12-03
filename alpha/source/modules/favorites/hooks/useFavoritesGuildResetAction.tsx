// Module ID: 18102
// Function ID: 18103
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5187, 1071, 4979, 5028, 1098, 10573, 1112, 3938, 2]
// Exports: default

// Module 18102 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1098 */;
import intl3 from "intl" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import UserSettings from "UserSettings" /* 4979 */;
import FavoritesUtils from "FavoritesUtils" /* 5028 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10573 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5187 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef3938.YkET6R), subLabel: intl2.string(_modDef3938.ZzcwNk), perform: callback };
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
