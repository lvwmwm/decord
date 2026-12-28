// Module ID: 18599
// Function ID: 18600
// Name: SponsoredContentPreferencesSetting
// Dependencies: [1071, 12315, 1114, 2404, 15063, 18595, 18600, 2]

// Module 18599 (SponsoredContentPreferencesSetting)
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef2404 from "module_2404" /* 2404 */;
import QuestsIcon from "QuestsIcon" /* 15063 */;
import AdTopicOptOutClientExperiment from "AdTopicOptOutClientExperiment" /* 18595 */;
import SettingBuilders from "SettingBuilders" /* 12315 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef2404.XUj46U);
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
