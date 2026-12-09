// Module ID: 18457
// Function ID: 18458
// Name: DiscoverServerCounts
// Dependencies: [19, 17, 21, 5188, 575, 1113, 5710, 2684, 2]
// Exports: default

// Module 18457 (DiscoverServerCounts)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import _modDef2684 from "module_2684" /* 2684 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { counts: obj2, count: obj3, countText: { flexShrink: 1 }, dot: size, onlineDot: obj4, memberDot: obj5 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4, flexShrink: 1, minWidth: 0 };
size = { width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round };
obj4 = { backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
obj5 = { backgroundColor: nativeDefault.colors.ICON_MUTED };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverServerCounts.tsx");

export default function DiscoverServerCounts(arg0) {
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let members;
  let online;
  let tmp20Result4;
  ({ members, online } = arg0);
  const tmp = closure_7();
  const str = intl5.intl.currentLocale;
  const items = [str];
  const memo = react.useMemo(() => {
    let numberFormat;
    let numberFormat1;
    let numberFormat2;
    const obj = { compact: numberFormat, grouped: numberFormat1, ungrouped: numberFormat2 };
    numberFormat = new Intl.NumberFormat(str, { notation: "compact", maximumFractionDigits: 1 });
    numberFormat1 = new Intl.NumberFormat(str, { useGrouping: true, maximumFractionDigits: 1 });
    numberFormat2 = new Intl.NumberFormat(str, { useGrouping: false, maximumFractionDigits: 1 });
    return obj;
  }, items);
  const isFiniteResult = Number.isFinite(members) && members >= 0;
  const isFiniteResult1 = Number.isFinite(online) && online >= 0;
  let tmp7 = null;
  if (isFiniteResult) {
    let tmp8 = null;
    if (members >= 5000) {
      const compact = memo.compact;
      const str2 = compact.resolvedOptions().locale;
      const str4 = str2.split("-")[0];
      const formatted = str4.toLowerCase();
      tmp8 = null;
      const str5 = str.split("-")[0];
      if (formatted === str5.toLowerCase()) {
        const compact2 = memo.compact;
        const formatResult = compact2.format(members);
        const grouped = memo.grouped;
        let tmp11 = null;
        if (formatResult !== grouped.format(members)) {
          const ungrouped = memo.ungrouped;
          tmp11 = null;
          if (formatResult !== ungrouped.format(members)) {
            tmp11 = formatResult;
          }
        }
        tmp8 = tmp11;
      }
    }
    tmp7 = tmp8;
  }
  let tmp12 = null;
  if (isFiniteResult1) {
    let tmp13 = null;
    if (online >= 5000) {
      const compact3 = memo.compact;
      const str6 = compact3.resolvedOptions().locale;
      const str8 = str6.split("-")[0];
      const formatted1 = str8.toLowerCase();
      tmp13 = null;
      const str9 = str.split("-")[0];
      if (formatted1 === str9.toLowerCase()) {
        const compact4 = memo.compact;
        const formatResult1 = compact4.format(online);
        const grouped2 = memo.grouped;
        let tmp16 = null;
        if (formatResult1 !== grouped2.format(online)) {
          const ungrouped2 = memo.ungrouped;
          tmp16 = null;
          if (formatResult1 !== ungrouped2.format(online)) {
            tmp16 = formatResult1;
          }
        }
        tmp13 = tmp16;
      }
    }
    tmp12 = tmp13;
  }
  let formatToPlainStringResult = null;
  if (isFiniteResult) {
    const intl = tmp2(1113).intl;
    let obj = { count: members };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1113).t.zRl6XR, obj);
  }
  let formatToPlainStringResult1 = null;
  if (isFiniteResult1) {
    const intl2 = tmp2(1113).intl;
    const obj2 = { membersOnline: online };
    formatToPlainStringResult1 = intl2.formatToPlainString(tmp2(1113).t["LC+S+m"], obj2);
  }
  if (null != formatToPlainStringResult) {
    let tmp20Result = null;
    const obj3 = { style: tmp.counts, children: items3 };
    if (null != formatToPlainStringResult1) {
      const obj5 = { style: items1 };
      items1 = [, ];
      const obj4 = { style: tmp.count, children: items2 };
      ({ dot: arr2[0], onlineDot: arr2[1] } = tmp);
      items2 = [hasOwnProperty(View, obj5), ];
      const obj6 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.countText, children: formatToPlainStringResult1 };
      const Text = tmp2(5710).Text;
      const tmp23 = hasOwnProperty;
      if (null != tmp12) {
        const intl3 = tmp2(1113).intl;
        const obj7 = { formattedCount: tmp12 };
        formatToPlainStringResult1 = intl3.formatToPlainString(_modDef2684["1T9/af"], obj7);
      }
      items2[1] = tmp23(Text, obj6);
      tmp20Result = tmp20(tmp21, obj4);
    }
    items3 = [tmp20Result, ];
    let tmp20Result3 = null;
    if (null != formatToPlainStringResult) {
      const obj9 = { style: items4 };
      items4 = [, ];
      const obj8 = { style: tmp.count, children: items5 };
      ({ dot: arr5[0], memberDot: arr5[1] } = tmp);
      items5 = [hasOwnProperty(View, obj9), ];
      const obj10 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.countText, children: formatToPlainStringResult };
      const Text2 = tmp2(5710).Text;
      const tmp26 = hasOwnProperty;
      if (null != tmp7) {
        const intl4 = tmp2(1113).intl;
        const obj11 = { formattedCount: tmp7 };
        formatToPlainStringResult = intl4.formatToPlainString(_modDef2684.zLb6Nu, obj11);
      }
      items5[1] = tmp26(Text2, obj10);
      tmp20Result3 = tmp20(tmp21, obj8);
    }
    items3[1] = tmp20Result3;
    tmp20Result4 = tmp20(tmp21, obj3);
  } else {
    tmp20Result4 = null;
  }
  return tmp20Result4;
};
