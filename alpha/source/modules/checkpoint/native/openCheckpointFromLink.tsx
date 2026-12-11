// Module ID: 15519
// Function ID: 15520
// Name: openCheckpointFromLink
// Dependencies: [5811, 6542, 12610, 2]
// Exports: openCheckpointFromLink

// Module 15519 (openCheckpointFromLink)
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5811 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6542 */;
import size from "module_2" /* 2 */;

const addPostConnectionCallback = PostConnectionCallbackStore.addPostConnectionCallback;
const result = size.fileFinishedImporting("modules/checkpoint/native/openCheckpointFromLink.tsx");

export function openCheckpointFromLink() {
  let tmp = addPostConnectionCallback(() => {
    const obj = CheckpointExperiments;
    const tmp = require;
    const tmp2 = dependencyMap;
    if (obj.getIsCheckpointEnabled("openCheckpointFromLink")) {
      const tmpResult = tmp(tmp2[2]);
      tmpResult.openCheckpoint("deep_link");
    }
  });
}
