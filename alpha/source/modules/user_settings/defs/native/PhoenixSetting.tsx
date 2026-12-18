// Module ID: 18203
// Function ID: 18204
// Name: PhoenixSetting
// Dependencies: [1071, 21, 14196, 6968, 8865, 14190, 11993, 1114, 4942, 14821, 18204, 2]

// Module 18203 (PhoenixSetting)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import _modDef4942 from "module_4942" /* 4942 */;
import Badge_Badge from "Badge/Badge" /* 6968 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8865 */;
import PhoenixEntrypoint from "PhoenixEntrypoint" /* 14190 */;
import PhoenixSwitchEntrypointExperimentDefault from "PhoenixSwitchEntrypointExperiment" /* 14196 */;
import FireIcon from "FireIcon" /* 14821 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const UserSettingsSections = Constants.UserSettingsSections;
const jsx = Fragment.jsx;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef4942["3uRAgZ"]);
  },
  useSearchTerms() {
    const intl = intl2.intl;
    const items = [intl.string(intl2.t.EYxi0o)];
    return items;
  },
  parent: null,
  IconComponent: FireIcon.FireIcon,
  useTrailing: function usePhoenixSettingTrailing() {
    let tmp2 = null;
    const obj = PhoenixSwitchEntrypointExperimentDefault;
    if (obj.useConfig({ location: "PhoenixSetting" }, { autoTrackExposure: false }).requiresNitro) {
      const Badge = Badge_Badge.Badge;
      tmp2 = <Badge type="early_access" variant="expressive" icon={NitroWheelIcon.NitroWheelIcon} />;
    }
    return tmp2;
  },
  usePredicate: function usePhoenixSettingPredicate() {
    const obj = PhoenixEntrypoint;
    return obj.useIsPhoenixEntrypointVisible("PhoenixSetting", true);
  },
  screen: {
    route: UserSettingsSections.PHOENIX,
    getComponent() {
      return require("PhoenixSettingsScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/PhoenixSetting.tsx");

export default route;
