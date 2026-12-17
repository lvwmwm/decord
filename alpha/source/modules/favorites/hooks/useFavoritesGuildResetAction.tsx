// Module ID: 18582
// Function ID: 18583
// Name: useFavoritesGuildResetAction
// Dependencies: [19, 5347, 1071, 5143, 5525, 1100, 10892, 1114, 4034, 2]
// Exports: default

// Module 18582 (useFavoritesGuildResetAction)
import Constants from "Constants" /* 1071 */;
import router_utils from "router_utils" /* 1100 */;
import intl3 from "intl" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import UserSettings from "UserSettings" /* 5143 */;
import FavoritesUtils from "FavoritesUtils" /* 5525 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10892 */;
import react from "react" /* 19 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5347 */;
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
  let obj = { isAvailable: setting, label: intl.string(_modDef4034.YkET6R), subLabel: intl2.string(_modDef4034.ZzcwNk), perform: callback };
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
