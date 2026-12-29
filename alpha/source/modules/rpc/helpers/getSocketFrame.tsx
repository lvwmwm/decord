// Module ID: 7956
// Function ID: 7957
// Name: getSocketFrame
// Dependencies: [5579, 7957, 2]
// Exports: default

// Module 7956 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7957 */;
import FramesStore from "FramesStore" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
