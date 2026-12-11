// Module ID: 7779
// Function ID: 7780
// Name: isPostMessageSocket
// Dependencies: [5917, 2]
// Exports: default

// Module 7779 (isPostMessageSocket)
import Constants from "Constants" /* 5917 */;
import size from "module_2" /* 2 */;

const TransportTypes = Constants.TransportTypes;
const result = size.fileFinishedImporting("modules/rpc/helpers/isPostMessageSocket.tsx");

export default function isPostMessageSocket(source) {
  return source.source.type === TransportTypes.POST_MESSAGE;
};
