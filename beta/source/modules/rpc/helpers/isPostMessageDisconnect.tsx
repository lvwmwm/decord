// Module ID: 15991
// Function ID: 15992
// Name: isPostMessageDisconnect
// Dependencies: [5798, 2]
// Exports: default

// Module 15991 (isPostMessageDisconnect)
import Constants from "Constants" /* 5798 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
