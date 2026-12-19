// Module ID: 16828
// Function ID: 16829
// Name: isPostMessageDisconnect
// Dependencies: [5985, 2]
// Exports: default

// Module 16828 (isPostMessageDisconnect)
import Constants from "Constants" /* 5985 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
