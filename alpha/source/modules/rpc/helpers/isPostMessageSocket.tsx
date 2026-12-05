// Module ID: 7755
// Function ID: 7756
// Name: isPostMessageSocket
// Dependencies: [5894, 2]
// Exports: default

// Module 7755 (isPostMessageSocket)
import Constants from "Constants" /* 5894 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
