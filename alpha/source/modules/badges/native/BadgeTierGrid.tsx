// Module ID: 14302
// Function ID: 14303
// Name: BadgeTierGrid
// Dependencies: [19, 17, 21, 8864, 5299, 575, 5827, 1114, 11494, 14273, 14272, 6887, 2]
// Exports: default

// Module 14302 (BadgeTierGrid)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import BadgeId from "BadgeId" /* 8864 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let owned;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let items = [BadgeId.BadgeId.ORB_VOID];
const set = new Set(items);
let createStyles = createStyles_mod;
let obj = { section: obj2, grid: obj3, row: { flexDirection: "row", justifyContent: "center" }, item: obj4, wideItem: { width: "50%" }, progressLabel: obj5, icon: obj6, dimmedIcon: { opacity: 0.4 }, subtitleRow: { flexDirection: "row", alignItems: "center", gap: 2 }, centeredText: { textAlign: "center" } };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { width: "33.333333333333336%", alignItems: "center", paddingHorizontal: nativeDefault.space.PX_4, paddingVertical: nativeDefault.space.PX_8 };
obj5 = { marginTop: nativeDefault.space.PX_8 };
obj6 = { marginBottom: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/badges/native/BadgeTierGrid.tsx");

export default function BadgeTierGrid(badge) {
  let intl;
  let items;
  let obj3;
  let targetUsername;
  let tmp10Result;
  badge = badge.badge;
  let isViewingOtherUser = badge.isViewingOtherUser;
  ({ targetUsername, isViewerOnUpgradeableNitro: dependencyMap } = badge);
  let tmp = closure_7();
  const row = tmp;
  const hasItem = set.has(badge.badge_id);
  let num = 3;
  if (hasItem) {
    num = 2;
  }
  let obj = { style: tmp.section, children: items };
  const tmp3 = closure_5;
  if (isViewingOtherUser) {
    const tmp5 = null;
    isViewingOtherUser = null != targetUsername;
  }
  if (isViewingOtherUser) {
    const tmp6 = hasItem;
    const tmp7 = badge;
    let tmp8 = dependencyMap;
    let obj2 = { variant: "body-sm/medium", color: "text-default", style: tmp.progressLabel, children: intl.formatToPlainString(badge(1114).t.KyTwIh, obj3) };
    let Text = badge(5827).Text;
    intl = badge(1114).intl;
    obj3 = { username: targetUsername };
    isViewingOtherUser = hasItem(Text, obj2);
  }
  items = [isViewingOtherUser, ];
  let obj4 = {
    style: tmp.grid,
    accessibilityRole: "list",
    children: tmp10Result.map((arr) => {
      let isViewerOnUpgradeableNitro;
      let item;
      let obj = {
        style: row.row,
        collapsable: false,
        children: arr.map((owned) => {
          let items2;
          let items3;
          let items4;
          owned = owned.owned;
          let dimmedIcon = !owned;
          if (dimmedIcon) {
            dimmedIcon = owned.owned;
          }
          let complex_icon_static_url = owned.simple_icon_url;
          if (complex_icon_static_url == null) {
            complex_icon_static_url = owned.complex_icon_static_url;
          }
          const obj = badge(dependencyMap[9]);
          const obj2 = { tier: owned, isUnlocked: owned, isViewingOtherUser, isViewerOnUpgradeableNitro };
          const tierRowSubtitle = obj.getTierRowSubtitle(obj2);
          const intl = badge(dependencyMap[7]).intl;
          const string = intl.string;
          const t = badge(dependencyMap[7]).t;
          const items = [owned.name, tierRowSubtitle, string(owned ? t.sTFApF : t.uHtDcT)];
          const found = items.filter((item) => null != item && "" !== item);
          const items1 = [item.item, ];
          const tmp8 = closure_1_4 && item.wideItem;
          items1[1] = tmp8;
          let tmp10Result = null != complex_icon_static_url;
          const obj3 = { style: items1, accessible: true, accessibilityLabel: found.join(", "), children: items3 };
          if (tmp10Result) {
            const obj4 = { url: complex_icon_static_url, height: 32, style: items2 };
            items2 = [item.icon, ];
            const tmp10 = hasItem;
            const tmp12 = isViewingOtherUser(dependencyMap[10]);
            if (dimmedIcon) {
              dimmedIcon = tmp7.dimmedIcon;
            }
            items2[1] = dimmedIcon;
            tmp10Result = tmp10(tmp12, obj4);
          }
          items3 = [tmp10Result, , ];
          let tmp14Result = null != owned.name;
          if (tmp14Result) {
            let str = "text-muted";
            const Text = tmp2(tmp3[6]).Text;
            const tmp14 = hasItem;
            if (owned) {
              str = "text-default";
            }
            const obj5 = { variant: "body-sm/semibold", color: str, style: item.centeredText, children: owned.name };
            tmp14Result = tmp14(Text, obj5);
          }
          items3[1] = tmp14Result;
          let tmp5Result = "" !== tierRowSubtitle;
          if (tmp5Result) {
            let tmp16 = !owned;
            const obj6 = { style: item.subtitleRow, children: items4 };
            if (tmp16) {
              const obj7 = { size: "xxs", color: isViewingOtherUser(dependencyMap[5]).colors.ICON_MUTED };
              const LockIcon = tmp2(tmp3[11]).LockIcon;
              tmp16 = hasItem(LockIcon, obj7);
            }
            items4 = [tmp16, ];
            let str2 = "text-muted";
            const Text2 = tmp2(tmp3[6]).Text;
            const tmp19 = hasItem;
            if (owned) {
              str2 = "text-default";
            }
            const obj8 = { variant: "body-sm/normal", color: str2, style: item.centeredText, children: tierRowSubtitle };
            items4[1] = tmp19(Text2, obj8);
            tmp5Result = tmp5(tmp6, obj6);
          }
          items3[2] = tmp5Result;
          return closure_2_5(row, obj3, owned.key);
        })
      };
      return React3(View, obj, arr[0].key);
    })
  };
  let tiers = badge.tiers;
  let tmp10 = isViewingOtherUser(11494);
  const tmp9 = hasItem;
  if (tiers == null) {
    tiers = [];
  }
  tmp10Result = tmp10(tiers, num);
  items[1] = tmp9(row, obj4);
  return tmp3(row, obj);
};
