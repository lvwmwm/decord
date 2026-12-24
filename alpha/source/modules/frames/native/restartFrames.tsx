// Module ID: 15130
// Function ID: 15131
// Name: restartFrames
// Dependencies: [5579, 5580, 10109, 2]
// Exports: restartAppFrames

// Module 15130 (restartFrames)
import FramesConstants from "FramesConstants" /* 5580 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10109 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

function restartFrame(frame, arg1) {
  const tmp = isLaunched(frame) && !frame.data.proxyTicketRefreshing;
  if (tmp) {
    const obj = FramesActionCreatorsDefault;
    const refreshProxyTicketResult = obj.refreshProxyTicket(frame.id, arg1);
    refreshProxyTicketResult.catch(() => {

    });
  }
}
const isLaunched = FramesConstants.isLaunched;
const result = size.fileFinishedImporting("modules/frames/native/restartFrames.tsx");

export { restartFrame };
export function restartAppFrames(application_id, arg1) {
  if (null != application_id) {
    const allFrames = FramesStore.getAllFrames();
    for (const item10011 of allFrames) {
      if (item10011.applicationId === application_id) {
        let tmp8 = restartFrame(tmp5, arg1);
      }
      continue;
    }
  }
}
