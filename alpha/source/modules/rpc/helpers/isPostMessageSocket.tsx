// Module ID: 7955
// Function ID: 7956
// Name: isPostMessageSocket
// Dependencies: [6083, 2]
// Exports: default

// Module 7955 (isPostMessageSocket)
import Constants from "Constants" /* 6083 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
