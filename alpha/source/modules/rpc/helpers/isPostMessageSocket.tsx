// Module ID: 7870
// Function ID: 7871
// Name: isPostMessageSocket
// Dependencies: [6004, 2]
// Exports: default

// Module 7870 (isPostMessageSocket)
import Constants from "Constants" /* 6004 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
