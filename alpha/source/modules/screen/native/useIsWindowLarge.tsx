// Module ID: 7228
// Function ID: 7229
// Name: useIsWindowLarge
// Dependencies: [5334, 2]
// Exports: default, getIsWindowLarge

// Module 7228 (useIsWindowLarge)
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5334 */;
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
