// Module ID: 16429
// Function ID: 16430
// Name: isPostMessageDisconnect
// Dependencies: [5883, 2]
// Exports: default

// Module 16429 (isPostMessageDisconnect)
import Constants from "Constants" /* 5883 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
