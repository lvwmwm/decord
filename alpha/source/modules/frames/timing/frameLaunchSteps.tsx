// Module ID: 7930
// Function ID: 7931
// Name: frameLaunchSteps
// Dependencies: [5, 5508, 5509, 7931, 7932, 7933, 5516, 7934, 5419, 7939, 2]
// Exports: prefetchFrameLaunch

// Module 7930 (frameLaunchSteps)
import FramesConstants from "FramesConstants" /* 5509 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import FramesStore from "FramesStore" /* 5508 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, type;

const makeFrameId = FramesConstants.makeFrameId;
let result = size.fileFinishedImporting("modules/frames/timing/frameLaunchSteps.tsx");

export function prefetchFrameLaunch(CONJURE_PREVIEW_PREFETCH, applicationId, conjurePreviewSurface) {
  let NOOP_FRAME_LAUNCH_TIMING;
  let tmp3;
  _require = applicationId;
  let closure_1 = conjurePreviewSurface;
  const tmp = makeFrameId(applicationId, conjurePreviewSurface);
  if (null != FramesStore.getFrame(tmp)) {
    const tmp11 = dependencyMap;
    NOOP_FRAME_LAUNCH_TIMING = require("noopFrameLaunchTiming").NOOP_FRAME_LAUNCH_TIMING;
    let tmp4 = dependencyMap;
    tmp3 = _require;
  } else {
    tmp3 = _require;
    tmp4 = dependencyMap;
    const obj = require("FrameLaunchTimingManager");
    NOOP_FRAME_LAUNCH_TIMING = obj.startLaunchTiming(CONJURE_PREVIEW_PREFETCH, tmp, applicationId, conjurePreviewSurface);
  }
  const span = NOOP_FRAME_LAUNCH_TIMING.span;
  const PROXY_TICKET = tmp3(7933).LaunchStep.PROXY_TICKET;
  _require = _asyncToGenerator(async (arg0) => {
    const status = arg0;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj5;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              type = tmp;
              c3 = 1;
              c4 = 1;
              const tmp19 = conjurePreviewSurface(closure_2_2[6])(type);
              const obj4 = { value: obj5.prefetchProxyTicket(status, tmp19, type.type), done: false };
              obj5 = status(closure_2_2[7]);
              return obj4;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            if (value.alreadyPrefetched) {
              status.setStatus(status(closure_2_2[5]).StepStatus.PREFETCHED);
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp11) {
          c4 = 3;
          throw tmp11;
        }
      }
    })();
  });
  const spanResult = span(PROXY_TICKET, function() {
    return closure_0(...arguments);
  });
  const tmp3Result = tmp3(5419);
  tmp3Result.ignoreErrors(spanResult);
  const tmp3Result2 = tmp3(7939);
  const result = tmp3Result2.prefetchFrameLaunchData(applicationId, NOOP_FRAME_LAUNCH_TIMING, { autoTrackExposure: true });
}
