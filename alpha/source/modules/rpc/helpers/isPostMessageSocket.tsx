// Module ID: 7855
// Function ID: 7856
// Name: isPostMessageSocket
// Dependencies: [5985, 2]
// Exports: default

// Module 7855 (isPostMessageSocket)
import Constants from "Constants" /* 5985 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
