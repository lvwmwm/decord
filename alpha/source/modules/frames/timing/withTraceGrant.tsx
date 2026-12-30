// Module ID: 8022
// Function ID: 8023
// Name: withTraceGrant
// Dependencies: [8023, 8024, 2]
// Exports: withTraceGrant

// Module 8022 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 8023 */;
import frameLaunchTracing from "frameLaunchTracing" /* 8024 */;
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
