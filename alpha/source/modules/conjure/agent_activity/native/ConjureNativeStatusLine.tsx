// Module ID: 19262
// Function ID: 19263
// Name: ConjureNativeStatusLine
// Dependencies: [19, 17, 21, 575, 5242, 5753, 12938, 7719, 10875, 5762, 19263, 6865, 1113, 4381, 2]
// Exports: default, laneTintIndexFor

// Module 19262 (ConjureNativeStatusLine)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import MagicWandIcon from "MagicWandIcon" /* 10875 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let items = [nativeDefault.colors.TEXT_BRAND, nativeDefault.colors.TEXT_FEEDBACK_POSITIVE, nativeDefault.colors.TEXT_FEEDBACK_WARNING, nativeDefault.colors.TEXT_FEEDBACK_INFO];
let length = items.length;
let createStyles = createStyles_mod;
let obj = { row: obj2, glyphGutter: { width: 40, marginRight: 12, alignItems: "center" }, label: { flex: 1 }, trailing: obj3, chevron: obj4 };
obj2 = { flexDirection: "row", alignItems: "flex-start", paddingVertical: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { flexShrink: 0, marginLeft: nativeDefault.space.PX_8 };
obj4 = { flexShrink: 0, marginLeft: nativeDefault.space.PX_4 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/agent_activity/native/ConjureNativeStatusLine.tsx");

export default function ConjureNativeStatusLine(line) {
  let crestColor;
  let epoch;
  let intl;
  let obj2;
  let obj3;
  let tmp4;
  let tmp5;
  line = line.line;
  let flag = line.settled;
  const live = line.live;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = line.failed;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let str = line.presentation;
  if (str === undefined) {
    str = "headline";
  }
  let flag3 = line.inGutter;
  if (flag3 === undefined) {
    flag3 = false;
  }
  const trailing = line.trailing;
  const glyph = line.glyph;
  ({ crestColor, epoch } = line);
  if (epoch === undefined) {
    epoch = 0;
  }
  let flag4 = line.expanded;
  if (flag4 === undefined) {
    flag4 = false;
  }
  const onToggle = line.onToggle;
  let TEXT_BRAND;
  let str2;
  let ChevronSmallRightIcon;
  closure_8 = undefined;
  let tmp = closure_8();
  const row = tmp;
  const tmp2 = flag3;
  const colors = flag3(trailing[3]).colors;
  if (flag2) {
    TEXT_BRAND = colors.TEXT_FEEDBACK_CRITICAL;
    tmp4 = tmp2;
    tmp5 = tmp3;
  } else {
    TEXT_BRAND = colors.TEXT_BRAND;
    tmp4 = tmp2;
    tmp5 = tmp3;
  }
  const tmp6 = "detail" === str;
  str2 = "text-feedback-critical";
  if (!flag2) {
    let str3 = "text-muted";
    if (!flag) {
      let str4 = "text-default";
      if (tmp6) {
        str4 = "text-subtle";
      }
      str3 = str4;
    }
    str2 = str3;
  }
  const useToken = line(tmp5[5]).useToken;
  const tmp8 = line(tmp5[5]);
  const colors2 = tmp4(tmp5[3]).colors;
  if (tmp6) {
    crestColor = useToken(tmp6 ? colors2.TEXT_DEFAULT : colors2.TEXT_BRAND);
  }
  if (flag4) {
    ChevronSmallRightIcon = tmp7(tmp5[6]).ChevronSmallDownIcon;
  } else {
    ChevronSmallRightIcon = tmp7(tmp5[7]).ChevronSmallRightIcon;
  }
  closure_8 = tmp10;
  items = [ChevronSmallRightIcon, tmp10, glyph, TEXT_BRAND, flag3, line, tmp, str2, trailing];
  const callback = glyph.useCallback(() => {
    let Text;
    let obj5;
    let obj8;
    let tmp6Result;
    let tmp6Result2 = null;
    const obj = { style: row.row, children: items };
    const tmp = metroRequire;
    if (flag3) {
      const obj2 = { style: row.glyphGutter, children: tmp6Result };
      tmp6Result = glyph;
      if (undefined === glyph) {
        const obj3 = { size: "refresh_sm", color: TEXT_BRAND };
        tmp6Result = tmp6(MagicWandIcon.MagicWandIcon, obj3);
      }
      tmp6Result2 = tmp6(tmp2, obj2);
    }
    items = [tmp6Result2, , , ];
    let str = "body-sm/normal";
    const obj4 = { style: row.label, children: hasOwnProperty(Text, obj5) };
    Text = Text_Text.Text;
    if (flag3) {
      str = "body-md/normal";
    }
    obj5 = { variant: str, color: str2, children: line };
    items[1] = hasOwnProperty(View, obj4);
    let tmp11Result = null;
    if (null != trailing) {
      const obj6 = { style: row.trailing, children: tmp13 };
      tmp11Result = tmp11(tmp2, obj6);
    }
    items[2] = tmp11Result;
    let tmp11Result2 = null;
    if (closure_8) {
      const obj7 = { style: row.chevron, children: hasOwnProperty(ChevronSmallRightIcon, obj8) };
      obj8 = { size: "xs", color: nativeDefault.colors.TEXT_MUTED };
      tmp11Result2 = tmp11(tmp2, obj7);
    }
    items[3] = tmp11Result2;
    return tmp(View, obj);
  }, items);
  const tmp13 = TEXT_BRAND(tmp4(tmp5[10]), { renderFace: callback, live, tint: crestColor, epoch });
  let tmp12Result = tmp13;
  const tmp12 = TEXT_BRAND;
  if (null != onToggle) {
    let obj = { accessibilityRole: "button", accessibilityState: obj2, accessibilityLabel: intl.formatToPlainString(tmp4(tmp5[13]).yByAPh, obj3), hitSlop: 8, onPress: onToggle, children: tmp13 };
    obj2 = { expanded: flag4 };
    const PressableOpacity = tmp7(tmp5[11]).PressableOpacity;
    intl = tmp7(tmp5[12]).intl;
    obj3 = { activity: line };
    tmp12Result = tmp12(PressableOpacity, obj);
  }
  return tmp12Result;
};
export const LANE_TINT_COUNT = length;
export function laneTintIndexFor(key) {
  let length;
  let num = 0;
  let num2 = 0;
  let num3 = 0;
  if (0 < key.length) {
    do {
      num3 = (31 * num3 + key.charCodeAt(num2)) % 2147483647;
      num2 = num2 + 1;
      num = num3;
      length = key.length;
    } while (num2 < length);
  }
  return num % items.length;
}
export const MESSAGE_AVATAR_SIZE = 40;
export const MESSAGE_EDGE_INSET = 12;
export const MESSAGE_AVATAR_GAP = 12;
export const MESSAGE_CONTENT_INSET = 64;
