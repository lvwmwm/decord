// Module ID: 8000
// Function ID: 8001
// Name: frameLaunchSteps
// Dependencies: [5577, 5578, 8001, 8002, 8003, 2]
// Exports: prefetchFrameLaunch

// Module 8000 (frameLaunchSteps)
import FramesConstants from "FramesConstants" /* 5578 */;
import noopFrameLaunchTiming from "noopFrameLaunchTiming" /* 8001 */;
import FrameLaunchTimingManager from "FrameLaunchTimingManager" /* 8002 */;
import FramesStore from "FramesStore" /* 5577 */;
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
  const tmp3Result = tmp3(8003);
  tmp3Result.prefetchLaunchTicket(NOOP_FRAME_LAUNCH_TIMING, applicationId, conjurePreviewSurface);
  const tmp3Result2 = tmp3(8003);
  const result = tmp3Result2.prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
}
