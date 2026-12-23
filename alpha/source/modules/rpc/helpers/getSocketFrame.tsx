// Module ID: 7954
// Function ID: 7955
// Name: getSocketFrame
// Dependencies: [5579, 7955, 2]
// Exports: default

// Module 7954 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7955 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
