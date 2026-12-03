// Module ID: 17625
// Function ID: 17626
// Name: BuildOverridesSetting
// Dependencies: [8379, 11619, 13649, 16577, 17626, 2]

// Module 17625 (BuildOverridesSetting)
import SettingsConstants from "SettingsConstants" /* 8379 */;
import RefreshIcon from "RefreshIcon" /* 13649 */;
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16577 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

const MobileUserSettings = SettingsConstants.MobileUserSettings;
const obj = {
  useTitle() {
    return "Build Overrides";
  },
  parent: null,
  IconComponent: RefreshIcon.RefreshIcon,
  usePredicate: useIsStaffOrDeveloperSettingPredicate.useStaffOrDeveloperSettingPredicate,
  useSearchTerms() {
    return ["build override", "branch", "commit"];
  },
  screen: {
    route: MobileUserSettings.BUILD_OVERRIDES,
    getComponent() {
      return require("BuildOverridesScreen").default;
    }
  }
};
const route = SettingBuilders.createRoute(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/BuildOverridesSetting.tsx");

export default route;
