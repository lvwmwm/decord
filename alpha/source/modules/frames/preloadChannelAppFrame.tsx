// Module ID: 19003
// Function ID: 19004
// Name: preloadChannelAppFrame
// Dependencies: [5579, 19004, 8007, 8018, 8005, 8009, 2]
// Exports: preloadChannelAppFrame, preloadChannelAppFramePolicy

// Module 19003 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 8005 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8007 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 8009 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 8018 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 19004 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(8018).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
