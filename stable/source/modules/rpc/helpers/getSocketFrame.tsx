// Module ID: 7695
// Function ID: 7696
// Name: getSocketFrame
// Dependencies: [6994, 7696, 2]
// Exports: default

// Module 7695 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7696 */;
import FramesStore from "FramesStore" /* 6994 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
