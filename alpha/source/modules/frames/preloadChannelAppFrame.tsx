// Module ID: 18972
// Function ID: 18973
// Name: preloadChannelAppFrame
// Dependencies: [5579, 18973, 8006, 8017, 8004, 8008, 2]
// Exports: preloadChannelAppFrame, preloadChannelAppFramePolicy

// Module 18972 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 8004 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8006 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 8008 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 8017 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18973 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/frames/preloadChannelAppFrame.tsx");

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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(8017).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
export function preloadChannelAppFramePolicy(arg0) {
  const tmp2 = getChannelAppLaunchTargetDefault(arg0);
  const tmp3 = null != tmp2 && null == FramesStore.getFrame(tmp2.frameId);
  if (tmp3) {
    const obj = loadEmbeddedAppCSPForLaunch;
    const result = obj.prefetchEmbeddedAppCSPOnHover(tmp2.applicationId);
  }
}
