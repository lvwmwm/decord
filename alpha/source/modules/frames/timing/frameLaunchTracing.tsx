// Module ID: 8025
// Function ID: 8026
// Name: frameLaunchTracing
// Dependencies: [8026, 5226, 2]
// Exports: getLaunchTraceGrant, isLaunchTracingEnabled

// Module 8025 (frameLaunchTracing)
import UserSettings from "UserSettings" /* 5226 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 8026 */;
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
