// Module ID: 7730
// Function ID: 7731
// Name: getSocketFrame
// Dependencies: [5384, 7731, 2]
// Exports: default

// Module 7730 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7731 */;
import FramesStore from "FramesStore" /* 5384 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
