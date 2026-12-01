// Module ID: 7639
// Function ID: 7640
// Name: isPostMessageSocket
// Dependencies: [5798, 2]
// Exports: default

// Module 7639 (isPostMessageSocket)
import Constants from "Constants" /* 5798 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
