// Module ID: 12805
// Function ID: 12806
// Name: useIsCheckpointWide
// Dependencies: [1500, 2]
// Exports: default

// Module 12805 (useIsCheckpointWide)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
const result = size.fileFinishedImporting("modules/checkpoint/native/useIsCheckpointWide.tsx");

export default function useIsCheckpointWide() {
  size = useWindowDimensionsDefault({ ignoreKeyboard: true });
  return size.width / size.height >= 1.2;
};
export const CHECKPOINT_WIDE_MAX_WIDTH = 880;
