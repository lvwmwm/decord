// Module ID: 19599
// Function ID: 19600
// Name: ConjureProjectHeaderTitle
// Dependencies: [19, 17, 21, 5398, 575, 5926, 1114, 4499, 15222, 11303, 2]
// Exports: default

// Module 19599 (ConjureProjectHeaderTitle)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import Text_Text from "Text/Text" /* 5926 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11303 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15222 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { row: obj2, titles: { flex: 1, minWidth: 0, justifyContent: "center" }, titleText: { flexShrink: 1 } };
obj2 = { flex: 1, marginEnd: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8 };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  let intl2;
  let items;
  let items1;
  let project;
  let title;
  ({ project, title } = onPress);
  onPress = onPress.onPress;
  const tmp = closure_6();
  if (null == project) {
    const obj = { accessibilityRole: "header", lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-md/medium", color: "text-default", style: tmp.titleText, children: title };
    return React3(Text_Text.Text, obj);
  } else {
    const intl = intl3.intl;
    const stringResult = intl.string(_modDef4499.wU9cFe);
    const _HermesInternal = HermesInternal;
    const obj2 = { style: tmp.row, onPress, accessibilityRole: "button", accessibilityLabel: "" + title + ", " + stringResult, accessibilityHint: intl2.string(intl3.t.hd0b7t), children: items };
    const tmp10 = AnimatedPressableOpacityDefault;
    intl2 = intl3.intl;
    const obj3 = { project, size: "list" };
    items = [React3(ConjureProjectIconDefault, obj3), ];
    const obj4 = { style: tmp.titles, children: items1 };
    const obj5 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-sm/semibold", color: "text-default", children: title };
    items1 = [React3(Text_Text.Text, obj5), ];
    const obj6 = { lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/medium", color: "text-muted", children: stringResult };
    items1[1] = React3(Text_Text.Text, obj6);
    items[1] = hasOwnProperty(View, obj4);
    return hasOwnProperty(tmp10, obj2);
  }
};
