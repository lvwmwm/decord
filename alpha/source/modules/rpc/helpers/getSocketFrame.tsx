// Module ID: 7882
// Function ID: 7883
// Name: getSocketFrame
// Dependencies: [5508, 7883, 2]
// Exports: default

// Module 7882 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7883 */;
import FramesStore from "FramesStore" /* 5508 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
