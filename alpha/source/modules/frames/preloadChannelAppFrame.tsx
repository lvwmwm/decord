// Module ID: 18518
// Function ID: 18519
// Name: preloadChannelAppFrame
// Dependencies: [5434, 18519, 7843, 7841, 7832, 2]
// Exports: preloadChannelAppFrame

// Module 18518 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7832 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7841 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7843 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18519 */;
import FramesStore from "FramesStore" /* 5434 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7841).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
