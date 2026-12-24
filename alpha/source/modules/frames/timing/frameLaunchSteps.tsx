// Module ID: 8004
// Function ID: 8005
// Name: frameLaunchSteps
// Dependencies: [5579, 5580, 8005, 8006, 8007, 2]
// Exports: prefetchFrameLaunch

// Module 8004 (frameLaunchSteps)
import FramesConstants from "FramesConstants" /* 5580 */;
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 8005 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8006 */;
import FramesStore from "FramesStore" /* 5579 */;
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
  const tmp3Result = tmp3(8007);
  tmp3Result.prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface);
  const tmp3Result2 = tmp3(8007);
  const result = tmp3Result2.prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
}
