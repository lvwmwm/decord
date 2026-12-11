// Module ID: 17937
// Function ID: 17938
// Name: CreateBugReportSetting
// Dependencies: [1363, 1364, 11032, 504, 1381, 1113, 11869, 17719, 17924, 2]

// Module 17937 (CreateBugReportSetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import DeveloperOptionsActionCreators from "DeveloperOptionsActionCreators" /* 1364 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import BugReportManagerDefault from "BugReportManager" /* 11032 */;
import WrenchIcon from "WrenchIcon" /* 17719 */;
import BugReporterSetting from "BugReporterSetting" /* 17924 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1363 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
import size from "module_2" /* 2 */;

let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(intl2.t.aIkGJD);
  },
  parent: null,
  IconComponent: WrenchIcon.WrenchIcon,
  onValueChange: function handleCreateBugReportSettingToggle(arg0) {
    const setDeveloperOptionSettings = DeveloperOptionsActionCreators.setDeveloperOptionSettings;
    DeveloperOptionsActionCreators;
    const tmp3 = arg0;
    if (tmp3) {
      const result = setDeveloperOptionSettings({ bugReporterEnabled: true });
      const obj2 = BugReportManagerDefault;
      obj2.initialize();
    } else {
      const result1 = setDeveloperOptionSettings({ bugReporterEnabled: false });
      const obj = BugReportManagerDefault;
      obj.terminate(true);
    }
  },
  useValue: function useCreateBugReportSettingToggleValue() {
    let isBugReporterEnabled;
    const items = [DeveloperOptionsStore];
    const obj = get_initialized;
    return obj.useStateFromStores(items, () => isBugReporterEnabled.isBugReporterEnabled);
  },
  useDescription: function useCreateBugReportSettingDescription() {
    let stringResult;
    const obj = PlatformUtils;
    if (!obj.isIOS()) {
      const intl = tmp(1113).intl;
      stringResult = intl.string(tmp(1113).t.L1HVy6);
    }
    return stringResult;
  },
  usePredicate: BugReporterSetting.useBugReporterExperimentSettingPredicate
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/CreateBugReportSetting.tsx");

export default toggle;
