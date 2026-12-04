// Module ID: 14138
// Function ID: 14139
// Name: restartFrames
// Dependencies: [6994, 6995, 10056, 2]
// Exports: restartAppFrames

// Module 14138 (restartFrames)
import FramesConstants from "FramesConstants" /* 6995 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10056 */;
import FramesStore from "FramesStore" /* 6994 */;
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
