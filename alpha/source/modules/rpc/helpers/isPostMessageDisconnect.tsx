// Module ID: 16471
// Function ID: 16472
// Name: isPostMessageDisconnect
// Dependencies: [5917, 2]
// Exports: default

// Module 16471 (isPostMessageDisconnect)
import Constants from "Constants" /* 5917 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
