// Module ID: 21126
// Function ID: 21127
// Name: react-native
// Dependencies: [17, 2]
// Exports: init

// Module 21126 (react-native)
import react_native from "react-native" /* 17 */;
import size from "module_2" /* 2 */;

const CrashReportingManager = react_native.NativeModules.CrashReportingManager;
const result = size.fileFinishedImporting("modules/debug/native/AppCrashedFatalReport.android.tsx");

export function init() {
  CrashReportingManager.initializeManager();
}
