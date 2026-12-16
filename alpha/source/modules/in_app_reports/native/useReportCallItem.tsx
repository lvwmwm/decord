// Module ID: 14019
// Function ID: 14020
// Name: useReportCallItem
// Dependencies: [14020, 1114, 11268, 8395, 2]
// Exports: default

// Module 14019 (useReportCallItem)
import ReportModals from "ReportModals" /* 8395 */;
import useCanReportCallDefault from "useCanReportCall" /* 14020 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/in_app_reports/native/useReportCallItem.tsx");

export default function useReportCallItem(arg0, arg1) {
  let closure_0;
  let closure_1;
  let intl;
  _require = arg0;
  importDefault = arg1;
  let tmp2 = null;
  if (useCanReportCallDefault(arg0, arg1)) {
    tmp2 = null;
    if (null != arg0) {
      let obj = {
        label: intl.string(require("intl").t.A4O3eO),
        IconComponent: require("FlagIcon").FlagIcon,
        isDestructive: true,
        onPress() {
              const obj = ReportModals;
              return obj.showReportModalForVoiceCall(closure_0, closure_1);
            }
      };
      intl = require("intl").intl;
      tmp2 = obj;
    }
  }
  return tmp2;
};
