// Module ID: 19334
// Function ID: 19335
// Name: ConjureProjectHeaderTitle
// Dependencies: [19, 17, 21, 5310, 575, 6936, 1114, 4451, 10963, 5831, 2]
// Exports: default

// Module 19334 (ConjureProjectHeaderTitle)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import Text_Text from "Text/Text" /* 5831 */;
import Pressables from "Pressables" /* 6936 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 10963 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const hitSlop = { top: 12, bottom: 12, left: 12, right: 12 };
let obj = { row: obj2, titleText: { flexShrink: 1 } };
obj2 = { maxWidth: "100%", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/projects/native/ConjureProjectHeaderTitle.tsx");

export default function ConjureProjectHeaderTitle(project) {
  let intl;
  let items;
  let obj3;
  let onPressIcon;
  let title;
  project = project.project;
  ({ title, onPressIcon } = project);
  const tmp = closure_7();
  let tmp4 = null;
  const obj = { style: tmp.row, children: items };
  const tmp2 = hasOwnProperty;
  const tmp3 = View;
  if (null != project) {
    const obj2 = { onPress: onPressIcon, hitSlop, accessibilityRole: "button", accessibilityLabel: intl.string(_modDef4451.FzfmQ8), children: React3(ConjureProjectIconDefault, obj3) };
    const PressableOpacity = Pressables.PressableOpacity;
    intl = intl2.intl;
    obj3 = { project, size: "title" };
    tmp4 = React3(PressableOpacity, obj2);
  }
  items = [tmp4, ];
  const obj4 = { accessibilityRole: "header", "aria-level": "1", lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-md/medium", color: "text-default", style: tmp.titleText, children: title };
  items[1] = React3(Text_Text.Text, obj4);
  return tmp2(tmp3, obj);
};
