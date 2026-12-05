// Module ID: 18333
// Function ID: 18334
// Name: preloadChannelAppFrame
// Dependencies: [5381, 18334, 7780, 7778, 7769, 2]
// Exports: preloadChannelAppFrame

// Module 18333 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7769 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7778 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7780 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18334 */;
import FramesStore from "FramesStore" /* 5381 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7778).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
