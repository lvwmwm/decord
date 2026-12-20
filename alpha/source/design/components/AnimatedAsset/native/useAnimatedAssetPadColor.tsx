// Module ID: 18358
// Function ID: 18359
// Name: useAnimatedAssetPadColor
// Dependencies: [5818, 2]
// Exports: useAnimatedAssetPadColor

// Module 18358 (useAnimatedAssetPadColor)
import useToken2 from "useToken" /* 5818 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("design/components/AnimatedAsset/native/useAnimatedAssetPadColor.tsx");

export function useAnimatedAssetPadColor(padColor) {
  let tmp = padColor;
  let tmp3;
  const useToken = useToken2.useToken;
  useToken2;
  if (typeof padColor !== "string") {
    tmp3 = tmp;
  }
  let str = useToken(tmp3);
  if (typeof tmp !== "string") {
    if (str == null) {
      str = "transparent";
    }
    tmp = str;
  }
  return tmp;
}
