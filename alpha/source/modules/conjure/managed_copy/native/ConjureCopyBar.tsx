// Module ID: 19692
// Function ID: 19693
// Name: ConjureCopyBar
// Dependencies: [19, 17, 21, 5299, 575, 12701, 1114, 8170, 10999, 5827, 5841, 8173, 7008, 2]
// Exports: default

// Module 19692 (ConjureCopyBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import XSmallIcon from "XSmallIcon" /* 7008 */;
import ConjureNativeCardSurfaceDefault from "ConjureNativeCardSurface" /* 10999 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { bar: obj2, barWithActions: obj3, icon: { alignSelf: "stretch", alignItems: "center", justifyContent: "center" }, label: obj4, actions: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_4 };
obj4 = { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "baseline", columnGap: nativeDefault.space.PX_8, rowGap: nativeDefault.space.PX_4 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/managed_copy/native/ConjureCopyBar.tsx");

export default function ConjureCopyBar(arg0) {
  let bar;
  let canSend;
  let closure_129_0;
  let items1;
  let items2;
  let items3;
  let str3;
  let tmp10Result;
  let tmp18;
  function onPress() {
    return closure_1_0(action.prompt);
  }
  ({ bar, canSend, onSendPrompt: closure_129_0 } = arg0);
  const tmp = closure_6();
  const intl = intl2.intl;
  const action = bar.action;
  if ("warning" !== bar.tone) {
    if ("critical" !== bar.tone) {
      let tmp9;
      const bar2 = tmp.bar;
      const tmp8 = ConjureNativeCardSurfaceDefault;
      if (null != action || null != bar.onDismiss) {
        const items = [bar2, tmp.barWithActions];
        tmp9 = items;
      } else {
        tmp9 = bar2;
      }
      const tone = bar.tone;
      const obj = { style: tmp9, children: items1 };
      const obj2 = { style: tmp.icon, children: tmp10Result };
      if ("positive" === tone) {
        const obj3 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
        const RefreshIcon3 = tmp2(12701).RefreshIcon;
        tmp10Result = tmp10(RefreshIcon3, obj3);
      } else if ("info" === tone) {
        const obj4 = { size: "md", color: nativeDefault.colors.ICON_FEEDBACK_INFO };
        const RefreshIcon2 = tmp2(12701).RefreshIcon;
        tmp10Result = tmp10(RefreshIcon2, obj4);
      } else {
        const obj5 = { size: "md", color: nativeDefault.colors.ICON_SUBTLE };
        const RefreshIcon = tmp2(12701).RefreshIcon;
        tmp10Result = tmp10(RefreshIcon, obj5);
      }
      items1 = [React3(View, obj2), , ];
      let str2 = "text-default";
      const obj6 = { style: tmp.label, children: items2 };
      const Text = tmp2(5827).Text;
      if ("positive" === bar.tone) {
        str2 = "text-feedback-positive";
      }
      const obj7 = { variant: "body-sm/semibold", color: str2, children: bar.title };
      items2 = [React3(Text, obj7), ];
      let tmp10Result4 = null;
      if (null != bar.subtitle) {
        const obj8 = { variant: "body-sm/normal", color: "text-muted", children: bar.subtitle };
        tmp10Result4 = tmp10(tmp2(5827).Text, obj8);
      }
      items2[1] = tmp10Result4;
      items1[1] = hasOwnProperty(View, obj6);
      let tmp6Result = null;
      if (null != action || null != bar.onDismiss) {
        let tmp10Result5 = null;
        const obj9 = { style: tmp.actions, children: items3 };
        if (null != action) {
          const obj11 = {
            variant: null,
            size: "sm",
            text: null,
            disabled: !canSend,
            onPress() {
                      return closure_1_0(action.prompt);
                    }
          };
          ({ emphasis: obj10.variant, label: obj10.text } = action);
          tmp10Result5 = tmp10(tmp2(5841).Button, obj11);
        }
        items3 = [tmp10Result5, ];
        let tmp10Result6 = null;
        if (null != bar.onDismiss) {
          const obj12 = { accessibilityLabel: tmp4, icon: React3(XSmallIcon.XSmallIcon, { size: "sm" }), variant: "tertiary", size: "sm", onPress: bar.onDismiss };
          const IconButton = tmp2(8173).IconButton;
          tmp10Result6 = tmp10(IconButton, obj12);
        }
        items3[1] = tmp10Result6;
        tmp6Result = tmp6(tmp11, obj9);
      }
      items1[2] = tmp6Result;
      return hasOwnProperty(tmp8, obj);
    }
  }
  const obj13 = { type: bar.tone, role: str3, message: bar.title, action: tmp18 };
  str3 = "status";
  const InlineNotice = tmp2(8170).InlineNotice;
  const tmp17 = React3;
  if ("critical" === bar.tone) {
    str3 = "alert";
  }
  tmp18 = undefined;
  if (null != action) {
    if (canSend) {
      tmp18 = { text: action.label, onPress };
      const obj25 = { text: action.label, onPress };
    }
  }
  return tmp17(InlineNotice, obj13);
};
