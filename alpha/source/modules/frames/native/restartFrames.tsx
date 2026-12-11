// Module ID: 14689
// Function ID: 14690
// Name: restartFrames
// Dependencies: [5432, 5433, 9895, 2]
// Exports: restartAppFrames

// Module 14689 (restartFrames)
import FramesConstants from "FramesConstants" /* 5433 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9895 */;
import FramesStore from "FramesStore" /* 5432 */;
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
