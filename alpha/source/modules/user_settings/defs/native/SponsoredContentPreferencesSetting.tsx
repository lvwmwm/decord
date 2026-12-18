// Module ID: 18396
// Function ID: 18397
// Name: SponsoredContentPreferencesSetting
// Dependencies: [1071, 11993, 1114, 2339, 14813, 18392, 18397, 2]

// Module 18396 (SponsoredContentPreferencesSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef2339 from "module_2339" /* 2339 */;
import QuestsIcon from "QuestsIcon" /* 14813 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18392 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef2339.XUj46U);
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
