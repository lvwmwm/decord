// Module ID: 16388
// Function ID: 16389
// Name: isPostMessageDisconnect
// Dependencies: [5866, 2]
// Exports: default

// Module 16388 (isPostMessageDisconnect)
import Constants from "Constants" /* 5866 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageDisconnect.tsx");

export default function isPostMessageDisconnect(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
