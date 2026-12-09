// Module ID: 16390
// Function ID: 16391
// Name: isPostMessageDisconnect
// Dependencies: [5868, 2]
// Exports: default

// Module 16390 (isPostMessageDisconnect)
import Constants from "Constants" /* 5868 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
