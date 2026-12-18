// Module ID: 10916
// Function ID: 10917
// Name: PromoSheet
// Dependencies: [109, 19, 17, 21, 5327, 575, 5846, 7748, 8978, 8144, 5882, 1089, 7505, 5854, 10917, 5855, 2]
// Exports: PromoSheet

// Module 10916 (PromoSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useMeasuredLayoutDefault from "useMeasuredLayout" /* 8978 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let tmp4;
const LinearGradientDefault = tmp4(5882);
let closure_3 = ["title", "description", "illustration", "graphic", "gradientColor", "actions", "children"];
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  let obj2;
  const obj = { content: { paddingHorizontal: 20, position: "relative" }, contentWithFooter: obj2, footer: { paddingHorizontal: nativeDefault.space.PX_20, paddingBottom: paddingBottom2, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND }, footerFade: { height: nativeDefault.space.PX_24 }, title: { textAlign: "center" }, description: { textAlign: "center" }, illustration: { alignSelf: "stretch", alignItems: "center" }, graphic: { alignSelf: "center", maxWidth: nativeDefault.modules.mobile.PROMO_SHEET_GRAPHIC_MAX_WIDTH } };
  obj2 = { marginBottom: 0, paddingBottom };
  ({ paddingHorizontal: nativeDefault.space.PX_20, paddingBottom: paddingBottom2, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND });
  ({ height: nativeDefault.space.PX_24 });
  ({ alignSelf: "center", maxWidth: nativeDefault.modules.mobile.PROMO_SHEET_GRAPHIC_MAX_WIDTH });
  return obj;
});
const result = size.fileFinishedImporting("design/components/Sheet/native/PromoSheet.native.tsx");

export function PromoSheet(actions) {
  let Stack;
  let children;
  let content;
  let description;
  let gradientColor;
  let graphic;
  let illustration;
  let items2;
  let items3;
  let items4;
  let obj11;
  let onLayout;
  let ref;
  let title;
  let tmp11Result;
  let tmp14Result;
  ({ description, illustration, graphic, gradientColor } = actions);
  actions = actions.actions;
  ({ title, children } = actions);
  const tmp = _objectWithoutProperties(actions, closure_3);
  let obj = gradientColor(5846);
  const token = obj.useToken(nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND);
  let obj2 = gradientColor(7748);
  const bottomSheetBottomInset = obj2.useBottomSheetBottomInset();
  const tmp7 = useMeasuredLayoutDefault();
  let num = tmp7.height;
  ({ ref, onLayout } = tmp7);
  const tmp8 = closure_9;
  if (num == null) {
    num = 0;
  }
  const tmp8Result = tmp8(num, bottomSheetBottomInset);
  const items = [gradientColor];
  const memo = react.useMemo(() => {
    let color;
    return null != gradientColor ? (function SheetBackground(arg0) {
      let ExpressiveGradient;
      let obj2;
      const obj = { children: closure_2_7(ExpressiveGradient, obj2) };
      const merged = Object.assign(arg0);
      obj2 = { offsetBottom: 0.25, color, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
      ExpressiveGradient = gradientColor(dependencyMap[9]).ExpressiveGradient;
      return closure_2_7(View, obj);
    }) : undefined;
  }, items);
  const obj3 = { startExpanded: true, contentStyles: content, backgroundComponent: memo, footer: tmp14Result, children: closure_8(Stack, obj11) };
  const BottomSheet = tmp2(7748).BottomSheet;
  let merged = Object.assign(tmp);
  if (null != actions) {
    const items1 = [, ];
    ({ content: arr2[0], contentWithFooter: arr2[1] } = tmp8Result);
    content = items1;
  } else {
    content = tmp8Result.content;
  }
  tmp14Result = undefined;
  if (null != actions) {
    const obj4 = { ref, pointerEvents: "box-none", onLayout, children: items3 };
    const tmp4Result = LinearGradientDefault;
    const tmp2Result = gradientColor(1089);
    let str = tmp2Result.hex2rgb(token, 0);
    if (str == null) {
      str = "transparent";
    }
    const obj5 = { pointerEvents: "none", colors: items2, start: { x: 0, y: 0 }, end: { x: 0, y: 1 }, style: tmp8Result.footerFade };
    items2 = [str, token];
    items3 = [closure_7(tmp4Result, obj5), ];
    const obj6 = { style: tmp8Result.footer, children: items4 };
    items4 = [actions, closure_7(gradientColor(7505).NavScrim, {})];
    items3[1] = closure_8(View, obj6);
    tmp14Result = tmp14(tmp15, obj4);
  }
  Stack = tmp2(5854).Stack;
  if (null != graphic) {
    const obj7 = { style: tmp8Result.graphic };
    const Graphic = tmp2(10917).Graphic;
    const merged1 = Object.assign(graphic);
    tmp11Result = tmp11(Graphic, obj7);
  } else {
    tmp11Result = null;
    if (null != illustration) {
      const obj8 = { style: tmp8Result.illustration, children: illustration };
      tmp11Result = tmp11(View, obj8);
    }
  }
  const items5 = [tmp11Result, , ];
  const Stack2 = tmp2(5854).Stack;
  const items6 = [, ];
  const obj9 = { variant: "heading-xl/semibold", color: "mobile-text-heading-primary", style: tmp8Result.title, children: title };
  items6[0] = closure_7(gradientColor(5855).Heading, obj9);
  let tmp11Result2 = null;
  if (null != description) {
    const obj10 = { variant: "heading-md/medium", color: "text-subtle", style: tmp8Result.description, children: description };
    tmp11Result2 = tmp11(tmp2(5855).Text, obj10);
  }
  obj11 = { spacing: 24, children: items5 };
  items6[1] = tmp11Result2;
  items5[1] = closure_8(Stack2, { children: items6 });
  items5[2] = children;
  return closure_7(BottomSheet, obj3);
}
