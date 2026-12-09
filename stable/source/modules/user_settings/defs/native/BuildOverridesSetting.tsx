// Module ID: 17458
// Function ID: 17459
// Name: BuildOverridesSetting
// Dependencies: [9614, 12030, 14144, 16415, 17459, 2]

// Module 17458 (BuildOverridesSetting)
import SettingsConstants from "SettingsConstants" /* 9614 */;
import RefreshIcon from "RefreshIcon" /* 14144 */;
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16415 */;
import SettingBuilders from "SettingBuilders" /* 12030 */;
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
