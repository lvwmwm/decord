// Module ID: 18753
// Function ID: 18754
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5669, 1071, 5127, 5502, 1100, 10883, 1114, 4012, 2]
// Exports: default

// Module 18753 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import UserSettings from "UserSettings" /* 5127 */;
import FavoritesUtils from "FavoritesUtils" /* 5502 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10883 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef4012.YkET6R), subLabel: intl2.string(_modDef4012.ZzcwNk), perform: callback };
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
