// Module ID: 7752
// Function ID: 7753
// Name: getSocketFrame
// Dependencies: [5413, 7753, 2]
// Exports: default

// Module 7752 (getSocketFrame)
import isPostMessageSocketDefault from "isPostMessageSocket" /* 7753 */;
import FramesStore from "FramesStore" /* 5413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getSocketFrame.tsx");

export default function getSocketFrame(context) {
  if (isPostMessageSocketDefault(context)) {
    return FramesStore.getFrameByEmbeddedContext(context.context, context.source.iframeId);
  }
};
