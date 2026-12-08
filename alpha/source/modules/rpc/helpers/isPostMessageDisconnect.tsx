// Module ID: 16402
// Function ID: 16403
// Name: isPostMessageDisconnect
// Dependencies: [5869, 2]
// Exports: default

// Module 16402 (isPostMessageDisconnect)
import Constants from "Constants" /* 5869 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
