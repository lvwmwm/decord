// Module ID: 19511
// Function ID: 19512
// Name: ConjureHomeFeaturedProjects
// Dependencies: [19, 17, 21, 5244, 575, 19477, 17082, 19481, 5762, 6859, 1113, 4381, 12, 2]

// Module 19511 (ConjureHomeFeaturedProjects)
import _modDef12 from "module_12" /* 12 */;
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5762 */;
import Card_Card from "Card/Card" /* 6859 */;
import LocalSvgDefault from "LocalSvg" /* 17082 */;
import conjureHomeCategoryIconsDefault from "conjureHomeCategoryIcons" /* 19477 */;
import conjureHomeInspirationArt from "conjureHomeInspirationArt" /* 19481 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

const conjureHomeInspirationArtDefault = conjureHomeInspirationArt;
let importDefault;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let tmp2;
let tmp7;
const intl2 = tmp7(1113);
const _modDef4381 = tmp2(4381);
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { grid: obj2, row: obj3, cell: { flex: 1 }, card: { flex: 1 }, thumbnail: obj4, backdrop: { position: "absolute", top: 0, left: 0 }, content: obj5, icon: size, body: obj6 };
obj2 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj4 = { aspectRatio: 1.8962962962962964, overflow: "hidden", borderTopStartRadius: 15, borderTopEndRadius: 15, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, borderRadius: nativeDefault.radii.sm, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj6 = { gap: nativeDefault.space.PX_4 };
let closure_7 = createStyles(obj);
let closure_8 = react.memo(function FeaturedProject(inspiration) {
  let intl;
  let items;
  let items1;
  let items2;
  let items3;
  let obj10;
  let obj5;
  inspiration = inspiration.inspiration;
  const onCopyPrompt = inspiration.onCopyPrompt;
  const tmp = closure_7();
  const obj = { children: items1 };
  const obj2 = { style: tmp.thumbnail, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items };
  size = { asset: conjureHomeInspirationArt.CONJURE_HOME_INSPIRATION_BACKDROP, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice", style: tmp.backdrop };
  const tmp4 = conjureHomeCategoryIconsDefault[inspiration.category];
  const tmp6 = LocalSvgDefault;
  items = [React3(tmp6, size), ];
  const size1 = { asset: conjureHomeInspirationArtDefault[inspiration.id], width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice" };
  const tmp8 = LocalSvgDefault;
  items[1] = React3(tmp8, size1);
  items1 = [hasOwnProperty(View, obj2), ];
  const obj3 = { style: tmp.content, children: items2 };
  const obj4 = { style: tmp.icon, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: React3(tmp4, obj5) };
  obj5 = { size: "sm", color: nativeDefault.colors.ICON_STRONG };
  items2 = [React3(View, obj4), ];
  const obj6 = { style: tmp.body, children: items3 };
  items3 = [, ];
  const obj7 = { variant: "body-sm/medium", color: "text-default", lineClamp: 1, children: inspiration.name };
  items3[0] = React3(Text_Text.Text, obj7);
  const obj8 = { variant: "body-xs/normal", color: "text-subtle", lineClamp: 2, children: inspiration.shortPrompt };
  items3[1] = React3(Text_Text.Text, obj8);
  items2[1] = hasOwnProperty(View, obj6);
  items1[1] = hasOwnProperty(View, obj3);
  const tmp9 = hasOwnProperty(metroRequire, obj);
  const Card = Card_Card.Card;
  const tmp5 = React3;
  if (null == onCopyPrompt) {
    obj10 = { padding: "none", radius: 16, style: tmp.card, children: tmp9 };
    const obj9 = { padding: "none", radius: 16, style: tmp.card, children: tmp9 };
  } else {
    obj10 = {
      padding: "none",
      radius: 16,
      style: tmp.card,
      onPress() {
          return onCopyPrompt(inspiration.fullPrompt);
        },
      accessibilityLabel: "" + inspiration.name + ", " + inspiration.shortPrompt,
      accessibilityHint: intl.string(_modDef4381["6CQjTy"]),
      children: tmp9
    };
    const _HermesInternal = HermesInternal;
    intl = intl2.intl;
  }
  return tmp5(Card, obj10);
});
const memoResult = react.memo(function ConjureHomeFeaturedProjects(onCopyPrompt) {
  let chunkResult;
  let row;
  onCopyPrompt = onCopyPrompt.onCopyPrompt;
  const inspirations = onCopyPrompt.inspirations;
  let tmp = closure_7();
  importDefault = tmp;
  let obj = {
    style: tmp.grid,
    children: chunkResult.map((arr) => {
      let cell;
      let items;
      let obj = { style: row.row, children: items };
      items = [
        arr.map((inspiration) => {
          let obj2;
          const obj = { style: cell.cell, children: closure_2_4(closure_2_8, obj2) };
          obj2 = { inspiration, onCopyPrompt };
          return closure_2_4(View, obj, inspiration.id);
        }),

      ];
      let tmp4 = null;
      const tmp = hasOwnProperty;
      const tmp3 = row;
      if (arr.length < 2) {
        let obj2 = { style: tmp3.cell };
        tmp4 = React3(tmp2, obj2);
      }
      items[1] = tmp4;
      return tmp(View, obj, arr[0].id);
    })
  };
  let obj2 = _modDef12;
  chunkResult = obj2.chunk(inspirations, 2);
  return closure_4(View, obj);
});
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx");

export default memoResult;
