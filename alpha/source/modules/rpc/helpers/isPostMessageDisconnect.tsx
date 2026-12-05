// Module ID: 16332
// Function ID: 16333
// Name: isPostMessageDisconnect
// Dependencies: [5865, 2]
// Exports: default

// Module 16332 (isPostMessageDisconnect)
import Constants from "Constants" /* 5865 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
