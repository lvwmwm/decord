// Module ID: 19955
// Function ID: 19956
// Name: ConjurePerfTraceStatsHeader
// Dependencies: [19, 17, 21, 5398, 575, 15735, 19956, 5926, 2]
// Exports: default, usePerfCategoryColors

// Module 19955 (ConjurePerfTraceStatsHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5926 */;
import ConjurePerfTraceCategorySet from "ConjurePerfTraceCategorySet" /* 15735 */;
import ConjurePerfTraceFormat from "ConjurePerfTraceFormat" /* 19956 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let id, ms;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let react = react_mod;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { slot0: obj2, slot1: obj3, slot2: obj4, slot3: obj5, slot4: { backgroundColor: nativeDefault.colors.ICON_STRONG }, slot5: { backgroundColor: nativeDefault.colors.STATUS_WARNING }, slot6: { backgroundColor: nativeDefault.colors.STATUS_POSITIVE }, slot7: { backgroundColor: nativeDefault.colors.ICON_MUTED }, slot8: { backgroundColor: nativeDefault.colors.ICON_SUBTLE }, slot9: { backgroundColor: nativeDefault.colors.ICON_SUBTLE } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_NOTIFICATION };
obj4 = { backgroundColor: nativeDefault.colors.TEXT_LINK };
obj5 = { backgroundColor: nativeDefault.colors.ICON_FEEDBACK_INFO };
({ backgroundColor: nativeDefault.colors.ICON_STRONG });
({ backgroundColor: nativeDefault.colors.STATUS_WARNING });
({ backgroundColor: nativeDefault.colors.STATUS_POSITIVE });
({ backgroundColor: nativeDefault.colors.ICON_MUTED });
({ backgroundColor: nativeDefault.colors.ICON_SUBTLE });
({ backgroundColor: nativeDefault.colors.ICON_SUBTLE });
let closure_6 = createStyles(obj);
createStyles = createStyles_mod;
const createStyles2 = createStyles.createStyles;
const obj12 = { header: { gap: nativeDefault.space.PX_4 }, bar: { flexDirection: "row", height: 6, borderRadius: nativeDefault.radii.xs, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG }, legend: { flexDirection: "row", flexWrap: "wrap", columnGap: nativeDefault.space.PX_12, rowGap: nativeDefault.space.PX_4 }, legendItem: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 }, swatch: size };
({ gap: nativeDefault.space.PX_4 });
({ flexDirection: "row", height: 6, borderRadius: nativeDefault.radii.xs, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG });
({ flexDirection: "row", flexWrap: "wrap", columnGap: nativeDefault.space.PX_12, rowGap: nativeDefault.space.PX_4 });
({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 });
size = { width: 8, height: 8, borderRadius: nativeDefault.radii.xs };
let closure_7 = createStyles2(obj12);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/debug/perf_trace/native/ConjurePerfTraceStatsHeader.tsx");

export default function ConjurePerfTraceStatsHeader(stats) {
  let categories;
  let categories1;
  let closure_2;
  let items1;
  stats = stats.stats;
  const categorySet = stats.categorySet;
  let tmp = closure_7();
  react = tmp;
  let tmp2 = closure_6();
  let closure_0 = tmp2;
  let items = [tmp2];
  let closure_3 = react.useMemo(() => {
    const items = [, , , , , , , , , ];
    ({ slot0: arr[0], slot1: arr[1], slot2: arr[2], slot3: arr[3], slot4: arr[4], slot5: arr[5], slot6: arr[6], slot7: arr[7], slot8: arr[8], slot9: arr[9] } = closure_0);
    return items;
  }, items);
  let obj = { style: tmp.header, children: items1 };
  let obj2 = {
    style: tmp.bar,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: categories.map((ms, index) => {
      let items;
      ms = ms.ms;
      let tmp2 = null;
      if (0 !== ms) {
        const obj = { style: items };
        const obj2 = ConjurePerfTraceCategorySet;
        items = [closure_3[obj2.perfCategoryColorSlot(obj2, categorySet, index)], ];
        const obj3 = { flex: ms };
        items[1] = obj3;
        tmp2 = React3(View, obj, tmp);
      }
      return tmp2;
    })
  };
  categories = stats.categories;
  let tmp4 = closure_3;
  let tmp5 = closure_4;
  items1 = [closure_4(closure_3, obj2), , ];
  let obj3 = {
    style: tmp.legend,
    children: categories1.map((id, index) => {
      let items;
      let items1;
      id = id.id;
      const label = id.label;
      const obj = ConjurePerfTraceFormat;
      const perfCategoryTotalResult = obj.perfCategoryTotal(stats, id);
      const obj3 = { style: items };
      items = [closure_2.swatch, ];
      const obj2 = { style: closure_2.legendItem, children: items1 };
      const obj4 = ConjurePerfTraceCategorySet;
      items[1] = closure_3[obj4.perfCategoryColorSlot(obj4, categorySet, index)];
      items1 = [React3(View, obj3), React3(Text_Text.Text, { variant: "body-xs/normal", color: "text-muted", children: label }), ];
      let tmp6Result = null;
      const tmp4 = hasOwnProperty;
      const tmp5 = View;
      const tmp6 = React3;
      if (null != perfCategoryTotalResult) {
        const obj5 = { variant: "body-xs/normal", color: "text-subtle", children: perfCategoryTotalResult };
        tmp6Result = tmp6(Text_Text.Text, obj5);
      }
      items1[2] = tmp6Result;
      return tmp4(tmp5, obj2, id);
    })
  };
  categories1 = categorySet.categories;
  items1[1] = closure_4(closure_3, obj3);
  let tmp5Result = null;
  const tmp3 = closure_5;
  if (null != stats.summary) {
    let obj4 = { variant: "body-sm/normal", color: "text-default", children: stats.summary };
    tmp5Result = tmp5(stats(categorySet[7]).Text, obj4);
  }
  items1[2] = tmp5Result;
  return tmp3(tmp4, obj);
};
export function usePerfCategoryColors() {
  const tmp = closure_6();
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => {
    const items = [, , , , , , , , , ];
    ({ slot0: arr[0], slot1: arr[1], slot2: arr[2], slot3: arr[3], slot4: arr[4], slot5: arr[5], slot6: arr[6], slot7: arr[7], slot8: arr[8], slot9: arr[9] } = closure_0);
    return items;
  }, items);
}
