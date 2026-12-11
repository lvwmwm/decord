// Module ID: 7784
// Function ID: 7785
// Name: isPostMessageSocket
// Dependencies: [5920, 2]
// Exports: default

// Module 7784 (isPostMessageSocket)
import Constants from "Constants" /* 5920 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
