// Module ID: 12195
// Function ID: 12196
// Name: FramePoolActionCreators
// Dependencies: [572, 2]
// Exports: updateFramePoolVisibility

// Module 12195 (FramePoolActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/FramePoolActionCreators.tsx");

export function updateFramePoolVisibility(frameId, hidden, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const obj = DispatcherDefault;
  const obj2 = { type: "FRAME_POOL_VISIBILITY_UPDATE", frameId, poolVisibility: hidden, allowHiddenAudio: flag };
  obj.dispatch(obj2);
}
