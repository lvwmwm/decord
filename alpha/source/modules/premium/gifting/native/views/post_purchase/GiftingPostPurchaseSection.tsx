// Module ID: 13973
// Function ID: 13974
// Name: GiftingPostPurchaseSection
// Dependencies: [19, 17, 21, 5242, 575, 13605, 10498, 5980, 5762, 13775, 13974, 12938, 1659, 2]
// Exports: default

// Module 13973 (GiftingPostPurchaseSection)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import ClockIcon2 from "ClockIcon" /* 5980 */;
import ProgressCircleDefault from "ProgressCircle" /* 13605 */;
import useEaseInEaseOutLayoutAnimationsDefault from "useEaseInEaseOutLayoutAnimations" /* 13775 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
let tmp5;
const GiftingBadgeIconDefault = tmp5(10498);
function ProgressRing(iconUrl) {
  let items;
  let tmp4Result;
  iconUrl = iconUrl.iconUrl;
  const percent = iconUrl.percent;
  const tmp = closure_10();
  const obj = { style: tmp.ring, children: items };
  items = [, ];
  const obj2 = { style: tmp.ringLayer, size, strokeWidth: 5, percent: 100, color: tmp.ringTrack.color };
  items[0] = metroRequire(ProgressCircleDefault, obj2);
  const obj3 = { style: tmp.ringLayer, size, strokeWidth: 5, percent, color: tmp.ringFill.color, children: tmp4Result };
  tmp4Result = null != iconUrl;
  const tmp2 = metroImportDefault;
  const tmp3 = hasOwnProperty;
  const tmp7 = ProgressCircleDefault;
  if (tmp4Result) {
    const obj4 = { icon: iconUrl, size: 24 };
    tmp4Result = tmp4(GiftingBadgeIconDefault, obj4);
  }
  items[1] = metroRequire(tmp7, obj3);
  return tmp2(tmp3, obj);
}
function TimeRemaining(text) {
  let items;
  text = text.text;
  const tmp = closure_10();
  const obj = { style: tmp.timeRemaining, children: items };
  const obj2 = { size: "custom", style: tmp.clockIcon, color: nativeDefault.colors.ICON_SUBTLE };
  const ClockIcon = ClockIcon2.ClockIcon;
  items = [metroRequire(ClockIcon, obj2), metroRequire(Text_Text.Text, { variant: "body-sm/medium", color: "text-subtle", children: text })];
  return metroImportDefault(hasOwnProperty, obj);
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
let c9 = 50;
let createStyles = createStyles_mod;
let obj = { card: obj2, header: obj3, headerWithContent: obj4, headerContent: { flex: 1 }, ring: size, ringLayer: { position: "absolute", width: 50, height: 50 }, ringTrack: obj5, ringFill: obj6, timeRemaining: obj7, clockIcon: { width: 14, height: 14 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
obj4 = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
size = { width: 50, height: 50, marginRight: nativeDefault.space.PX_8 };
obj5 = { color: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj6 = { color: nativeDefault.colors.BACKGROUND_BRAND };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
let closure_10 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseSection.tsx");

export default function GiftingPostPurchaseSection(id) {
  let children;
  let entering;
  let exiting;
  let isExpanded;
  let items2;
  let items4;
  let items5;
  let layout;
  let obj8;
  let onToggle;
  let progress;
  let subtitle;
  let timeRemaining;
  let title;
  let tmp14Result7;
  id = id.id;
  ({ isExpanded, onToggle } = id);
  ({ subtitle, progress, timeRemaining } = id);
  ({ title, children } = id);
  const tmp = closure_10();
  let tmp14Result8 = false !== isExpanded;
  const items = [onToggle, id];
  ({ entering, exiting, layout } = useEaseInEaseOutLayoutAnimationsDefault());
  let tmp10 = null != progress;
  useEaseInEaseOutLayoutAnimationsDefault();
  const callback = react.useCallback(() => onToggle(id), items);
  const tmp9 = metroImportAll;
  if (tmp10) {
    tmp10 = !tmp14Result8;
  }
  if (tmp10) {
    const obj = { percent: null, iconUrl: null };
    ({ percent: obj.percent, iconUrl: obj.iconUrl } = progress);
    tmp10 = metroRequire(ProgressRing, obj);
  }
  const items1 = [tmp10, , ];
  const obj2 = { style: tmp.headerContent, children: items2 };
  items2 = [metroRequire(Text_Text.Text, { variant: "body-md/medium", color: "text-default", children: title }), , ];
  let tmp14Result = null != subtitle;
  if (tmp14Result) {
    const obj3 = { variant: "body-sm/medium", color: "text-muted", children: subtitle };
    tmp14Result = tmp14(tmp15(5762).Text, obj3);
  }
  items2[1] = tmp14Result;
  let tmp14Result5 = null != timeRemaining;
  if (tmp14Result5) {
    const obj4 = { text: timeRemaining };
    tmp14Result5 = tmp14(TimeRemaining, obj4);
  }
  items2[2] = tmp14Result5;
  items1[1] = metroImportDefault(hasOwnProperty, obj2);
  let tmp14Result6 = tmp5;
  if (tmp14Result6) {
    let ChevronSmallDownIcon;
    if (isExpanded) {
      ChevronSmallDownIcon = tmp15(13974).ChevronSmallUpIcon;
    } else {
      ChevronSmallDownIcon = tmp15(12938).ChevronSmallDownIcon;
    }
    const obj5 = { color: nativeDefault.colors.ICON_SUBTLE };
    tmp14Result6 = tmp14(ChevronSmallDownIcon, obj5);
  }
  items1[2] = tmp14Result6;
  const tmp8Result = metroImportDefault(tmp9, { children: items1 });
  const obj6 = { style: tmp.card, layout, children: items5 };
  const View = tmp2(1659).View;
  if (null != isExpanded) {
    const items3 = [tmp.header, ];
    let headerWithContent = tmp14Result8;
    const tmp22 = React3;
    if (tmp14Result8) {
      headerWithContent = tmp.headerWithContent;
    }
    const obj7 = { style: items3, accessibilityRole: "button", accessibilityState: obj8, onPress: callback, children: tmp8Result };
    items3[1] = headerWithContent;
    obj8 = { expanded: isExpanded };
    tmp14Result7 = tmp14(tmp22, obj7);
  } else {
    const obj9 = { style: items4, children: tmp8Result };
    items4 = [, ];
    ({ header: arr4[0], headerWithContent: arr4[1] } = tmp);
    tmp14Result7 = tmp14(tmp13, obj9);
  }
  items5 = [tmp14Result7, ];
  if (tmp14Result8) {
    const obj10 = { entering, exiting, children };
    tmp14Result8 = tmp14(tmp2(1659).View, obj10);
  }
  items5[1] = tmp14Result8;
  return metroImportDefault(View, obj6);
};
export const GiftingPostPurchaseSectionKey = { BADGE: "badge", PROMO: "promo" };
