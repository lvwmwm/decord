// Module ID: 19827
// Function ID: 19828
// Name: ConjureCopyBar
// Dependencies: [19, 17, 21, 5398, 575, 8272, 11161, 12847, 5925, 5939, 1114, 4499, 2]
// Exports: default

// Module 19827 (ConjureCopyBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5925 */;
import InlineNotice2 from "InlineNotice" /* 8272 */;
import ConjureNativeCardSurfaceDefault from "ConjureNativeCardSurface" /* 11161 */;
import RefreshIcon2 from "RefreshIcon" /* 12847 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { bar: obj2, icon: { alignSelf: "stretch", alignItems: "center", justifyContent: "center" }, label: { flex: 1, flexDirection: "column", alignItems: "flex-start" } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_12 };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(arg0) {
  let RefreshIcon;
  let bar;
  let canSend;
  let checking;
  let closure_129_0;
  let intl;
  let items;
  let items1;
  let obj4;
  let str;
  let tmp6;
  function onPress() {
    return closure_1_0(action.prompt);
  }
  ({ bar, canSend, onSendPrompt: closure_129_0 } = arg0);
  const tmp = closure_6();
  const action = bar.action;
  if ("warning" !== bar.tone) {
    let tmp5Result;
    if ("critical" !== bar.tone) {
      const obj2 = { style: tmp.bar, children: items };
      const obj3 = { style: tmp.icon, children: React3(RefreshIcon, obj4) };
      obj4 = { size: "md", color: nativeDefault.colors.ICON_SUBTLE };
      const tmp10 = ConjureNativeCardSurfaceDefault;
      RefreshIcon = RefreshIcon2.RefreshIcon;
      items = [React3(View, obj3), , ];
      const obj5 = { style: tmp.label, children: items1 };
      const obj6 = { variant: "body-sm/semibold", color: "text-default", children: bar.title };
      items1 = [React3(Text_Text.Text, obj6), ];
      let tmp11Result = null;
      const tmp12 = View;
      const tmp8 = importDefault;
      if (null != bar.subtitle) {
        const obj = { variant: "body-xs/normal", color: "text-muted", children: bar.subtitle };
        tmp11Result = tmp11(tmp13(5925).Text, obj);
      }
      items1[1] = tmp11Result;
      items[1] = hasOwnProperty(tmp12, obj5);
      let tmp11Result2 = null;
      if (null != bar.onCheckNow) {
        const obj7 = { size: "sm", variant: "secondary", text: intl.string(tmp8(4499).LcB5xx), loading: bar.checking, disabled: checking, onPress: bar.onCheckNow };
        const Button = tmp13(5939).Button;
        intl = tmp13(1114).intl;
        checking = !canSend;
        if (canSend) {
          checking = bar.checking;
        }
        tmp11Result2 = tmp11(Button, obj7);
      }
      items[2] = tmp11Result2;
      tmp5Result = tmp7(tmp10, obj2);
    }
    return tmp5Result;
  }
  const obj8 = { type: bar.tone, role: str, message: bar.title, action: tmp6 };
  str = "status";
  const InlineNotice = InlineNotice2.InlineNotice;
  const tmp5 = React3;
  if ("critical" === bar.tone) {
    str = "alert";
  }
  tmp6 = undefined;
  if (null != action) {
    if (canSend) {
      tmp6 = { text: action.label, onPress };
      const obj9 = { text: action.label, onPress };
    }
  }
  tmp5Result = tmp5(InlineNotice, obj8);
};
