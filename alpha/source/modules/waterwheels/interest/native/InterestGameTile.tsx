// Module ID: 18447
// Function ID: 18448
// Name: InterestGameTile
// Dependencies: [19, 17, 18419, 21, 5186, 575, 18446, 18448, 1658, 5733, 6638, 1113, 2682, 18440, 18444, 2]

// Module 18447 (InterestGameTile)
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import timing_timing from "timing/timing" /* 5733 */;
import timingPresets from "timingPresets" /* 6638 */;
import GameCoverDefault from "GameCover" /* 18440 */;
import InterestTileEdgeDefault from "InterestTileEdge" /* 18444 */;
import InterestGridReveal from "InterestGridReveal" /* 18446 */;
import useInterestTileSelection from "useInterestTileSelection" /* 18448 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18419 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const _modDef1658 = _mod1658;
const useInterestTileSelectionDefault = useInterestTileSelection;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
({ PixelRatio: closure_4, Pressable: hasOwnProperty, StyleSheet: metroRequire } = react_native);
({ MAX_SELECTIONS: metroImportDefault, TILE_ASPECT_RATIO: metroImportAll } = InterestGamePickerConstants);
({ jsx: c9, jsxs: c10 } = Fragment);
let closure_11 = createStyles.createStyles((borderRadius) => {
  let obj2;
  const obj = { wrapper: { borderRadius }, fill: metroRequire.absoluteFillObject, ring: obj2, interior: { position: "absolute", inset: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, art: { position: "absolute", inset: 0, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST } };
  obj2 = { borderRadius, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
  const merged = Object.assign(metroRequire.absoluteFillObject);
  ({ position: "absolute", inset: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  return obj;
});
let closure_12 = { code: "(function InterestGameTileTsx1(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{transform:[{scale:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).scale}]};})" };
let closure_13 = { code: "(function InterestGameTileTsx2(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{opacity:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).stroke>0?1:0};})" };
let closure_14 = { code: "(function InterestGameTileTsx3(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion,radius]=this.__closure;const{stroke:stroke}=interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion);return{inset:stroke,borderRadius:Math.max(0,radius-stroke)};})" };
let closure_15 = { code: "(function InterestGameTileTsx4(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion,radius]=this.__closure;const{artInset:artInset}=interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion);return{inset:artInset,borderRadius:Math.max(0,radius-artInset)};})" };
let closure_16 = { code: "(function InterestGameTileTsx5(){let[interestTileFrame,depth,visualSelected,pixelRatio,reduceMotion]=this.__closure;return{opacity:interestTileFrame(depth.get(),visualSelected.get(),pixelRatio,reduceMotion).edgeOpacity};})" };
let closure_17 = { code: "(function InterestGameTileTsx6(){let[unavailable,UNAVAILABLE_OPACITY,reduceMotion,withTiming,timingFast]=this.__closure;const opacity=unavailable?UNAVAILABLE_OPACITY:1;return{opacity:reduceMotion?opacity:withTiming(opacity,timingFast)};})" };
const memoResult = react.memo(function InterestGameTile(game) {
  let View;
  let c3;
  let closure_129_1;
  let depth;
  let formatToPlainStringResult;
  let gridPosition;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let obj4;
  let performanceTracker;
  let pressIn;
  let pressOut;
  let radius;
  let reduceMotion;
  let selected;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let unavailable;
  let visualSelected;
  let width;
  game = game.game;
  ({ width, selected, unavailable, reduceMotion, radius, onPress: closure_129_1 } = game);
  ({ performanceTracker, gridPosition } = game);
  const tmp = closure_11(radius);
  let obj = React3;
  let value = React3.get();
  const context = react.useContext(InterestGridReveal.InterestGridReadyContext);
  let items = [game.id, context];
  const callback = react.useCallback(() => context(game.id), items);
  ({ depth, visualSelected, press: c3, pressIn, pressOut } = useInterestTileSelectionDefault({ selected, unavailable, reduceMotion }));
  useInterestTileSelectionDefault({ selected, unavailable, reduceMotion });
  const items1 = [closure_12, , , , , ];
  const useAnimatedStyle = _mod1658.useAnimatedStyle;
  _mod1658;
  items1[1] = useInterestTileSelection.interestTileFrame;
  items1[2] = depth;
  items1[3] = visualSelected;
  items1[4] = value;
  items1[5] = reduceMotion;
  let c0;
  let c1;
  let c2;
  c3 = undefined;
  let c4;
  [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items1;
  class InterestGameTileTsx1 {
    constructor() {
      let items;
      let value;
      const obj = { transform: items };
      const obj2 = { scale: _undefined(value, _undefined3.get(), c3, c4).scale };
      value = _undefined2.get();
      items = [obj2];
      return obj;
    }
  }
  const items2 = [tmp11, tmp12, tmp13, tmp14, tmp15];
  InterestGameTileTsx1.__closure = items2;
  InterestGameTileTsx1.__workletHash = 12822162241357;
  InterestGameTileTsx1.__initData = tmp10;
  const animatedStyle = useAnimatedStyle(InterestGameTileTsx1);
  const items3 = [closure_13, , , , , ];
  const useAnimatedStyle2 = tmp3(1658).useAnimatedStyle;
  _mod1658;
  items3[1] = useInterestTileSelection.interestTileFrame;
  items3[2] = depth;
  items3[3] = visualSelected;
  items3[4] = value;
  items3[5] = reduceMotion;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23] = items3;
  class InterestGameTileTsx2 {
    constructor() {
      const value = _undefined2.get();
      let opacity = 0;
      if (_undefined(value, _undefined3.get(), c3, c4).stroke > 0) {
        opacity = 1;
      }
      return { opacity };
    }
  }
  const items4 = [tmp19, tmp20, tmp21, tmp22, tmp23];
  InterestGameTileTsx2.__closure = items4;
  InterestGameTileTsx2.__workletHash = 1500579784991;
  InterestGameTileTsx2.__initData = tmp18;
  const animatedStyle2 = useAnimatedStyle2(InterestGameTileTsx2);
  const items5 = [closure_14, , , , , , ];
  const useAnimatedStyle3 = tmp3(1658).useAnimatedStyle;
  _mod1658;
  items5[1] = useInterestTileSelection.interestTileFrame;
  items5[2] = depth;
  items5[3] = visualSelected;
  items5[4] = value;
  items5[5] = reduceMotion;
  items5[6] = radius;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items5;
  class InterestGameTileTsx3 {
    constructor() {
      const value = _undefined2.get();
      const stroke = _undefined(value, _undefined3.get(), c3, c4).stroke;
      const obj = { inset: stroke, borderRadius: Math.max(0, c5 - stroke) };
      return obj;
    }
  }
  const items6 = [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
  InterestGameTileTsx3.__closure = items6;
  InterestGameTileTsx3.__workletHash = 2707512303097;
  InterestGameTileTsx3.__initData = tmp26;
  const animatedStyle3 = useAnimatedStyle3(InterestGameTileTsx3);
  const items7 = [closure_15, , , , , , ];
  const useAnimatedStyle4 = tmp3(1658).useAnimatedStyle;
  _mod1658;
  items7[1] = useInterestTileSelection.interestTileFrame;
  items7[2] = depth;
  items7[3] = visualSelected;
  items7[4] = value;
  items7[5] = reduceMotion;
  items7[6] = radius;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41] = items7;
  class InterestGameTileTsx4 {
    constructor() {
      const value = _undefined2.get();
      const artInset = _undefined(value, _undefined3.get(), c3, c4).artInset;
      const obj = { inset: artInset, borderRadius: Math.max(0, c5 - artInset) };
      return obj;
    }
  }
  const items8 = [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41];
  InterestGameTileTsx4.__closure = items8;
  InterestGameTileTsx4.__workletHash = 1513943919966;
  InterestGameTileTsx4.__initData = tmp35;
  const animatedStyle4 = useAnimatedStyle4(InterestGameTileTsx4);
  const items9 = [closure_16, , , , , ];
  const useAnimatedStyle5 = tmp3(1658).useAnimatedStyle;
  _mod1658;
  items9[1] = useInterestTileSelection.interestTileFrame;
  items9[2] = depth;
  items9[3] = visualSelected;
  items9[4] = value;
  items9[5] = reduceMotion;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49] = items9;
  class InterestGameTileTsx5 {
    constructor() {
      let value;
      const obj = { opacity: _undefined(value, _undefined3.get(), c3, c4).edgeOpacity };
      value = _undefined2.get();
      return obj;
    }
  }
  const items10 = [tmp45, tmp46, tmp47, tmp48, tmp49];
  InterestGameTileTsx5.__closure = items10;
  InterestGameTileTsx5.__workletHash = 8773197165564;
  InterestGameTileTsx5.__initData = tmp44;
  const animatedStyle5 = useAnimatedStyle5(InterestGameTileTsx5);
  const items11 = [closure_17, unavailable, 0.4, reduceMotion, , ];
  const useAnimatedStyle6 = tmp3(1658).useAnimatedStyle;
  _mod1658;
  items11[4] = timing_timing.withTiming;
  items11[5] = timingPresets.timingFast;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57] = items11;
  class InterestGameTileTsx6 {
    constructor() {
      let num = 1;
      if (c0) {
        num = c1;
      }
      let opacity = num;
      if (!c2) {
        opacity = _undefined(num, c4);
      }
      return { opacity };
    }
  }
  const items12 = [tmp53, tmp54, tmp55, tmp56, tmp57];
  InterestGameTileTsx6.__closure = items12;
  InterestGameTileTsx6.__workletHash = 3380651172288;
  InterestGameTileTsx6.__initData = tmp52;
  let obj2 = {
    accessibilityLabel: game.name,
    accessibilityRole: "button",
    accessibilityState: { disabled: unavailable, selected },
    accessibilityHint: formatToPlainStringResult,
    onPress() {
      _undefined();
      closure_1_1(game.id);
    },
    onPressIn: pressIn,
    onPressOut: pressOut,
    style: items13,
    children: authStore(View, obj4)
  };
  formatToPlainStringResult = undefined;
  const animatedStyle6 = useAnimatedStyle6(InterestGameTileTsx6);
  const tmp60 = hasOwnProperty;
  if (unavailable) {
    const intl = tmp3(1113).intl;
    const obj3 = { count: max, max };
    formatToPlainStringResult = intl.formatToPlainString(tmp7(2682).v9v0uY, obj3);
  }
  items13 = [tmp.wrapper, ];
  size = { width, height: obj.roundToNearestPixel(width / metroImportAll) };
  items13[1] = size;
  obj4 = { style: items14, children: items16 };
  items14 = [tmp.fill, animatedStyle];
  View = tmp7(1658).View;
  const obj5 = { pointerEvents: "none", style: items15 };
  items15 = [tmp.ring, animatedStyle2];
  items16 = [React4(_modDef1658.View, obj5), , ];
  const obj6 = { pointerEvents: "none", style: items17 };
  items17 = [tmp.interior, animatedStyle3];
  items16[1] = React4(_modDef1658.View, obj6);
  const obj7 = { style: items18, children: items20 };
  items18 = [tmp.art, animatedStyle4];
  const View2 = tmp7(1658).View;
  const obj8 = { style: items19, children: React4(GameCoverDefault, { game, width, performanceTracker, gridPosition, onReady: callback }) };
  items19 = [tmp.fill, animatedStyle6];
  const View3 = tmp7(1658).View;
  items20 = [React4(View3, obj8), React4(InterestTileEdgeDefault, { radius, style: animatedStyle5 })];
  items16[2] = authStore(View2, obj7);
  return React4(tmp60, obj2);
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTile.tsx");

export default memoResult;
