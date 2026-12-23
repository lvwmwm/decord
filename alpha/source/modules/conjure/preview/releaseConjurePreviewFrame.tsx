// Module ID: 8021
// Function ID: 8022
// Name: releaseConjurePreviewFrame
// Dependencies: [1196, 8000, 8022, 8023, 2]
// Exports: default

// Module 8021 (releaseConjurePreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8000 */;
import frameRunsInBackgroundDefault from "frameRunsInBackground" /* 8022 */;
import leaveFrame from "leaveFrame" /* 8023 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/preview/releaseConjurePreviewFrame.tsx");

export default function releaseConjurePreviewFrame(prop) {
  const obj = conjurePreviewSurface;
  const conjureBuilderPreviewFrames = obj.getConjureBuilderPreviewFrames(prop);
  for (const item10013 of conjureBuilderPreviewFrames) {
    let tmp2 = item10013;
    if (!frameRunsInBackgroundDefault(item10013, UnsyncedUserSettingsStore)) {
      let obj2 = leaveFrame;
      let leaveFrameResult = obj2.leaveFrame(tmp2.id);
    }
    continue;
  }
};
