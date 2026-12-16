// Module ID: 7853
// Function ID: 7854
// Name: waitForFrameSubscription
// Dependencies: [7854, 2]
// Exports: default

// Module 7853 (waitForFrameSubscription)
import getSocketFrameDefault from "getSocketFrame" /* 7854 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/waitForFrameSubscription.tsx");

export default function waitForFrameSubscription(waitForSubscription, arg1, arg2) {
  let closure_0 = arg1;
  return waitForSubscription.waitForSubscription(arg2, (socket) => {
    const tmp = getSocketFrameDefault(socket.socket);
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    return id === closure_0;
  }, 120000);
};
