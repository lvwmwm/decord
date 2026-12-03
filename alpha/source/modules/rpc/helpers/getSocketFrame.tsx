// Module ID: 7687
// Function ID: 7688
// Name: getSocketFrame
// Dependencies: [5349, 7688, 2]
// Exports: default

// Module 7687 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7688 */;
import FramesStore from "FramesStore" /* 5349 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
