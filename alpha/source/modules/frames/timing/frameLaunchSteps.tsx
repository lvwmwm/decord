// Module ID: 8015
// Function ID: 8016
// Name: frameLaunchSteps
// Dependencies: [5579, 5580, 8016, 8017, 8018, 2]
// Exports: prefetchFrameLaunch

// Module 8015 (frameLaunchSteps)
import FramesConstants from "FramesConstants" /* 5580 */;
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 8016 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8017 */;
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
  const tmp3Result = tmp3(8018);
  tmp3Result.prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface);
  const tmp3Result2 = tmp3(8018);
  const result = tmp3Result2.prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
}
