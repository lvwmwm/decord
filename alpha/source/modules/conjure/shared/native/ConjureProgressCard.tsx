// Module ID: 10995
// Function ID: 10996
// Name: ConjureProgressCard
// Dependencies: [19, 17, 21, 5327, 575, 10996, 5855, 7778, 7075, 2]
// Exports: default

// Module 10995 (ConjureProgressCard)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5855 */;
import CircleXIcon2 from "CircleXIcon" /* 7075 */;
import CircleCheckIcon2 from "CircleCheckIcon" /* 7778 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 10996 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
({ ActivityIndicator: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, header: obj3, heading: obj4, steps: obj5, stepRow: obj6, stepIcon: { width: 20, height: 20, alignItems: "center", justifyContent: "center" }, pendingDot: size, stepText: obj7 };
obj2 = { gap: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4 = { flex: 1, gap: nativeDefault.space.PX_4 };
obj5 = { gap: nativeDefault.space.PX_12, padding: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 };
size = { width: 6, height: 6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.TEXT_MUTED, opacity: 0.45 };
obj7 = { flex: 1, gap: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureProgressCard.tsx");

export default function ConjureProgressCard(arg0) {
  let closure_0;
  let error;
  let items;
  let items1;
  let items2;
  let project;
  let steps;
  let subtitle;
  let title;
  ({ steps, error } = arg0);
  ({ project, title, subtitle } = arg0);
  const tmp = closure_7();
  _require = tmp;
  let obj = { style: tmp.card, children: items2 };
  let obj2 = { style: tmp.header, children: items };
  const tmp2 = closure_6;
  const tmp4 = closure_5;
  items = [closure_5(ConjureProjectIconDefault, { project, size: "header" }), ];
  let obj3 = { style: tmp.heading, children: items1 };
  items1 = [closure_5(require("Text/Text").Text, { variant: "heading-md/semibold", color: "text-strong", lineClamp: 1, children: title }), closure_5(require("Text/Text").Text, { variant: "body-sm/normal", color: "text-subtle", children: subtitle })];
  items[1] = closure_6(closure_4, obj3);
  items2 = [closure_6(closure_4, obj2), , ];
  let obj4 = {
    style: tmp.steps,
    children: steps.map((status) => {
      let items;
      let items1;
      let str3;
      let tmp4Result;
      const obj = { style: closure_0.stepRow, children: items };
      const obj2 = { style: closure_0.stepIcon, children: tmp4Result };
      if ("done" === status.status) {
        const obj3 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
        const CircleCheckIcon = CircleCheckIcon2.CircleCheckIcon;
        tmp4Result = tmp4(CircleCheckIcon, obj3);
      } else if ("active" === status.status) {
        tmp4Result = tmp4(_false, { size: "small" });
      } else if ("failed" === status.status) {
        const obj4 = { size: "xs", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
        const CircleXIcon = CircleXIcon2.CircleXIcon;
        tmp4Result = tmp4(CircleXIcon, obj4);
      } else {
        const obj5 = { style: closure_0.pendingDot };
        tmp4Result = tmp4(tmp2, obj5);
      }
      items = [hasOwnProperty(React3, obj2), ];
      let str2 = "body-sm/medium";
      const obj6 = { style: closure_0.stepText, children: items1 };
      const Text = Text_Text.Text;
      if ("active" === status.status) {
        str2 = "body-sm/semibold";
      }
      const obj7 = { variant: str2, color: str3, children: status.label };
      str3 = "text-muted";
      if ("pending" !== status.status) {
        let str4 = "text-strong";
        if ("failed" === status.status) {
          str4 = "text-feedback-critical";
        }
        str3 = str4;
      }
      items1 = [hasOwnProperty(Text, obj7), ];
      let tmp4Result2 = null;
      if (null != status.detail) {
        const obj8 = { variant: "body-xs/normal", color: "text-subtle", children: status.detail };
        tmp4Result2 = tmp4(Text_Text.Text, obj8);
      }
      items1[1] = tmp4Result2;
      items[1] = metroRequire(React3, obj6);
      return metroRequire(React3, obj, status.id);
    })
  };
  items2[1] = closure_5(closure_4, obj4);
  let tmp4Result = null;
  const tmp3 = closure_4;
  const tmp6 = _require;
  if (null != error) {
    let obj5 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: error };
    tmp4Result = tmp4(tmp6(5855).Text, obj5);
  }
  items2[2] = tmp4Result;
  return tmp2(tmp3, obj);
};
