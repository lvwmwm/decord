// Module ID: 10041
// Function ID: 10042
// Name: react-native
// Dependencies: [17, 2]
// Exports: isForegrounded

// Module 10041 (react-native)
import react_native from "react-native" /* 17 */;
import size from "module_2" /* 2 */;

const AppState = react_native.AppState;
const result = size.fileFinishedImporting("modules/analytics_sessions/SessionForegroundUtils.native.tsx");

export function isForegrounded() {
  return "active" === AppState.currentState;
}
