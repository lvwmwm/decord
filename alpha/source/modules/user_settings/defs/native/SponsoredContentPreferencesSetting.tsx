// Module ID: 18131
// Function ID: 18132
// Name: SponsoredContentPreferencesSetting
// Dependencies: [1071, 11882, 1113, 2322, 14650, 18127, 18132, 2]

// Module 18131 (SponsoredContentPreferencesSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1113 */;
import _modDef2322 from "module_2322" /* 2322 */;
import QuestsIcon from "QuestsIcon" /* 14650 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18127 */;
import SettingBuilders from "SettingBuilders" /* 11882 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef2322.XUj46U);
  },
  parent: null,
  IconComponent: QuestsIcon.QuestsIcon,
  usePredicate: AdTopicOptOutClientExperiment.useIsAdTopicOptOutClientEnabled,
  screen: {
    route: UserSettingsSections.SPONSORED_CONTENT_PREFERENCES,
    getComponent() {
      return require("SponsoredContentPreferencesScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/SponsoredContentPreferencesSetting.tsx");

export default route;
