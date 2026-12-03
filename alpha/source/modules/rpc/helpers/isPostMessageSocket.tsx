// Module ID: 7688
// Function ID: 7689
// Name: isPostMessageSocket
// Dependencies: [5830, 2]
// Exports: default

// Module 7688 (isPostMessageSocket)
import Constants from "Constants" /* 5830 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
