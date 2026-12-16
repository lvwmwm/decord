// Module ID: 7909
// Function ID: 7910
// Name: frameLaunchTracing
// Dependencies: [7910, 5138, 2]
// Exports: getLaunchTraceGrant, isLaunchTracingEnabled

// Module 7909 (frameLaunchTracing)
import UserSettings from "UserSettings" /* 5138 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7910 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/timing/frameLaunchTracing.tsx");

export function isLaunchTracingEnabled() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.getSetting();
}
export function getLaunchTraceGrant() {
  const DeveloperMode = UserSettings.DeveloperMode;
  let grant = null;
  if (DeveloperMode.getSetting()) {
    grant = FrameTraceGrantStore.getGrant();
  }
  return grant;
}
