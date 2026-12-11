// Module ID: 15517
// Function ID: 15518
// Name: Toast
// Dependencies: [19, 17, 21, 575, 7682, 6973, 5242, 15518, 15519, 15520, 5762, 2]
// Exports: Toast

// Module 15517 (Toast)
import nativeDefault from "native" /* 575 */;
import CircleErrorIcon from "CircleErrorIcon" /* 6973 */;
import CircleCheckIcon from "CircleCheckIcon" /* 7682 */;
import _mod15518 from "module_15518" /* 15518 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
({ StyleSheet: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let wrapper = { success: obj2, critical: obj3 };
obj2 = { color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE, icon: CircleCheckIcon.CircleCheckIcon };
obj3 = { color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL, icon: CircleErrorIcon.CircleErrorIcon };
let closure_9 = createStyles.createStyles((arg0) => {
  let BACKGROUND_BASE_LOW;
  let obj3;
  wrapper = { flexDirection: "row", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.md, justifyContent: "center", alignItems: "center", maxWidth: nativeDefault.modules.toast.MAX_WIDTH, backgroundColor: BACKGROUND_BASE_LOW };
  if ("default" === arg0) {
    BACKGROUND_BASE_LOW = tmp(575).colors.BACKGROUND_SURFACE_HIGHEST;
  } else {
    BACKGROUND_BASE_LOW = tmp(575).colors.BACKGROUND_BASE_LOW;
  }
  const obj2 = { wrapper, baselayer: obj3, default: { borderColor: nativeDefault.colors.BORDER_NORMAL }, success: { borderColor: nativeDefault.colors.TOAST_SUCCESS_BORDER, backgroundColor: nativeDefault.colors.TOAST_SUCCESS_BACKGROUND }, critical: { borderColor: nativeDefault.colors.TOAST_CRITICAL_BORDER, backgroundColor: nativeDefault.colors.TOAST_CRITICAL_BACKGROUND }, icon: { flexShrink: 0 }, text: { flexShrink: 1 } };
  const merged = Object.assign(tmp(575).shadows.SHADOW_HIGH);
  obj3 = { borderRadius: nativeDefault.radii.md, borderWidth: 1 };
  const merged1 = Object.assign(absoluteFill.absoluteFill);
  ({ borderColor: nativeDefault.colors.BORDER_NORMAL });
  ({ borderColor: nativeDefault.colors.TOAST_SUCCESS_BORDER, backgroundColor: nativeDefault.colors.TOAST_SUCCESS_BACKGROUND });
  ({ borderColor: nativeDefault.colors.TOAST_CRITICAL_BORDER, backgroundColor: nativeDefault.colors.TOAST_CRITICAL_BACKGROUND });
  return obj2;
});
const result = size.fileFinishedImporting("design/mana/components/Toast/Toast.native.tsx");

export function Toast(variant) {
  let icon;
  let items1;
  let items2;
  let text;
  let str = variant.variant;
  if (str === undefined) {
    str = "default";
  }
  ({ text, icon } = variant);
  const iconColor = variant.iconColor;
  const secondaryIconColor = variant.secondaryIconColor;
  const tmp = closure_9(str);
  icon = tmp;
  const items = [icon, iconColor, secondaryIconColor, tmp.icon, str];
  let obj = { style: tmp.wrapper, children: items2 };
  let obj2 = { style: items1 };
  items1 = [tmp.baselayer, tmp[str]];
  const memo = secondaryIconColor.useMemo(() => {
    let obj;
    if (null == obj[str]) {
      obj = _mod15518;
      const tmp2 = require;
      const tmp4 = icon;
      if (obj.isToastEntity(icon)) {
        const obj3 = { entity: tmp4 };
        return metroRequire(tmp2(15519).ToastEntity, obj3);
      }
    }
    icon = undefined;
    if (obj[str] != null) {
      icon = tmp.icon;
    }
    if (icon == null) {
      let tmp9;
      const obj2 = _mod15518;
      const tmp8 = icon;
      if (!obj2.isToastEntity(icon)) {
        tmp9 = tmp8;
      }
      icon = tmp9;
    }
    if (null == icon) {
      return null;
    } else {
      let color;
      if (obj[str] != null) {
        color = tmp.color;
      }
      if (color == null) {
        color = iconColor;
      }
      if (color == null) {
        color = nativeDefault.colors.ICON_DEFAULT;
      }
      const obj4 = { color };
      if (null != secondaryIconColor) {
        obj4.secondaryColor = secondaryIconColor;
      }
      const obj5 = { style: icon.icon, size: "sm" };
      const merged = Object.assign(obj4);
      return metroRequire(icon, obj5);
    }
  }, items);
  let tmp4 = closure_5;
  items2 = [closure_6(closure_5, obj2), memo, ];
  let tmp5Result = !icon(iconColor[9])(text);
  const tmp3 = closure_7;
  const tmp5 = closure_6;
  const tmp6 = iconColor;
  const tmp7 = icon(iconColor[9])(text);
  if (tmp5Result) {
    let tmp9 = str;
    let obj3 = { variant: "body-md/normal", color: "text-strong", style: tmp.text, children: text };
    tmp5Result = tmp5(str(tmp6[10]).Text, obj3);
  }
  items2[2] = tmp5Result;
  return tmp3(tmp4, obj);
}
