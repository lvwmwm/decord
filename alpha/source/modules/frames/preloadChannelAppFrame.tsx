// Module ID: 18478
// Function ID: 18479
// Name: preloadChannelAppFrame
// Dependencies: [5436, 18479, 7841, 7839, 7830, 2]
// Exports: preloadChannelAppFrame

// Module 18478 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7830 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7839 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7841 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18479 */;
import FramesStore from "FramesStore" /* 5436 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7839).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
