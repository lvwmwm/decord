// Module ID: 7785
// Function ID: 7786
// Name: isPostMessageSocket
// Dependencies: [5920, 2]
// Exports: default

// Module 7785 (isPostMessageSocket)
import Constants from "Constants" /* 5920 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
