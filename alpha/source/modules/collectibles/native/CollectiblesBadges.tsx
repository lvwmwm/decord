// Module ID: 8686
// Function ID: 8687
// Name: CollectiblesBadges
// Dependencies: [19, 17, 21, 5186, 575, 5707, 1113, 6762, 8687, 2]
// Exports: IconBadgePill, IconTextBadge, LimitedTimeBadge, LockBadge, NewBadge, PremiumBadge

// Module 8686 (CollectiblesBadges)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5707 */;
import LockIcon2 from "LockIcon" /* 6762 */;
import NitroWheelIcon2 from "NitroWheelIcon" /* 8687 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { badgeTextUppercase: { textTransform: "uppercase" }, badgeSurfaceDarkMode: obj2, badgeSurfaceLightMode: { backgroundColor: nativeDefault.colors.BADGE_PRIMARY_BACKGROUND }, newIconBadge: { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderRadius: nativeDefault.radii.round, paddingHorizontal: 6, paddingVertical: 2 }, limitedTimeBadge: { backgroundColor: nativeDefault.colors.WHITE, borderRadius: nativeDefault.radii.md, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 }, lockIconBadge: { backgroundColor: nativeDefault.colors.ICON_OVERLAY_DARK, padding: 5, borderRadius: nativeDefault.radii.round }, badgePill: { paddingHorizontal: nativeDefault.space.PX_4, paddingVertical: 1.5, borderRadius: nativeDefault.radii.round, flexShrink: 1 }, iconTextBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: 2, borderRadius: nativeDefault.radii.round } };
obj2 = { backgroundColor: nativeDefault.colors.WHITE };
createStyles = createStyles.createStyles;
({ backgroundColor: nativeDefault.colors.BADGE_PRIMARY_BACKGROUND });
({ backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderRadius: nativeDefault.radii.round, paddingHorizontal: 6, paddingVertical: 2 });
({ backgroundColor: nativeDefault.colors.WHITE, borderRadius: nativeDefault.radii.md, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 });
({ backgroundColor: nativeDefault.colors.ICON_OVERLAY_DARK, padding: 5, borderRadius: nativeDefault.radii.round });
({ paddingHorizontal: nativeDefault.space.PX_4, paddingVertical: 1.5, borderRadius: nativeDefault.radii.round, flexShrink: 1 });
({ flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: 2, borderRadius: nativeDefault.radii.round });
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesBadges.tsx");

export function NewBadge(style) {
  let Text;
  let intl;
  let items;
  let obj2;
  style = style.style;
  const tmp = closure_6();
  const obj = { style: items, children: React3(Text, obj2) };
  items = [tmp.newIconBadge, style];
  obj2 = { variant: "body-sm/semibold", color: "text-overlay-light", style: tmp.badgeTextUppercase, children: intl.string(intl2.t.y2b7CA) };
  Text = Text_Text.Text;
  intl = intl2.intl;
  return React3(View, obj);
}
export function LockBadge(style) {
  let LockIcon;
  let items;
  let obj2;
  style = style.style;
  const obj = { style: items, children: React3(LockIcon, obj2) };
  items = [closure_6().lockIconBadge, style];
  obj2 = { size: "sm", color: nativeDefault.colors.WHITE };
  LockIcon = LockIcon2.LockIcon;
  return React3(View, obj);
}
export function PremiumBadge(style) {
  let NitroWheelIcon;
  let items;
  let obj2;
  style = style.style;
  const obj = { style: items, children: React3(NitroWheelIcon, obj2) };
  items = [closure_6().lockIconBadge, style];
  obj2 = { size: "sm", color: nativeDefault.colors.WHITE };
  NitroWheelIcon = NitroWheelIcon2.NitroWheelIcon;
  return React3(View, obj);
}
export function LimitedTimeBadge(style) {
  let Text;
  let intl;
  let items;
  let obj2;
  style = style.style;
  const tmp = closure_6();
  const obj = { style: items, children: React3(Text, obj2) };
  items = [tmp.limitedTimeBadge, style];
  obj2 = { variant: "body-xs/semibold", color: "text-overlay-dark", style: tmp.badgeTextUppercase, children: intl.string(intl2.t["h/uBCR"]) };
  Text = Text_Text.Text;
  intl = intl2.intl;
  return React3(View, obj);
}
export function IconBadgePill(isDark) {
  let accessibilityLabel;
  let icon;
  let str;
  isDark = isDark.isDark;
  ({ icon, accessibilityLabel } = isDark);
  const tmp = closure_6();
  const items = [tmp.badgePill, ];
  items[1] = isDark ? tmp.badgeSurfaceDarkMode : tmp.badgeSurfaceLightMode;
  const obj = { style: items, accessibilityLabel, children: React3(icon, { size: "xs", color: str }) };
  str = "white";
  const tmp3 = View;
  if (isDark) {
    str = "black";
  }
  return React3(tmp3, obj);
}
export function IconTextBadge(isDark) {
  let icon;
  let items1;
  let label;
  isDark = isDark.isDark;
  ({ icon, label } = isDark);
  const tmp = closure_6();
  const items = [tmp.iconTextBadge, ];
  const obj = { style: items, children: items1 };
  items[1] = isDark ? tmp.badgeSurfaceDarkMode : tmp.badgeSurfaceLightMode;
  let str = "white";
  const tmp2 = hasOwnProperty;
  const tmp3 = View;
  if (isDark) {
    str = "black";
  }
  items1 = [React3(icon, { size: "xs", color: str }), ];
  let str2 = "text-overlay-light";
  const Text = Text_Text.Text;
  if (isDark) {
    str2 = "text-overlay-dark";
  }
  const obj2 = { variant: "body-xs/semibold", color: str2, style: tmp.badgeTextUppercase, children: label };
  items1[1] = React3(Text, obj2);
  return tmp2(tmp3, obj);
}
