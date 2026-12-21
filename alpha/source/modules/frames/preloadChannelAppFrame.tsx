// Module ID: 18839
// Function ID: 18840
// Name: preloadChannelAppFrame
// Dependencies: [5480, 18840, 7904, 7915, 7902, 7906, 2]
// Exports: preloadChannelAppFrame, preloadChannelAppFramePolicy

// Module 18839 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 7902 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7904 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 7906 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7915 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18840 */;
import FramesStore from "FramesStore" /* 5480 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(7915).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
