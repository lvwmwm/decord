// Module ID: 9318
// Function ID: 9319
// Name: useIsWindowSmall
// Dependencies: [5546, 2]
// Exports: default, useIsWindowSmall

// Module 9318 (useIsWindowSmall)
import useWindowSizeClassifier from "useWindowSizeClassifier" /* 5546 */;
import size from "module_2" /* 2 */;

const useWindowSizeClassifierDefault = useWindowSizeClassifier;

const result = size.fileFinishedImporting("modules/screen/native/useIsWindowSmall.tsx");

export default function getIsWindowSmall() {
  const obj = useWindowSizeClassifier;
  const windowSizeClassifier = obj.getWindowSizeClassifier();
  return windowSizeClassifier <= useWindowSizeClassifier.WindowSizeClassifier.SMALL;
};
export function useIsWindowSmall() {
  const tmp = useWindowSizeClassifierDefault();
  return tmp <= useWindowSizeClassifier.WindowSizeClassifier.SMALL;
}
