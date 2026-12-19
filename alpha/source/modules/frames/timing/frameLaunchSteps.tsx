// Module ID: 7902
// Function ID: 7903
// Name: frameLaunchSteps
// Dependencies: [5480, 5481, 7903, 7904, 7905, 2]
// Exports: prefetchFrameLaunch

// Module 7902 (frameLaunchSteps)
import FramesConstants from "FramesConstants" /* 5481 */;
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 7903 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 7904 */;
import FramesStore from "FramesStore" /* 5480 */;
import size from "module_2" /* 2 */;

const makeFrameId = FramesConstants.makeFrameId;
let result = size.fileFinishedImporting("modules/frames/timing/frameLaunchSteps.tsx");

export function prefetchFrameLaunch(CONJURE_PREVIEW_PREFETCH, applicationId, conjurePreviewSurface) {
  let NOOP_FRAME_LAUNCH_TIMING;
  let tmp3;
  const tmp = makeFrameId(applicationId, conjurePreviewSurface);
  if (null != FramesStore.getFrame(tmp)) {
    NOOP_FRAME_LAUNCH_TIMING = noopFrameLaunchTiming.NOOP_FRAME_LAUNCH_TIMING;
    tmp3 = require;
  } else {
    tmp3 = require;
    const obj = FrameLaunchTimingManager;
    NOOP_FRAME_LAUNCH_TIMING = obj.startLaunchTiming(CONJURE_PREVIEW_PREFETCH, tmp, applicationId, conjurePreviewSurface);
  }
  const tmp3Result = tmp3(7905);
  tmp3Result.prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface);
  const tmp3Result2 = tmp3(7905);
  const result = tmp3Result2.prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
}
