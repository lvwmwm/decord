// Module ID: 18987
// Function ID: 18988
// Name: InlineCustomEmojiLayout
// Dependencies: [17, 1504, 5925, 5964, 5946, 2]
// Exports: useInlineCustomEmojiLayout

// Module 18987 (InlineCustomEmojiLayout)
import react_native from "react-native" /* 17 */;
import useFontScale from "useFontScale" /* 5946 */;
import react_nativeDefault from "react-native" /* 5964 */;
import DimensionsStore from "DimensionsStore" /* 1504 */;
import size from "module_2" /* 2 */;

let tmp;
const Text_Text = tmp(5925);
function getPixelRatio() {
  return PixelRatio.get();
}
const PixelRatio = react_native.PixelRatio;
const map = new Map();
let result = size.fileFinishedImporting("modules/markup/native/InlineCustomEmojiLayout.android.tsx");

export const INLINE_CUSTOM_EMOJI_LINE_ANCHOR = "\u2060";
export function useInlineCustomEmojiLayout(arg0) {
  let fontSize;
  let lineHeight;
  const obj = useFontScale;
  const fontScale = obj.useFontScale();
  const combined = "" + arg0 + "/" + fontScale + "/" + DimensionsStore(getPixelRatio);
  let value = map.get(combined);
  const obj2 = map;
  if (null == value) {
    let obj5;
    const tmp8 = Text_Text.TextStyleSheet[arg0];
    ({ fontSize, lineHeight } = tmp8);
    const fontFamily = tmp8.fontFamily;
    if (typeof react_nativeDefault.getInlineEmojiMetrics === "function") {
      const tmp9Result = react_nativeDefault;
      const inlineEmojiMetrics = tmp9Result.getInlineEmojiMetrics(fontFamily, fontSize, lineHeight);
      const _Math = Math;
      ({ height: obj4.customEmojiSize, width: obj4.customEmojiWidth } = inlineEmojiMetrics);
      obj5 = { customEmojiSize: null, customEmojiWidth: null, customEmojiScale: Math.min(inlineEmojiMetrics.heldHeight, inlineEmojiMetrics.lineAscent + inlineEmojiMetrics.lineDescent) / inlineEmojiMetrics.viewHeight, customEmojiOffsetX: (inlineEmojiMetrics.heldWidth - inlineEmojiMetrics.viewWidth) / 2, customEmojiOffsetY: inlineEmojiMetrics.heldHeight - inlineEmojiMetrics.viewHeight / 2 - (inlineEmojiMetrics.lineAscent - inlineEmojiMetrics.lineDescent) / 2 };
      const obj3 = { customEmojiSize: null, customEmojiWidth: null, customEmojiScale: Math.min(inlineEmojiMetrics.heldHeight, inlineEmojiMetrics.lineAscent + inlineEmojiMetrics.lineDescent) / inlineEmojiMetrics.viewHeight, customEmojiOffsetX: (inlineEmojiMetrics.heldWidth - inlineEmojiMetrics.viewWidth) / 2, customEmojiOffsetY: inlineEmojiMetrics.heldHeight - inlineEmojiMetrics.viewHeight / 2 - (inlineEmojiMetrics.lineAscent - inlineEmojiMetrics.lineDescent) / 2 };
    } else {
      const value2 = PixelRatio.get();
      const _Math2 = Math;
      const _Math3 = Math;
      const result = Math.ceil(Math.round(fontSize * value2) + 0.01 * value2) / value2;
      const _Math4 = Math;
      const tmp9Result3 = react_nativeDefault;
      const result1 = floor(tmp9Result3.getScaledHeightForText(result) * value2) / value2;
      const _Math5 = Math;
      const diff = result1 - 1 / value2;
      const tmp9Result4 = react_nativeDefault;
      const minResult = min(diff, tmp9Result4.getScaledHeightForText(lineHeight) / 2);
      obj5 = { customEmojiSize: fontSize, customEmojiWidth: fontSize, customEmojiScale: minResult / result, customEmojiOffsetX: (result1 - result) / 2, customEmojiOffsetY: result1 - result / 2 - minResult / 2 };
    }
    const result2 = obj2.set(combined, obj5);
    value = obj5;
  }
  return value;
}
