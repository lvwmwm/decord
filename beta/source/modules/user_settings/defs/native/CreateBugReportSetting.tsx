// Module ID: 18403
// Function ID: 18404
// Name: CreateBugReportSetting
// Dependencies: [1365, 1366, 11485, 504, 1383, 1114, 12305, 18190, 18390, 2]

// Module 18403 (CreateBugReportSetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import DeveloperOptionsActionCreators from "DeveloperOptionsActionCreators" /* 1366 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import BugReportManagerDefault from "BugReportManager" /* 11485 */;
import WrenchIcon from "WrenchIcon" /* 18190 */;
import BugReporterSetting from "BugReporterSetting" /* 18390 */;
import DeveloperOptionsStore from "DeveloperOptionsStore" /* 1365 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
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
      const intl = tmp(1114).intl;
      stringResult = intl.string(tmp(1114).t.L1HVy6);
    }
    return stringResult;
  },
  usePredicate: BugReporterSetting.useBugReporterExperimentSettingPredicate
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/CreateBugReportSetting.tsx");

export default toggle;
