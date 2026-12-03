// Module ID: 18296
// Function ID: 18297
// Name: InterestReviewGamesSheet
// Dependencies: [32, 19, 17, 21, 5154, 575, 1498, 1632, 7610, 1112, 2711, 5672, 18297, 5686, 2]
// Exports: default

// Module 18296 (InterestReviewGamesSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1112 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1498 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import _modDef2711 from "module_2711" /* 2711 */;
import Text_Text from "Text/Text" /* 5672 */;
import components_Button_Button from "components/Button/Button" /* 5686 */;
import ActionSheet2 from "ActionSheet" /* 7610 */;
import InterestReviewCardsDefault from "InterestReviewCards" /* 18297 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, content: obj3 };
obj2 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewGamesSheet.tsx");

export default function InterestReviewGamesSheet(onRemove) {
  let arr;
  let c1;
  let hasUnresolvedSelection;
  let initialGames;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let minSelection;
  let obj2;
  let obj6;
  let onDismiss;
  let onNext;
  onRemove = onRemove.onRemove;
  c1 = undefined;
  ({ initialGames, minSelection, hasUnresolvedSelection, onNext, onDismiss } = onRemove);
  const tmp = closure_8();
  const height = useWindowDimensionsDefault({ ignoreKeyboard: true }).height;
  const rect = useSafeAreaInsetsDefault();
  const bound = Math.min(height - rect.top, 320 + rect.bottom);
  [arr, c1] = react.useState(initialGames);
  const obj = { scrollable: true, startExpanded: true, startHeight: bound, maxHeight: bound, onDismiss, dismissAccessibilityLabel: intl.string(_modDef2711.e2w2u2), children: metroImportDefault(View, obj2) };
  _slicedToArray(react.useState(initialGames), 2);
  const ActionSheet = ActionSheet2.ActionSheet;
  intl = intl5.intl;
  obj2 = { style: tmp.content, children: items1 };
  const obj3 = { style: tmp.header, children: items };
  const obj4 = { variant: "heading-md/semibold", color: "text-strong", children: intl2.string(_modDef2711.FMkmoG) };
  const Heading = Text_Text.Heading;
  intl2 = intl5.intl;
  items = [metroRequire(Heading, obj4), ];
  const obj5 = { variant: "body-sm/normal", color: "text-muted", children: intl3.format(intl5.t.DbUmqv, obj6) };
  const Text = Text_Text.Text;
  intl3 = intl5.intl;
  obj6 = { num: arr.length };
  items[1] = metroRequire(Text, obj5);
  items1 = [metroImportDefault(View, obj3), , ];
  const obj7 = {
    games: arr,
    onRemove: function remove(arg0) {
      let closure_0 = arg0;
      _undefined((arr) => arr.filter((id) => id.id !== closure_1_0));
      onRemove(arg0);
    },
    sheet: true
  };
  items1[1] = metroRequire(InterestReviewCardsDefault, obj7);
  const obj8 = { text: intl4.string(intl5.t.PDTjLN), disabled: arr.length < minSelection || hasUnresolvedSelection, onPress: onNext, variant: "primary", size: "lg" };
  const Button = components_Button_Button.Button;
  intl4 = intl5.intl;
  items1[2] = metroRequire(Button, obj8);
  return metroRequire(ActionSheet, obj);
};
