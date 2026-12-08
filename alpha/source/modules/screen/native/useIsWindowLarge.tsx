// Module ID: 7272
// Function ID: 7273
// Name: useIsWindowLarge
// Dependencies: [5369, 2]
// Exports: default, getIsWindowLarge

// Module 7272 (useIsWindowLarge)
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5369 */;
import size from "module_2" /* 2 */;

const useWindowSizeClassifierDefault = useWindowSizeClassifier;

const result = size.fileFinishedImporting("modules/screen/native/useIsWindowLarge.tsx");

export default function useIsWindowLarge() {
  const tmp = useWindowSizeClassifierDefault();
  return tmp >= useWindowSizeClassifier.WindowSizeClassifier.LARGE;
};
export function getIsWindowLarge() {
  const obj = useWindowSizeClassifier;
  const windowSizeClassifier = obj.getWindowSizeClassifier();
  return windowSizeClassifier >= useWindowSizeClassifier.WindowSizeClassifier.LARGE;
}
