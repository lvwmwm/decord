// Module ID: 16648
// Function ID: 16649
// Name: isPostMessageDisconnect
// Dependencies: [6004, 2]
// Exports: default

// Module 16648 (isPostMessageDisconnect)
import Constants from "Constants" /* 6004 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
