// Module ID: 18489
// Function ID: 18490
// Name: InternalBuildActiveSetting
// Dependencies: [16943, 14519, 12411, 18283, 2]

// Module 18489 (InternalBuildActiveSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 14519 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 18283 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16943 */;
import SettingBuilders from "SettingBuilders" /* 12411 */;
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
