// Module ID: 18266
// Function ID: 18267
// Name: DiscoverServerCounts
// Dependencies: [19, 17, 21, 5154, 575, 10570, 6717, 18267, 1112, 5672, 2711, 2]
// Exports: default

// Module 18266 (DiscoverServerCounts)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1112 */;
import _modDef2711 from "module_2711" /* 2711 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { counts: obj2, count: obj3, dot: size };
obj2 = { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_8, height: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.TEXT_STATUS_ONLINE };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverServerCounts.tsx");

export default function DiscoverServerCounts(arg0) {
  let items1;
  let items2;
  let members;
  let online;
  let tmp28Result2;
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
  if (isFiniteResult1) {
    let tmp8;
    if (online >= 25000) {
      const obj2 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
      const ServerIcon = tmp2(10570).ServerIcon;
      tmp8 = hasOwnProperty(ServerIcon, obj2);
    } else if (online >= 5000) {
      const obj3 = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
      const GroupIcon = tmp2(6717).GroupIcon;
      tmp8 = hasOwnProperty(GroupIcon, obj3);
    } else {
      tmp8 = null;
      if (online >= 1000) {
        let obj = { size: "xs", color: nativeDefault.colors.ICON_STATUS_ONLINE, accessible: false };
        const AssistIcon = tmp2(18267).AssistIcon;
        tmp8 = hasOwnProperty(AssistIcon, obj);
      }
    }
    tmp7 = tmp8;
  }
  let tmp15 = null;
  if (isFiniteResult) {
    let tmp16 = null;
    if (members >= 5000) {
      const compact = memo.compact;
      const str2 = compact.resolvedOptions().locale;
      const str4 = str2.split("-")[0];
      const formatted = str4.toLowerCase();
      tmp16 = null;
      const str5 = str.split("-")[0];
      if (formatted === str5.toLowerCase()) {
        const compact2 = memo.compact;
        const formatResult = compact2.format(members);
        const grouped = memo.grouped;
        let tmp19 = null;
        if (formatResult !== grouped.format(members)) {
          const ungrouped = memo.ungrouped;
          tmp19 = null;
          if (formatResult !== ungrouped.format(members)) {
            tmp19 = formatResult;
          }
        }
        tmp16 = tmp19;
      }
    }
    tmp15 = tmp16;
  }
  let tmp20 = null;
  if (isFiniteResult1) {
    let tmp21 = null;
    if (online >= 5000) {
      const compact3 = memo.compact;
      const str6 = compact3.resolvedOptions().locale;
      const str8 = str6.split("-")[0];
      const formatted1 = str8.toLowerCase();
      tmp21 = null;
      const str9 = str.split("-")[0];
      if (formatted1 === str9.toLowerCase()) {
        const compact4 = memo.compact;
        const formatResult1 = compact4.format(online);
        const grouped2 = memo.grouped;
        let tmp24 = null;
        if (formatResult1 !== grouped2.format(online)) {
          const ungrouped2 = memo.ungrouped;
          tmp24 = null;
          if (formatResult1 !== ungrouped2.format(online)) {
            tmp24 = formatResult1;
          }
        }
        tmp21 = tmp24;
      }
    }
    tmp20 = tmp21;
  }
  let formatToPlainStringResult = null;
  if (isFiniteResult) {
    const intl = tmp2(1112).intl;
    const obj4 = { count: members };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1112).t.zRl6XR, obj4);
  }
  let formatToPlainStringResult1 = null;
  if (isFiniteResult1) {
    const intl2 = tmp2(1112).intl;
    const obj5 = { membersOnline: online };
    formatToPlainStringResult1 = intl2.formatToPlainString(tmp2(1112).t["LC+S+m"], obj5);
  }
  if (null != formatToPlainStringResult) {
    let tmp31Result = null;
    const obj6 = { style: tmp.counts, children: items1 };
    if (null != formatToPlainStringResult) {
      const Text = tmp2(5672).Text;
      const tmp31 = hasOwnProperty;
      if (null != tmp15) {
        const intl3 = tmp2(1112).intl;
        const obj7 = { formattedCount: tmp15 };
        formatToPlainStringResult = intl3.formatToPlainString(_modDef2711.zLb6Nu, obj7);
      }
      const obj8 = { variant: "body-xs/medium", color: "text-subtle", children: formatToPlainStringResult };
      tmp31Result = tmp31(Text, obj8);
    }
    items1 = [tmp31Result, ];
    let tmp28Result = null;
    if (null != formatToPlainStringResult1) {
      const obj9 = { style: tmp.count, children: items2 };
      if (tmp7 == null) {
        const obj10 = { style: tmp.dot };
        tmp7 = hasOwnProperty(tmp29, obj10);
      }
      items2 = [tmp7, ];
      const Text2 = tmp2(5672).Text;
      const tmp35 = hasOwnProperty;
      if (null != tmp20) {
        const intl4 = tmp2(1112).intl;
        const obj11 = { formattedCount: tmp20 };
        formatToPlainStringResult1 = intl4.formatToPlainString(_modDef2711["1T9/af"], obj11);
      }
      const obj12 = { variant: "body-xs/medium", color: "text-subtle", children: formatToPlainStringResult1 };
      items2[1] = tmp35(Text2, obj12);
      tmp28Result = tmp28(tmp29, obj9);
    }
    items1[1] = tmp28Result;
    tmp28Result2 = tmp28(tmp29, obj6);
  } else {
    tmp28Result2 = null;
  }
  return tmp28Result2;
};
