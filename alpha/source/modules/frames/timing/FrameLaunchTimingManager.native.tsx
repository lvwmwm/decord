// Module ID: 7904
// Function ID: 7905
// Name: FrameLaunchTimingManager
// Dependencies: [7903, 2]
// Exports: getFrameLaunchTiming, getFrameLaunchTimingForIframe, startLaunchTiming

// Module 7904 (FrameLaunchTimingManager)
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 7903 */;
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
