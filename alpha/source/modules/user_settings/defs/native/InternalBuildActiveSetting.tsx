// Module ID: 17695
// Function ID: 17696
// Name: InternalBuildActiveSetting
// Dependencies: [16107, 16644, 11686, 17485, 2]

// Module 17695 (InternalBuildActiveSetting)
import useIsStaffOrDeveloperSettingPredicate from "useIsStaffOrDeveloperSettingPredicate" /* 16644 */;
import MobilePhoneSettingsIcon from "MobilePhoneSettingsIcon" /* 17485 */;
import MobileNativeUpdateStore from "MobileNativeUpdateStore" /* 16107 */;
import SettingBuilders from "SettingBuilders" /* 11686 */;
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
