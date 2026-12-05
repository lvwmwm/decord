// Module ID: 7726
// Function ID: 7727
// Name: isPostMessageSocket
// Dependencies: [5865, 2]
// Exports: default

// Module 7726 (isPostMessageSocket)
import Constants from "Constants" /* 5865 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
