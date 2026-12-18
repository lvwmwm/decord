// Module ID: 19365
// Function ID: 19366
// Name: useConjureDebugAccess
// Dependencies: [5155, 2]
// Exports: canOpenConjureDebugPane, useConjureDebugPaneEnabled, useConjureTraceTabEnabled

// Module 19365 (useConjureDebugAccess)
import UserSettings from "UserSettings" /* 5155 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/debug/useConjureDebugAccess.tsx");

export function canOpenConjureDebugPane() {
  const DeveloperMode = UserSettings.DeveloperMode;
  const tmp = DeveloperMode.getSetting() || false;
  return tmp;
}
export function useConjureDebugPaneEnabled() {
  const DeveloperMode = UserSettings.DeveloperMode;
  const tmp = DeveloperMode.useSetting() || false;
  return tmp;
}
export function useConjureTraceTabEnabled() {
  const DeveloperMode = UserSettings.DeveloperMode;
  const tmp = DeveloperMode.useSetting() || false;
  return tmp;
}
