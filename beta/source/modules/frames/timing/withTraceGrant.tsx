// Module ID: 8008
// Function ID: 8009
// Name: withTraceGrant
// Dependencies: [8009, 8010, 2]
// Exports: withTraceGrant

// Module 8008 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 8009 */;
import frameLaunchTracing from "frameLaunchTracing" /* 8010 */;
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
