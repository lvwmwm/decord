// Module ID: 7729
// Function ID: 7730
// Name: isPostMessageSocket
// Dependencies: [5868, 2]
// Exports: default

// Module 7729 (isPostMessageSocket)
import Constants from "Constants" /* 5868 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
