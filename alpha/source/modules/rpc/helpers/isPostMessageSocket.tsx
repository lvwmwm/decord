// Module ID: 7883
// Function ID: 7884
// Name: isPostMessageSocket
// Dependencies: [6013, 2]
// Exports: default

// Module 7883 (isPostMessageSocket)
import Constants from "Constants" /* 6013 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
