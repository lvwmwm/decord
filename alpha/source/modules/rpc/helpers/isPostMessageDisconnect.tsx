// Module ID: 16517
// Function ID: 16518
// Name: isPostMessageDisconnect
// Dependencies: [5920, 2]
// Exports: default

// Module 16517 (isPostMessageDisconnect)
import Constants from "Constants" /* 5920 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
