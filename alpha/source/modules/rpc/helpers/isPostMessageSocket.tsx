// Module ID: 7953
// Function ID: 7954
// Name: isPostMessageSocket
// Dependencies: [6081, 2]
// Exports: default

// Module 7953 (isPostMessageSocket)
import Constants from "Constants" /* 6081 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
