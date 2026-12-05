// Module ID: 17858
// Function ID: 17859
// Name: useAnimatedAssetPadColor
// Dependencies: [5698, 2]
// Exports: useAnimatedAssetPadColor

// Module 17858 (useAnimatedAssetPadColor)
import useToken2 from "useToken" /* 5698 */;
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
