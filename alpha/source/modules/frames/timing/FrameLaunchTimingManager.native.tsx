// Module ID: 7802
// Function ID: 7803
// Name: FrameLaunchTimingManager
// Dependencies: [7801, 2]
// Exports: getFrameLaunchTiming, getFrameLaunchTimingForIframe, startLaunchTiming

// Module 7802 (FrameLaunchTimingManager)
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 7801 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/timing/FrameLaunchTimingManager.native.tsx");

export function startLaunchTiming() {
  return noopFrameLaunchTiming.NOOP_FRAME_LAUNCH_TIMING;
}
export function getFrameLaunchTiming() {
  return null;
}
export function getFrameLaunchTimingForIframe() {
  return null;
}
