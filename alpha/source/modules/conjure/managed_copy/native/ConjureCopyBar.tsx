// Module ID: 19826
// Function ID: 19827
// Name: ConjureCopyBar
// Dependencies: [19, 17, 21, 5398, 575, 8272, 11161, 12847, 5925, 2]
// Exports: default

// Module 19826 (ConjureCopyBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import InlineNotice2 from "InlineNotice" /* 8272 */;
import ConjureNativeCardSurfaceDefault from "ConjureNativeCardSurface" /* 11161 */;
import RefreshIcon2 from "RefreshIcon" /* 12847 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, icon: { alignSelf: "stretch", alignItems: "center", justifyContent: "center" }, label: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", columnGap: nativeDefault.space.PX_8, rowGap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(canSend) {
  let RefreshIcon;
  let bar;
  let closure_129_0;
  let items;
  let items1;
  let obj;
  let str2;
  let tmp5;
  function onPress() {
    return closure_1_0(action.prompt);
  }
  ({ bar, onSendPrompt: closure_129_0 } = canSend);
  canSend = canSend.canSend;
  const tmp = closure_6();
  const action = bar.action;
  if ("warning" !== bar.tone) {
    let tmp4Result;
    if ("critical" !== bar.tone) {
      let ICON_SUBTLE;
      const obj2 = { style: tmp.bar, children: items };
      const obj3 = { style: tmp.icon, children: React3(RefreshIcon, obj) };
      const tmp9 = ConjureNativeCardSurfaceDefault;
      RefreshIcon = RefreshIcon2.RefreshIcon;
      if ("positive" === bar.tone) {
        ICON_SUBTLE = tmp7(575).colors.ICON_FEEDBACK_POSITIVE;
      } else {
        ICON_SUBTLE = tmp7(575).colors.ICON_SUBTLE;
      }
      obj = { size: "md", color: ICON_SUBTLE };
      items = [React3(View, obj3), ];
      let str = "text-default";
      const obj4 = { style: tmp.label, children: items1 };
      const Text = tmp12(5925).Text;
      if ("positive" === bar.tone) {
        str = "text-feedback-positive";
      }
      const obj5 = { variant: "body-sm/semibold", color: str, children: bar.title };
      items1 = [React3(Text, obj5), ];
      let tmp10Result = null;
      if (null != bar.subtitle) {
        const obj6 = { variant: "body-sm/normal", color: "text-muted", children: bar.subtitle };
        tmp10Result = tmp10(tmp12(5925).Text, obj6);
      }
      items1[1] = tmp10Result;
      items[1] = hasOwnProperty(View, obj4);
      tmp4Result = tmp6(tmp9, obj2);
    }
    return tmp4Result;
  }
  const obj7 = { type: bar.tone, role: str2, message: bar.title, action: tmp5 };
  str2 = "status";
  const InlineNotice = InlineNotice2.InlineNotice;
  const tmp4 = React3;
  if ("critical" === bar.tone) {
    str2 = "alert";
  }
  tmp5 = undefined;
  if (null != action) {
    if (canSend) {
      tmp5 = { text: action.label, onPress };
      const obj8 = { text: action.label, onPress };
    }
  }
  tmp4Result = tmp4(InlineNotice, obj7);
};
