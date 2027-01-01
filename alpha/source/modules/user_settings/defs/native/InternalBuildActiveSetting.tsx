// Module ID: 18522
// Function ID: 18523
// Name: InternalBuildActiveSetting
// Dependencies: [16978, 14613, 12539, 18318, 2]

// Module 18522 (InternalBuildActiveSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14613 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 18318 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16978 */;
import SettingBuilders from "SettingBuilders" /* 12539 */;
import size from "module_2" /* 2 */;

let obj = {
  useTitle() {
    return "Internal Build Active";
  },
  parent: null,
  IconComponent: MobilePhoneSettingsIcon.MobilePhoneSettingsIcon,
  useDescription: function useInternalBuildActiveDescription() {
    return "Build installed from builds.discord.tools";
  },
  usePredicate: function useHasCheckNativeUpdateSetting() {
    const obj = useIsStaffOrDeveloperSettingPredicate;
    const tmp = MobileNativeUpdateStore.hasUpdatesConfigured && obj.useStaffOrDeveloperSettingPredicate();
    return tmp;
  }
};
const createStaticResult = SettingBuilders.createStatic(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/InternalBuildActiveSetting.tsx");

export default createStaticResult;
