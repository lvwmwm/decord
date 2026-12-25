// Module ID: 19505
// Function ID: 19506
// Name: InsetFrame
// Dependencies: [19, 17, 21, 575, 5398, 2]
// Exports: InsetFrameCard

// Module 19505 (InsetFrame)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj3;
const View = react_native.View;
const jsx = Fragment.jsx;
const obj = { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
let createStyles = createStyles_mod;
const obj2 = { pane: { flex: 1 }, shadow: obj3, card: { flex: 1, borderRadius: nativeDefault.radii.xl - 1, overflow: "hidden" } };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, borderRadius: nativeDefault.radii.xl, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
({ flex: 1, borderRadius: nativeDefault.radii.xl - 1, overflow: "hidden" });
let closure_2 = createStyles(obj2);
const result = size.fileFinishedImporting("modules/conjure/shared/native/InsetFrame.tsx");

export const insetFrameStage = obj;
export function InsetFrameCard(bare) {
  let flag = bare.bare;
  const children = bare.children;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_2();
  return <View style={flag ? tmp.pane : tmp.shadow}>{null}</View>;
}
