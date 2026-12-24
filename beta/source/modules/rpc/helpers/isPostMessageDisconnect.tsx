// Module ID: 16951
// Function ID: 16952
// Name: isPostMessageDisconnect
// Dependencies: [6081, 2]
// Exports: default

// Module 16951 (isPostMessageDisconnect)
import Constants from "Constants" /* 6081 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
