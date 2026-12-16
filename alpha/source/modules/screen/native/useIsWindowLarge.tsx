// Module ID: 7396
// Function ID: 7397
// Name: useIsWindowLarge
// Dependencies: [5485, 2]
// Exports: default, getIsWindowLarge

// Module 7396 (useIsWindowLarge)
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5485 */;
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
