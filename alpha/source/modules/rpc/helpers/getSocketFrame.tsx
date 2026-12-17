// Module ID: 7869
// Function ID: 7870
// Name: getSocketFrame
// Dependencies: [5506, 7870, 2]
// Exports: default

// Module 7869 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7870 */;
import FramesStore from "FramesStore" /* 5506 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
