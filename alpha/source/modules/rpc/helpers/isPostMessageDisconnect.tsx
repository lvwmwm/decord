// Module ID: 15990
// Function ID: 15991
// Name: isPostMessageDisconnect
// Dependencies: [5797, 2]
// Exports: default

// Module 15990 (isPostMessageDisconnect)
import Constants from "Constants" /* 5797 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
