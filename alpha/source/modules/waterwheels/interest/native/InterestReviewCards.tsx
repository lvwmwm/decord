// Module ID: 18297
// Function ID: 18298
// Name: InterestReviewCards
// Dependencies: [32, 19, 17, 21, 575, 5154, 1657, 18289, 8003, 6843, 1112, 6898, 2]
// Exports: default

// Module 18297 (InterestReviewCards)
import nativeDefault from "native" /* 575 */;
import _mod1657 from "module_1657" /* 1657 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

let set;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
let tmp2;
const intl2 = tmp2(1112);
const XSmallIcon = tmp2(6843);
const IconButton2 = tmp2(8003);
function InterestReviewCard(game) {
  let IconButton;
  let closure_129_1;
  let count;
  let deck;
  let index;
  let intl;
  let items3;
  let num;
  let num3;
  let obj4;
  let obj5;
  let scrollX;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp7;
  let tmp8;
  let tmp9;
  let viewportWidth;
  let width;
  game = game.game;
  ({ index, count, width, deck, onRemove: closure_129_1 } = game);
  ({ viewportWidth, scrollX } = game);
  let tmp = closure_10();
  const tmp2 = require;
  let items = [closure_11, deck, viewportWidth, width, PX_24, count, , , , , ];
  const useAnimatedStyle = _mod1657.useAnimatedStyle;
  items[6] = nativeDefault;
  items[7] = scrollX;
  items[8] = 2;
  items[9] = index;
  items[10] = 5;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
  const tmp5 = PX_24;
  class InterestReviewCardsTsx1 {
    constructor() {
      let items;
      const tmp = c0;
      if (tmp) {
        if (0 !== c1) {
          const diff = c2 - c3;
          const sum = c4 * diff + c3 + 2 * _undefined.space.PX_16;
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          const bound = Math.max(_undefined.space.PX_16, (tmp2 - sum) / 2 + _undefined.space.PX_16);
          const _Math4 = Math;
          const value = _undefined2.get();
          const _Math5 = Math;
          const _Math6 = Math;
          const tmp14 = -c7;
          const bound1 = Math.max(tmp14, Math.min(c7, (bound + c8 * diff + c2 / 2 - max(0, min(value, Math.max(0, sum - tmp2))) - tmp2 / 2) / diff));
          const obj = { transform: items };
          const _Math7 = Math;
          items = [{ translateY: Math.abs(bound1) * _undefined.space.PX_4 }, ];
          const obj3 = { rotateZ: `${tmp16 * c9}deg` };
          items[1] = obj3;
          const obj2 = { translateY: Math.abs(bound1) * _undefined.space.PX_4 };
          return obj;
        }
      }
      return {};
    }
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  InterestReviewCardsTsx1.__closure = items1;
  InterestReviewCardsTsx1.__workletHash = 5667801223376;
  InterestReviewCardsTsx1.__initData = tmp7;
  const animatedStyle = useAnimatedStyle(InterestReviewCardsTsx1);
  const items2 = [tmp.card, , ];
  size = { width, height: width / 0.75, marginRight: num, zIndex: num3 };
  num = 0;
  const View = tmp6(1657).View;
  const tmp19 = metroImportAll;
  if (deck) {
    num = 0;
    if (index < count - 1) {
      num = -tmp5;
    }
  }
  num3 = 0;
  if (deck) {
    num3 = count - index;
  }
  let obj = { style: items2, children: items3 };
  items2[1] = size;
  items2[2] = animatedStyle;
  let obj2 = { style: tmp.art, children: metroImportDefault(tmp6(18289), { game, width }) };
  items3 = [metroImportDefault(metroRequire, obj2), ];
  let obj3 = { style: tmp.remove, children: metroImportDefault(IconButton, obj4) };
  obj4 = {
    size: "sm",
    variant: "secondary-overlay",
    icon: metroImportDefault(XSmallIcon.XSmallIcon, { size: "xs" }),
    accessibilityLabel: intl.formatToPlainString(intl2.t.unLAkl, obj5),
    onPress() {
      return closure_1_1(game.id);
    }
  };
  IconButton = IconButton2.IconButton;
  intl = intl2.intl;
  obj5 = { gameName: game.name };
  items3[1] = metroImportDefault(metroRequire, obj3);
  return tmp19(View, obj);
}
let react = react_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_24 = nativeDefault.space.PX_24;
let createStyles = createStyles_mod;
let obj = { row: obj2, rowInset: obj3, deckRow: obj4, card: { overflow: "visible" }, art: obj5, remove: rect };
obj2 = { gap: nativeDefault.space.PX_8, alignItems: "center" };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { gap: 0, flexGrow: 1, justifyContent: "center", paddingVertical: nativeDefault.space.PX_16 };
obj5 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md };
rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function InterestReviewCardsTsx1(){let[deck,viewportWidth,width,DECK_CARD_OVERLAP,count,tokens,scrollX,DECK_MAX_DISTANCE,index,DECK_ROTATION_PER_CARD]=this.__closure;if(!deck||viewportWidth===0){return{};}const cardStep=width-DECK_CARD_OVERLAP;const contentWidth=count*cardStep+DECK_CARD_OVERLAP+2*tokens.space.PX_16;const start=Math.max(tokens.space.PX_16,(viewportWidth-contentWidth)/2+tokens.space.PX_16);const offset=Math.max(0,Math.min(scrollX.get(),Math.max(0,contentWidth-viewportWidth)));const distance=Math.max(-DECK_MAX_DISTANCE,Math.min(DECK_MAX_DISTANCE,(start+index*cardStep+width/2-offset-viewportWidth/2)/cardStep));return{transform:[{translateY:Math.abs(distance)*tokens.space.PX_4},{rotateZ:distance*DECK_ROTATION_PER_CARD+\"deg\"}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewCards.tsx");

export default function InterestReviewCards(games) {
  let BottomSheetScrollView;
  let _undefined;
  let c5;
  let c6;
  let deck;
  let onRemove;
  let scrollX;
  let viewportWidth;
  games = games.games;
  ({ onRemove: importDefault, deck } = games);
  if (deck === undefined) {
    deck = false;
  }
  let flag = games.sheet;
  if (flag === undefined) {
    flag = false;
  }
  react = undefined;
  c5 = undefined;
  c6 = undefined;
  let tmp = closure_10();
  let num = 96;
  if (deck) {
    num = 120;
  }
  if (flag) {
    BottomSheetScrollView = games(deck[11]).BottomSheetScrollView;
  } else {
    BottomSheetScrollView = c5;
  }
  let obj = games(deck[6]);
  react = obj.useSharedValue(0);
  [c5, c6] = num(react.useState(0), 2);
  const items = [tmp.row, , ];
  let rowInset = !flag;
  const tmp4 = num(react.useState(0), 2);
  const tmp5 = closure_7;
  if (!flag) {
    rowInset = tmp.rowInset;
  }
  items[1] = rowInset;
  if (deck) {
    deck = tmp.deckRow;
  }
  items[2] = deck;
  const obj2 = {
    horizontal: true,
    showsHorizontalScrollIndicator: false,
    contentContainerStyle: items,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    onContentSizeChange(arg0) {
      const tmp = deck && c5 > 0;
      if (tmp) {
        const _Math = Math;
        const _Math2 = Math;
        set = scrollX.set;
        const value = scrollX.get();
        const result = set(min(value, Math.max(0, arg0 - c5)));
      }
    },
    onScroll(nativeEvent) {
      return scrollX.set(nativeEvent.nativeEvent.contentOffset.x);
    },
    scrollEventThrottle: 16,
    children: games.map((game, index) => {
      const obj = { game, index, count: games.length, width: num, deck, viewportWidth, scrollX, onRemove: importDefault };
      return metroImportDefault(InterestReviewCard, obj, game.id);
    })
  };
  return tmp5(BottomSheetScrollView, obj2);
};
