// Module ID: 7754
// Function ID: 7755
// Name: getSocketFrame
// Dependencies: [5413, 7755, 2]
// Exports: default

// Module 7754 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7755 */;
import FramesStore from "FramesStore" /* 5413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
