// Module ID: 18481
// Function ID: 18482
// Name: InterestReviewGamesSheet
// Dependencies: [32, 19, 17, 21, 5188, 575, 7653, 1113, 2684, 5710, 9385, 18482, 8041, 6886, 2]
// Exports: default

// Module 18481 (InterestReviewGamesSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef2684 from "module_2684" /* 2684 */;
import GameProfileHorizontalScrollViewDefault from "GameProfileHorizontalScrollView" /* 9385 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let rect;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, content: obj3, carousel: obj4, cards: obj5, card: { width: 105, height: 140 }, art: obj6, remove: rect };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16 };
obj4 = { marginHorizontal: -nativeDefault.space.PX_16 };
obj5 = { gap: nativeDefault.space.PX_10, paddingHorizontal: nativeDefault.space.PX_16 };
obj6 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md };
rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx");

export default function InterestReviewGamesSheet(onRemove) {
  let _undefined;
  let arr;
  let c2;
  let closure_1;
  let initialGames;
  let intl;
  let intl2;
  let intl3;
  let items;
  let items1;
  let obj2;
  let obj6;
  let onDismiss;
  onRemove = onRemove.onRemove;
  dependencyMap = undefined;
  ({ initialGames, onDismiss } = onRemove);
  const tmp = closure_8();
  importDefault = tmp;
  [arr, c2] = _slicedToArray(react.useState(initialGames), 2);
  const tmp2 = _slicedToArray(react.useState(initialGames), 2);
  let obj = { startExpanded: true, onDismiss, dismissAccessibilityLabel: intl.string(_modDef2684.e2w2u2), children: closure_7(View, obj2) };
  const ActionSheet = onRemove(7653).ActionSheet;
  intl = onRemove(1113).intl;
  obj2 = { style: tmp.content, children: items1 };
  let obj3 = { style: tmp.header, children: items };
  let obj4 = { variant: "heading-md/semibold", color: "text-strong", children: intl2.string(_modDef2684.FMkmoG) };
  const Heading = onRemove(5710).Heading;
  intl2 = onRemove(1113).intl;
  items = [closure_6(Heading, obj4), ];
  let obj5 = { variant: "body-sm/normal", color: "text-muted", children: intl3.format(onRemove(1113).t.DbUmqv, obj6) };
  const Text = onRemove(5710).Text;
  intl3 = onRemove(1113).intl;
  obj6 = { num: arr.length };
  items[1] = closure_6(Text, obj5);
  items1 = [closure_7(View, obj3), ];
  let obj7 = {
    style: tmp.carousel,
    contentContainerStyle: tmp.cards,
    showsHorizontalScrollIndicator: false,
    children: arr.map((game) => {
      let IconButton;
      let XSmallIcon;
      let intl;
      let items;
      let obj3;
      let obj5;
      let obj6;
      let obj7;
      const obj = { style: closure_1.card, children: items };
      const obj2 = { style: closure_1.art, children: closure_1_6(closure_1(c2[11]), obj3) };
      obj3 = { game, width: 105 };
      items = [closure_1_6(View, obj2), ];
      const obj4 = { style: closure_1.remove, children: closure_1_6(IconButton, obj5) };
      obj5 = {
        size: "sm",
        variant: "secondary-overlay",
        icon: closure_1_6(XSmallIcon, obj6),
        accessibilityLabel: intl.formatToPlainString(onRemove(c2[7]).t.unLAkl, obj7),
        onPress() {
          const id = game.id;
          c2((arr) => arr.filter((id) => id.id !== id));
          onRemove(id);
        }
      };
      IconButton = onRemove(c2[12]).IconButton;
      obj6 = { size: "xs", color: closure_1(c2[5]).colors.ICON_OVERLAY_LIGHT };
      XSmallIcon = onRemove(c2[13]).XSmallIcon;
      intl = onRemove(c2[7]).intl;
      obj7 = { gameName: game.name };
      items[1] = closure_1_6(View, obj4);
      return closure_1_7(View, obj, game.id);
    })
  };
  const tmp3 = GameProfileHorizontalScrollViewDefault;
  items1[1] = closure_6(tmp3, obj7);
  return closure_6(ActionSheet, obj);
};
