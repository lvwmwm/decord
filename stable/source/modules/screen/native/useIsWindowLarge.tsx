// Module ID: 7271
// Function ID: 7272
// Name: useIsWindowLarge
// Dependencies: [5368, 2]
// Exports: default, getIsWindowLarge

// Module 7271 (useIsWindowLarge)
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5368 */;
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
