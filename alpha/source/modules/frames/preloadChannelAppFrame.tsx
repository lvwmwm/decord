// Module ID: 18412
// Function ID: 18413
// Name: preloadChannelAppFrame
// Dependencies: [5398, 18413, 7802, 7800, 7791, 2]
// Exports: preloadChannelAppFrame

// Module 18412 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7791 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7800 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7802 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18413 */;
import FramesStore from "FramesStore" /* 5398 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/preloadChannelAppFrame.tsx");

export function preloadChannelAppFrame(id) {
  let applicationId;
  let frameId;
  let surface;
  const tmp2 = getChannelAppLaunchTargetDefault(id);
  if (null != tmp2) {
    ({ frameId, applicationId, surface } = tmp2);
    if (null != FramesStore.getFrame(frameId)) {
      const obj2 = FrameLaunchTimingManager;
      let frameLaunchTiming = obj2.getFrameLaunchTiming(frameId);
      if (null == frameLaunchTiming) {
        const tmp6Result = FrameLaunchTimingManager;
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7800).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
      }
      const finish = frameLaunchTiming.finish;
      const obj3 = { type: FrameLaunchTimingTypes.FrameLaunchCloseType.REUSED };
      finish(obj3);
    } else {
      const obj = frameLaunchSteps;
      obj.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.SIDEBAR_MOUSEDOWN, applicationId, surface);
    }
  }
}
