// Module ID: 14995
// Function ID: 14996
// Name: useMaxDisplayNameLineHeight
// Dependencies: [10577, 1258, 5876, 5855, 5893, 1362, 2]
// Exports: useMaxDisplayNameLineHeight

// Module 14995 (useMaxDisplayNameLineHeight)
import GlobalUtils from "GlobalUtils" /* 1258 */;
import utils_PlatformUtils from "utils/PlatformUtils" /* 1362 */;
import Text_Text from "Text/Text" /* 5855 */;
import useFontScale from "useFontScale" /* 5876 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5893 */;
import UsernameWithEffects from "UsernameWithEffects" /* 10577 */;
import size from "module_2" /* 2 */;

const items = [...values(UsernameWithEffects.DISPLAY_NAME_FONT_LINE_HEIGHT_RATIOS)];
let closure_2 = Math.max.apply(items);
const values2 = Object.values(UsernameWithEffects.EFFECT_STROKE_BASES);
const filter = values2.filter;
const items1 = [...filter(GlobalUtils.isNotNullish)];
let closure_3 = max.apply(items1);
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/native/useMaxDisplayNameLineHeight.tsx");

export function useMaxDisplayNameLineHeight(c9) {
  let fontSize;
  let lineHeight;
  const obj = useFontScale;
  const fontScale = obj.useFontScale();
  ({ fontSize, lineHeight } = Text_Text.TextStyleSheet[c9]);
  let num = fontSize;
  const scaleLineHeight = useScaledTextLineHeight.scaleLineHeight;
  useScaledTextLineHeight;
  if (fontSize == null) {
    num = 0;
  }
  let num2 = 0;
  const scaleLineHeightResult = scaleLineHeight(num, fontScale);
  const tmpResult = utils_PlatformUtils;
  if (tmpResult.isIOS()) {
    const calculateStrokeWidth = UsernameWithEffects.calculateStrokeWidth;
    UsernameWithEffects;
    const tmp7 = closure_3;
    if (fontSize == null) {
      fontSize = 0;
    }
    num2 = calculateStrokeWidth(tmp7, fontSize);
  }
  const tmpResult4 = useScaledTextLineHeight;
  return ceil(max(tmpResult4.scaleLineHeight(lineHeight, fontScale), scaleLineHeightResult * closure_2) + num2);
}
