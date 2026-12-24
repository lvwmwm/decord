// Module ID: 19535
// Function ID: 19536
// Name: ConjureProjectHeaderTitle
// Dependencies: [19, 21, 5396, 575, 5923, 15149, 1114, 11298, 2]
// Exports: default

// Module 19535 (ConjureProjectHeaderTitle)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import Text_Text from "Text/Text" /* 5923 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 11298 */;
import AnimatedPressableOpacityDefault from "AnimatedPressableOpacity" /* 15149 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let obj = { row: obj2, titleText: { flexShrink: 1 } };
obj2 = { flex: 1, marginEnd: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8 };
let closure_5 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(onPress) {
  let intl;
  let items;
  let project;
  let title;
  ({ project, title } = onPress);
  onPress = onPress.onPress;
  const tmp = closure_5();
  let str;
  const Text = Text_Text.Text;
  if (null == project) {
    str = "header";
  }
  const obj = { accessibilityRole: str, lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-md/medium", color: "text-default", style: tmp.titleText, children: title };
  const tmp2Result = _false(Text, obj);
  let tmp6 = tmp2Result;
  if (null != project) {
    const obj2 = { style: tmp.row, onPress, accessibilityRole: "button", accessibilityLabel: title, accessibilityHint: intl.string(intl2.t.hd0b7t), children: items };
    const tmp9 = AnimatedPressableOpacityDefault;
    intl = tmp3(1114).intl;
    const obj3 = { project, size: "title" };
    items = [_false(ConjureProjectIconDefault, obj3), tmp2Result];
    tmp6 = React3(tmp9, obj2);
  }
  return tmp6;
};
