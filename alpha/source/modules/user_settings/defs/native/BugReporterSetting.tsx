// Module ID: 18267
// Function ID: 18268
// Name: BugReporterSetting
// Dependencies: [11286, 5875, 11287, 2127, 11329, 12146, 1114, 18268, 2]
// Exports: useBugReporterExperimentSettingPredicate

// Module 18267 (BugReporterSetting)
import intl2 from "intl" /* 1114 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import BugReporterExperimentDefault from "BugReporterExperiment" /* 11329 */;
import BugIcon from "BugIcon" /* 18268 */;
import BugReportStore from "BugReportStore" /* 11286 */;
import SettingBuilders from "SettingBuilders" /* 12146 */;
import size from "module_2" /* 2 */;

function useBugReporterExperimentSettingPredicate() {
  const obj = BugReporterExperimentDefault;
  return obj.useConfig({ location: "native-settings" }).hasBugReporterAccess;
}
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t["/tZh0A"]);
  },
  parent: null,
  IconComponent: BugIcon.BugIcon,
  onPress: function handleBugReporterSettingPress() {
    const obj = BugReportStore;
    if (!BugReportStore.getField("isReportOpen")) {
      obj.setState({ isReportOpen: true });
      const obj2 = ModalActionCreatorsDefault;
      obj2.pushLazy(asyncRequire(11287, dependencyMap.paths));
    }
  },
  withArrow: true,
  usePredicate: useBugReporterExperimentSettingPredicate
};
const pressable = SettingBuilders.createPressable(obj);
const result = size.fileFinishedImporting("modules/user_settings/defs/native/BugReporterSetting.tsx");

export default pressable;
export { useBugReporterExperimentSettingPredicate };
