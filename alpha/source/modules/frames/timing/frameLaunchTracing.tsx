// Module ID: 8014
// Function ID: 8015
// Name: frameLaunchTracing
// Dependencies: [8015, 5226, 2]
// Exports: getLaunchTraceGrant, isLaunchTracingEnabled

// Module 8014 (frameLaunchTracing)
import UserSettings from "UserSettings" /* 5226 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 8015 */;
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
