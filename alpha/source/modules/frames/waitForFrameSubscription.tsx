// Module ID: 7724
// Function ID: 7725
// Name: waitForFrameSubscription
// Dependencies: [7725, 2]
// Exports: default

// Module 7724 (waitForFrameSubscription)
import getSocketFrameDefault from "getSocketFrame" /* 7725 */;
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
