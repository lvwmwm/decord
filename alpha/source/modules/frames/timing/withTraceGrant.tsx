// Module ID: 7796
// Function ID: 7797
// Name: withTraceGrant
// Dependencies: [7797, 7798, 2]
// Exports: withTraceGrant

// Module 7796 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 7798 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7797 */;
import size from "module_2" /* 2 */;

const TRACE_GRANT_PARAM = FrameTraceGrantConstants.TRACE_GRANT_PARAM;
let result = size.fileFinishedImporting("modules/frames/timing/withTraceGrant.tsx");

export function withTraceGrant(arg0) {
  const grant = FrameTraceGrantStore.getGrant();
  if (null == grant) {
    return arg0;
  } else {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const str = new URL(arg0);
      const searchParams = str.searchParams;
      const result = searchParams.set(TRACE_GRANT_PARAM, grant);
      return str.toString();
    } catch (err) {
      return arg0;
    }
  }
}
