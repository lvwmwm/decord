// Module ID: 17964
// Function ID: 17965
// Name: preloadChannelAppFrame
// Dependencies: [6937, 17965, 7688, 7686, 7680, 2]
// Exports: preloadChannelAppFrame

// Module 17964 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7680 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7686 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7688 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 17965 */;
import FramesStore from "FramesStore" /* 6937 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7686).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
