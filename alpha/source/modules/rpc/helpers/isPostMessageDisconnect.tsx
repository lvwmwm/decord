// Module ID: 16953
// Function ID: 16954
// Name: isPostMessageDisconnect
// Dependencies: [6083, 2]
// Exports: default

// Module 16953 (isPostMessageDisconnect)
import Constants from "Constants" /* 6083 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
