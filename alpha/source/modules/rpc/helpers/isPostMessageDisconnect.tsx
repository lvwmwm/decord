// Module ID: 16612
// Function ID: 16613
// Name: isPostMessageDisconnect
// Dependencies: [5989, 2]
// Exports: default

// Module 16612 (isPostMessageDisconnect)
import Constants from "Constants" /* 5989 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
