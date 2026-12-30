// Module ID: 7959
// Function ID: 7960
// Name: isPostMessageSocket
// Dependencies: [6084, 2]
// Exports: default

// Module 7959 (isPostMessageSocket)
import Constants from "Constants" /* 6084 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
