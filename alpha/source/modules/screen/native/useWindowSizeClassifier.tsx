// Module ID: 5449
// Function ID: 5450
// Name: useWindowSizeClassifier
// Dependencies: [5450, 1502, 2]
// Exports: default, getWindowHeightClassifier, getWindowSizeClassifier, useWindowHeightClassifier

// Module 5449 (useWindowSizeClassifier)
import useWindowDimensions from "useWindowDimensions" /* 1502 */;
import useBaseAppContainerDimensions from "useBaseAppContainerDimensions" /* 5450 */;
import size from "module_2" /* 2 */;

const useWindowDimensionsDefault = useWindowDimensions;
const useBaseAppContainerDimensionsDefault = useBaseAppContainerDimensions;

const WindowSizeClassifier = { SMALL: 0, [0]: "SMALL", NORMAL: 1, [1]: "NORMAL", LARGE: 2, [2]: "LARGE", XLARGE: 3, [3]: "XLARGE" };
const obj2 = { COMPACT: 0, [0]: "COMPACT", REGULAR: 1, [1]: "REGULAR" };
const result = size.fileFinishedImporting("modules/screen/native/useWindowSizeClassifier.tsx");

export default function useWindowSizeClassifier() {
  let XLARGE;
  const width = useBaseAppContainerDimensionsDefault().width;
  if (width <= 360) {
    XLARGE = obj.SMALL;
  } else if (width <= 600) {
    XLARGE = obj.NORMAL;
  } else if (width <= 840) {
    XLARGE = obj.LARGE;
  } else {
    XLARGE = obj.XLARGE;
  }
  return XLARGE;
};
export const WINDOW_SIZE_THRESHOLD_SMALL = 360;
export const WINDOW_SIZE_THRESHOLD_LARGE = 600;
export const WINDOW_SIZE_THRESHOLD_XLARGE = 840;
export const WINDOW_HEIGHT_THRESHOLD_COMPACT = 480;
export { WindowSizeClassifier };
export function getWindowSizeClassifier() {
  let XLARGE;
  const obj = useBaseAppContainerDimensions;
  const width = obj.getBaseAppContainerDimensions().width;
  if (width <= 360) {
    XLARGE = obj.SMALL;
  } else if (width <= 600) {
    XLARGE = obj.NORMAL;
  } else if (width <= 840) {
    XLARGE = obj.LARGE;
  } else {
    XLARGE = obj.XLARGE;
  }
  return XLARGE;
}
export const WindowHeightClassifier = obj2;
export function getWindowHeightClassifier() {
  let REGULAR;
  const obj = useWindowDimensions;
  if (obj.getWindowDimensions({ ignoreKeyboard: true }).height < 480) {
    REGULAR = obj2.COMPACT;
  } else {
    REGULAR = obj2.REGULAR;
  }
  return REGULAR;
}
export function useWindowHeightClassifier() {
  let REGULAR;
  if (useWindowDimensionsDefault({ ignoreKeyboard: true }).height < 480) {
    REGULAR = obj2.COMPACT;
  } else {
    REGULAR = obj2.REGULAR;
  }
  return REGULAR;
}
