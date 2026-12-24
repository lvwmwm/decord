// Module ID: 7955
// Function ID: 7956
// Name: getSocketFrame
// Dependencies: [5579, 7956, 2]
// Exports: default

// Module 7955 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7956 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
