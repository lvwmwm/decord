// Module ID: 13916
// Function ID: 13917
// Name: useReportCallItem
// Dependencies: [13917, 1113, 11172, 8317, 2]
// Exports: default

// Module 13916 (useReportCallItem)
import ReportModals from "ReportModals" /* 8317 */;
import useCanReportCallDefault from "useCanReportCall" /* 13917 */;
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
