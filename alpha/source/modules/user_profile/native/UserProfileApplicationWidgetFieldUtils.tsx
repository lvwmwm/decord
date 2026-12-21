// Module ID: 15327
// Function ID: 15328
// Name: UserProfileApplicationWidgetFieldUtils
// Dependencies: [19, 17, 21, 5299, 575, 5848, 1382, 5827, 1114, 15328, 15329, 6023, 2]
// Exports: FieldText, formatDurationNarrow, useEmojiOverflowStyle

// Module 15327 (UserProfileApplicationWidgetFieldUtils)
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import useFontScale from "useFontScale" /* 5848 */;
import FastImageDefault from "FastImage" /* 6023 */;
import ApplicationWidgetMarkupUtils from "ApplicationWidgetMarkupUtils" /* 15329 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let tmp;
const Text_Text = tmp(5827);
function getPlainText(surrogate) {
  let str;
  if (Array.isArray(surrogate)) {
    const mapped = surrogate.map(getPlainText);
    str = mapped.join("");
  } else {
    if (typeof surrogate.surrogate === "string") {
      if ("" !== surrogate.surrogate) {
        str = surrogate.surrogate;
      }
    }
    if (typeof surrogate.content === "string") {
      str = surrogate.content;
    } else {
      str = "";
      if (null != surrogate.content) {
        str = getPlainText(surrogate.content);
      }
    }
  }
  return str;
}
({ PixelRatio: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { fieldTextRow: obj2, fieldIcon: { width: 16, height: 16 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_7 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let closure_8 = createStyles.createStyles((paddingTop) => ({ text: { paddingTop, marginTop: -paddingTop } }));
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileApplicationWidgetFieldUtils.tsx");

export function useEmojiOverflowStyle(arg0) {
  const obj = useFontScale;
  const fontScale = obj.useFontScale();
  let num = 0;
  const obj2 = PlatformUtils;
  if (obj2.isIOS()) {
    num = _false.roundToNearestPixel(Text_Text.TextStyleSheet[arg0].fontSize * fontScale * 0.25);
  }
  let text;
  if (num > 0) {
    text = closure_8(num).text;
  }
  return text;
}
export function formatDurationNarrow(result1) {
  let num = 0;
  if (Number.isFinite(result1)) {
    const _Math = Math;
    const _Math2 = Math;
    num = Math.max(0, Math.floor(result1));
  }
  const rounded = Math.floor(num / 3600000);
  const result = Math.floor(num / 60000) % 60;
  result1 = Math.floor(num / 1000) % 60;
  const items = [];
  if (rounded > 0) {
    const push = items.push;
    const intl = intl4.intl;
    const obj = { hours: rounded };
    push(intl.formatToPlainString(intl4.t.rhY1Rs, obj));
  }
  if (0 < result) {
    const push2 = items.push;
    const intl2 = intl4.intl;
    const obj2 = { minutes: result };
    push2(intl2.formatToPlainString(intl4.t["XIGt+W"], obj2));
  }
  let tmp10 = result1 > 0;
  if (0 >= result1) {
    tmp10 = 0 === items.length;
  }
  if (tmp10) {
    const push3 = items.push;
    const intl3 = intl4.intl;
    const obj3 = { seconds: result1 };
    push3(intl3.formatToPlainString(intl4.t.pyvjRp, obj3));
  }
  return items.join(" ");
}
export function FieldText(arg0) {
  let color;
  let disableInteraction;
  let field;
  let items;
  let obj8;
  let result1;
  let skeletonWidthChars;
  let text;
  let variant;
  ({ field, variant } = arg0);
  ({ color, skeletonWidthChars, disableInteraction } = arg0);
  const tmp = closure_7();
  const obj = useFontScale;
  const fontScale = obj.useFontScale();
  let num = 0;
  const obj2 = PlatformUtils;
  if (obj2.isIOS()) {
    num = _false.roundToNearestPixel(tmp2(5827).TextStyleSheet[variant].fontSize * fontScale * 0.25);
  }
  if (num > 0) {
    text = closure_8(num).text;
  }
  let tmp6 = null;
  if ("hidden" !== field.status) {
    let tmp16Result;
    if ("skeleton" === field.status) {
      const obj3 = { variant, widthChars: skeletonWidthChars };
      tmp16Result = hasOwnProperty(tmp2(15328).TextSkeleton, obj3);
    } else {
      const obj4 = { style: tmp.fieldTextRow, children: items };
      const obj5 = { variant, color, lineClamp: 2, style: text, children: result1 };
      const Text = tmp2(5827).Text;
      const tmp2Result = ApplicationWidgetMarkupUtils;
      const tmp16 = metroRequire;
      const tmp17 = React3;
      if (disableInteraction) {
        let str2;
        const result = tmp2Result.parseApplicationWidgetTextToAST(field.text);
        const _Array = Array;
        if (Array.isArray(result)) {
          const mapped = result.map(getPlainText);
          str2 = mapped.join("");
        } else {
          if (typeof result.surrogate === "string") {
            if ("" !== result.surrogate) {
              str2 = result.surrogate;
            }
          }
          if (typeof result.content === "string") {
            str2 = result.content;
          } else {
            str2 = "";
            if (null != result.content) {
              let str;
              const content = result.content;
              const _Array2 = Array;
              if (Array.isArray(content)) {
                const mapped1 = content.map(getPlainText);
                str = mapped1.join("");
              } else {
                if (typeof content.surrogate === "string") {
                  if ("" !== content.surrogate) {
                    str = content.surrogate;
                  }
                }
                if (typeof content.content === "string") {
                  str = content.content;
                } else {
                  str = "";
                  if (null != content.content) {
                    str = getPlainText(content.content);
                  }
                }
              }
              str2 = str;
            }
          }
        }
        result1 = str2;
      } else {
        const obj6 = { linkVariant: variant };
        result1 = tmp2Result.parseApplicationWidgetText(field.text, obj6);
      }
      items = [hasOwnProperty(Text, obj5), ];
      let tmp18Result = null != field.icon;
      if (tmp18Result) {
        const obj7 = { source: obj8, style: tmp.fieldIcon, resizeMode: "contain" };
        obj8 = { uri: field.icon.url };
        tmp18Result = tmp18(FastImageDefault, obj7);
      }
      items[1] = tmp18Result;
      tmp16Result = tmp16(tmp17, obj4);
    }
    tmp6 = tmp16Result;
  }
  return tmp6;
}
