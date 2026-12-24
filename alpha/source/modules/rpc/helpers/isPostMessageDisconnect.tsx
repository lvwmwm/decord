// Module ID: 16963
// Function ID: 16964
// Name: isPostMessageDisconnect
// Dependencies: [6083, 2]
// Exports: default

// Module 16963 (isPostMessageDisconnect)
import Constants from "Constants" /* 6083 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
