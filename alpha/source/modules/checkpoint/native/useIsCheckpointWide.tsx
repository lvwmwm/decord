// Module ID: 12605
// Function ID: 12606
// Name: useIsCheckpointWide
// Dependencies: [1498, 2]
// Exports: default

// Module 12605 (useIsCheckpointWide)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1498 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
const result = size.fileFinishedImporting("modules/checkpoint/native/useIsCheckpointWide.tsx");

export default function useIsCheckpointWide() {
  size = useWindowDimensionsDefault({ ignoreKeyboard: true });
  return size.width / size.height >= 1.2;
};
export const CHECKPOINT_WIDE_MAX_WIDTH = 880;
