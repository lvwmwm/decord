// Module ID: 18957
// Function ID: 18958
// Name: preloadChannelAppFrame
// Dependencies: [5577, 18958, 8002, 8013, 8000, 8004, 2]
// Exports: preloadChannelAppFrame, preloadChannelAppFramePolicy

// Module 18957 (preloadChannelAppFrame)
import frameLaunchSteps from "frameLaunchSteps" /* 8000 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8002 */;
import loadEmbeddedAppCSPForLaunch from "loadEmbeddedAppCSPForLaunch" /* 8004 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 8013 */;
import getChannelAppLaunchTargetDefault from "getChannelAppLaunchTarget" /* 18958 */;
import FramesStore from "FramesStore" /* 5577 */;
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
        frameLaunchTiming = tmp6Result.startLaunchTiming(tmp6(8013).LaunchTrigger.SIDEBAR_MOUSEDOWN, frameId, applicationId, surface);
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
