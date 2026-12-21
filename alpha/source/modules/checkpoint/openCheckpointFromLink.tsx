// Module ID: 15392
// Function ID: 15393
// Name: openCheckpointFromLink
// Dependencies: [5880, 6612, 12991, 2]
// Exports: openCheckpointFromLink

// Module 15392 (openCheckpointFromLink)
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5880 */;
import CheckpointExperiments from "CheckpointExperiments" /* 6612 */;
import size from "module_2" /* 2 */;

const addPostConnectionCallback = PostConnectionCallbackStore.addPostConnectionCallback;
const result = size.fileFinishedImporting("modules/checkpoint/openCheckpointFromLink.tsx");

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
