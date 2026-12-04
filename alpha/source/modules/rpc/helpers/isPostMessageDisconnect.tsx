// Module ID: 16260
// Function ID: 16261
// Name: isPostMessageDisconnect
// Dependencies: [5894, 2]
// Exports: default

// Module 16260 (isPostMessageDisconnect)
import Constants from "Constants" /* 5894 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
