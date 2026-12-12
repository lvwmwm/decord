// Module ID: 18050
// Function ID: 18051
// Name: useAnimatedAssetPadColor
// Dependencies: [5753, 2]
// Exports: useAnimatedAssetPadColor

// Module 18050 (useAnimatedAssetPadColor)
import useToken2 from "useToken" /* 5753 */;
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
