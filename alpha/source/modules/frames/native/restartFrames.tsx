// Module ID: 14620
// Function ID: 14621
// Name: restartFrames
// Dependencies: [5384, 5385, 9844, 2]
// Exports: restartAppFrames

// Module 14620 (restartFrames)
import FramesConstants from "FramesConstants" /* 5385 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9844 */;
import FramesStore from "FramesStore" /* 5384 */;
import size from "module_2" /* 2 */;

function restartFrame(frame) {
  const tmp = isLaunched(frame) && !frame.data.proxyTicketRefreshing;
  if (tmp) {
    const obj = FramesActionCreatorsDefault;
    const refreshProxyTicketResult = obj.refreshProxyTicket(frame.id);
    refreshProxyTicketResult.catch(() => {

    });
  }
}
const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/native/restartFrames.tsx");

export { restartFrame };
export function restartAppFrames(application_id) {
  if (null != application_id) {
    const allFrames = FramesStore.getAllFrames();
    for (const item10010 of allFrames) {
      if (item10010.applicationId === application_id) {
        let tmp8 = restartFrame(tmp5);
      }
      continue;
    }
  }
}
