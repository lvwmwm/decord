// Module ID: 16771
// Function ID: 16772
// Name: isPostMessageDisconnect
// Dependencies: [6013, 2]
// Exports: default

// Module 16771 (isPostMessageDisconnect)
import Constants from "Constants" /* 6013 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
