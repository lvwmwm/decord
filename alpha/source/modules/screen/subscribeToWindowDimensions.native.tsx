// Module ID: 13251
// Function ID: 13252
// Name: subscribeToWindowDimensions
// Dependencies: [1503, 2]
// Exports: default

// Module 13251 (subscribeToWindowDimensions)
import DimensionsStore from "DimensionsStore" /* 1503 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/screen/subscribeToWindowDimensions.native.tsx");

export default function subscribeToWindowDimensions(arg0) {
  let closure_0 = arg0;
  let str = arg1;
  if (arg1 === undefined) {
    str = "main";
  }
  return DimensionsStore.subscribe((arg0) => {
    closure_0(arg0.byAppEntry[str].windowDimensions, arg0.byAppEntry[str].windowDimensionsIgnoringKeyboard);
  });
};
