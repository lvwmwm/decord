// Module ID: 7745
// Function ID: 7746
// Name: isPostMessageSocket
// Dependencies: [5883, 2]
// Exports: default

// Module 7745 (isPostMessageSocket)
import Constants from "Constants" /* 5883 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
