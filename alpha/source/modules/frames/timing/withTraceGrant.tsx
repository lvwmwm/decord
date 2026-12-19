// Module ID: 7910
// Function ID: 7911
// Name: withTraceGrant
// Dependencies: [7911, 7912, 2]
// Exports: withTraceGrant

// Module 7910 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 7911 */;
import frameLaunchTracing from "frameLaunchTracing" /* 7912 */;
import size from "module_2" /* 2 */;

const TRACE_GRANT_PARAM = FrameTraceGrantConstants.TRACE_GRANT_PARAM;
let result = size.fileFinishedImporting("modules/frames/timing/withTraceGrant.tsx");

export function withTraceGrant(arg0) {
  const obj = frameLaunchTracing;
  const launchTraceGrant = obj.getLaunchTraceGrant();
  if (null == launchTraceGrant) {
    return arg0;
  } else {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const str = new URL(arg0);
      const searchParams = str.searchParams;
      const result = searchParams.set(TRACE_GRANT_PARAM, launchTraceGrant);
      return str.toString();
    } catch (err) {
      return arg0;
    }
  }
}
