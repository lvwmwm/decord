// Module ID: 18685
// Function ID: 18686
// Name: SoundboardNewIcon
// Dependencies: [19, 17, 21, 575, 5906, 18686, 18687, 2]
// Exports: SoundboardNewIcon

// Module 18685 (SoundboardNewIcon)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import BaseIconImage3 from "BaseIconImage" /* 5906 */;
import AssetRegistry from "AssetRegistry" /* 18686 */;
import AssetRegistry2 from "AssetRegistry" /* 18687 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const result = size.fileFinishedImporting("design/components/Icon/native/redesign/generated/SoundboardNewIcon.tsx");

export function SoundboardNewIcon(secondaryColor) {
  let color;
  let items;
  let items2;
  let style;
  ({ style, color } = secondaryColor);
  if (color === undefined) {
    color = nativeDefault.colors.INTERACTIVE_ICON_DEFAULT;
  }
  let ICON_BRAND = secondaryColor.secondaryColor;
  if (ICON_BRAND === undefined) {
    ICON_BRAND = nativeDefault.colors.ICON_BRAND;
  }
  const merged = Object.assign(secondaryColor, Object.assign({ style: 0, color: 0, secondaryColor: 0 }));
  const obj = { children: items };
  const obj2 = { source: AssetRegistry, color, style };
  const BaseIconImage = BaseIconImage3.BaseIconImage;
  const merged1 = Object.assign(merged);
  items = [React3(BaseIconImage, obj2), ];
  const obj3 = { source: AssetRegistry2, color: ICON_BRAND, style: items2 };
  const BaseIconImage2 = BaseIconImage3.BaseIconImage;
  const items1 = [style];
  items2 = [];
  items2[HermesBuiltin.arraySpread(items2, items1.flat(), 0)] = { position: "absolute", top: 0 };
  const merged2 = Object.assign(merged);
  items[1] = React3(BaseIconImage2, obj3);
  return hasOwnProperty(View, obj);
}
