// Module ID: 12671
// Function ID: 12672
// Name: ConjureRecipientFrame
// Dependencies: [19, 17, 5481, 21, 5299, 575, 1502, 12672, 12675, 12677, 12681, 6769, 5826, 5827, 1114, 4434, 5841, 12683, 12685, 2]
// Exports: ConjureShareIncludes, default

// Module 12671 (ConjureRecipientFrame)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import _modDef4434 from "module_4434" /* 4434 */;
import FramesConstants from "FramesConstants" /* 5481 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import Text_Text from "Text/Text" /* 5827 */;
import ActivityIndicator_ActivityIndicator from "ActivityIndicator/ActivityIndicator" /* 6769 */;
import useConjureRecipientFrameDefault from "useConjureRecipientFrame" /* 12672 */;
import useInlineFrameOAuthNavigationDefault from "useInlineFrameOAuthNavigation" /* 12675 */;
import FrameRenderTargetDefault from "FrameRenderTarget" /* 12677 */;
import FrameStackLevel from "FrameStackLevel" /* 12681 */;
import conjureShareIncludesDefault from "conjureShareIncludes" /* 12683 */;
import conjurePublishIncludeIcons from "conjurePublishIncludeIcons" /* 12685 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, label;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
const View = react_native.View;
const FrameLayoutModes = FramesConstants.FrameLayoutModes;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { stage: obj2, notice: obj3, rows: obj4, row: obj5, name: { flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, marginHorizontal: -nativeDefault.space.PX_16, justifyContent: "center" };
createStyles = createStyles.createStyles;
obj3 = { padding: nativeDefault.space.PX_12 };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderRadius: nativeDefault.radii.sm };
obj5 = { padding: nativeDefault.space.PX_12 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/share/native/ConjureRecipientFrame.tsx");

export default function ConjureRecipientFrame(shared) {
  let demo;
  let frameId;
  let intl;
  let intl2;
  let items;
  let items1;
  let obj4;
  let retry;
  let state;
  let tmp15;
  let tmp8Result;
  const height = useWindowDimensionsDefault().height;
  const tmp3 = closure_7();
  ({ demo, state, frameId, retry } = useConjureRecipientFrameDefault(shared));
  let id = null;
  useConjureRecipientFrameDefault(shared);
  const tmp5 = useInlineFrameOAuthNavigationDefault;
  if (!demo) {
    id = null;
    if ("ready" === state) {
      id = shared.shared.application.id;
    }
  }
  tmp5(id);
  const obj = { style: items, children: tmp8Result };
  items = [tmp3.stage, ];
  const obj2 = { height: 0.46 * height };
  items[1] = obj2;
  if ("ready" === state) {
    const obj3 = { frameId, level: FrameStackLevel.FrameStackLevel.AboveAppContent, presentation: obj4 };
    obj4 = { layoutMode: FrameLayoutModes.FOCUSED };
    const tmpResult = FrameRenderTargetDefault;
    tmp8Result = tmp10(tmpResult, obj3);
    tmp15 = require;
  } else if ("loading" === state) {
    tmp8Result = tmp10(ActivityIndicator_ActivityIndicator.ActivityIndicator, {});
    tmp15 = require;
  } else {
    let ierTQT;
    tmp15 = require;
    const obj5 = { spacing: nativeDefault.space.PX_12, align: "center", style: tmp3.notice, children: items1 };
    const Stack = Stack_Stack.Stack;
    const Text2 = Text_Text.Text;
    const intl3 = intl4.intl;
    const string = intl3.string;
    if ("pending" === state) {
      ierTQT = tmp(4434).ierTQT;
    } else {
      const tmpResult2 = _modDef4434;
      ierTQT = demo ? tmpResult2.X0c9Bw : tmpResult2.yP8QfR;
    }
    const obj6 = { variant: "body-md/normal", color: "text-default", accessibilityRole: "alert", children: string(ierTQT) };
    items1 = [hasOwnProperty(Text2, obj6), ];
    let tmp10Result3 = null;
    if ("failed" === state) {
      const obj7 = { variant: "secondary", size: "sm", text: intl.string(tmp15(1114).t["5911Lb"]), onPress: retry };
      const Button = tmp15(5841).Button;
      intl = tmp15(1114).intl;
      tmp10Result3 = tmp10(Button, obj7);
    }
    items1[1] = tmp10Result3;
    tmp8Result = tmp8(Stack, obj5);
  }
  const children = [hasOwnProperty(View, obj), ];
  let tmp10Result4 = null;
  if (demo) {
    const obj8 = { variant: "body-sm/normal", color: "text-subtle", style: tmp3.notice, children: intl2.string(_modDef4434["cYSEh+"]) };
    const Text = tmp15(5827).Text;
    intl2 = tmp15(1114).intl;
    tmp10Result4 = tmp10(Text, obj8);
  }
  children[1] = tmp10Result4;
  return metroRequire(View, { children });
};
export function ConjureShareIncludes(shared) {
  let closure_0;
  let intl;
  let items;
  shared = shared.shared;
  let tmp = closure_7();
  _require = tmp;
  let tmp3 = dependencyMap;
  const arr = conjureShareIncludesDefault(shared.project, shared.application.name);
  let tmp4 = null;
  if (0 !== arr.length) {
    let tmp5 = closure_6;
    let obj = { spacing: tmp2(575).space.PX_8, children: items };
    let Stack = require("Stack/Stack").Stack;
    let obj2 = { variant: "body-sm/medium", color: "text-subtle", children: intl.string(tmp2(4434).BqNMms) };
    const Text = require("Text/Text").Text;
    intl = require("intl").intl;
    items = [closure_5(Text, obj2), ];
    let obj3 = {
      style: tmp.rows,
      children: arr.map((label) => {
          let hint;
          let icon;
          let items;
          ({ icon, hint } = label);
          label = label.label;
          const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_8, style: closure_0.row, children: items };
          const tmp3 = conjurePublishIncludeIcons.INCLUDE_ICONS[icon];
          const Stack = Stack_Stack.Stack;
          items = [, , ];
          const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
          items[0] = hasOwnProperty(tmp3, obj2);
          const obj3 = { variant: "body-md/medium", color: "text-default", style: closure_0.name, lineClamp: 1, children: label };
          items[1] = hasOwnProperty(Text_Text.Text, obj3);
          let tmp5Result = null;
          const tmp4 = metroRequire;
          const tmp5 = hasOwnProperty;
          if (null != hint) {
            const obj4 = { variant: "body-xs/normal", color: "text-subtle", children: hint };
            tmp5Result = tmp5(Text_Text.Text, obj4);
          }
          items[2] = tmp5Result;
          return tmp4(Stack, obj, icon);
        })
    };
    items[1] = closure_5(View, obj3);
    tmp4 = closure_6(Stack, obj);
  }
  return tmp4;
}
