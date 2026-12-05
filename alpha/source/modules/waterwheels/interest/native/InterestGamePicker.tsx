// Module ID: 18353
// Function ID: 18354
// Name: InterestGamePicker
// Dependencies: [32, 19, 17, 5219, 2145, 18337, 1071, 21, 5218, 575, 18338, 18354, 1658, 5762, 6665, 1113, 2712, 18358, 18356, 18351, 1258, 5727, 1633, 6963, 1502, 1381, 5730, 8829, 504, 18360, 6803, 14771, 5647, 18361, 18362, 5227, 7314, 5925, 5645, 18363, 9330, 7594, 9040, 5736, 18364, 7390, 18365, 18355, 18357, 5750, 18685, 2]
// Exports: default

// Module 18353 (InterestGamePicker)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl11 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import _mod1658 from "module_1658" /* 1658 */;
import _modDef2712 from "module_2712" /* 2712 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5227 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5645 */;
import HapticUtils from "HapticUtils" /* 5647 */;
import timing_timing from "timing/timing" /* 5762 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import timingPresets from "timingPresets" /* 6665 */;
import GameAutocompleteUtils from "GameAutocompleteUtils" /* 6803 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6963 */;
import useGame2 from "useGame" /* 9330 */;
import InterestPickerPerformance2 from "InterestPickerPerformance" /* 18351 */;
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet" /* 18363 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import GameStore from "GameStore" /* 2145 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18337 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let map, results, set;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_23;
let closure_25;
let closure_26;
let closure_27;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
({ Keyboard: hasOwnProperty, PixelRatio: metroRequire, Pressable: metroImportDefault, View: metroImportAll } = react_native);
({ FIRST_RUN_TRAY_ENTER: unpackModuleId, FIRST_RUN_TRAY_EXIT: closure_12, FOOTER_BORDER_WIDTH: map1, GRID_COLUMNS: closure_14, GRID_GAP: closure_15, MAX_SELECTIONS: closure_16, MIN_SELECTIONS: closure_17, SCREEN_HORIZONTAL_PADDING: closure_18, GRID_SELECTED_BORDER_WIDTH: closure_19, GRID_SELECTED_GAP_WIDTH: closure_20, TILE_ASPECT_RATIO: closure_21, TRAY_ENTER_MS: closure_22, TRAY_EXIT_MS: closure_23 } = InterestGamePickerConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: closure_25, jsxs: closure_26, Fragment: closure_27 } = Fragment);
let c28 = "waterwheels-interest-review-games";
let closure_29 = createStyles.createStyles((borderRadius, minWidth) => {
  let obj14;
  let obj9;
  const obj = { screen: { flex: 1 }, body: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, header: { height: nativeDefault.space.PX_64, paddingHorizontal: left, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, skip: { color: nativeDefault.colors.TEXT_BRAND }, content: { flexGrow: 1 }, empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: left, gap: nativeDefault.space.PX_4 }, intro: { flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 }, subtitle: { textAlign: "center" }, search: { flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 }, searchField: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md }, navLeading: { minWidth, flexShrink: 0 }, navTitle: { flex: 1, alignSelf: "stretch", justifyContent: "center", minWidth: 0 }, navActions: { minWidth, flexShrink: 0, alignItems: "flex-end" }, grid: obj9, gridRow: { flexDirection: "row" }, tileWrapper: { borderRadius }, tile: { flex: 1, overflow: "hidden", borderRadius, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, selected: { position: "absolute", inset: 0, borderWidth: inset, borderRadius, borderColor: nativeDefault.colors.BACKGROUND_BRAND }, selectedInner: { position: "absolute", inset, borderWidth, borderRadius: Math.max(0, borderRadius - inset), borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, status: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: left }, footerPosition: { position: "absolute", bottom: 0, left: 0, right: 0 }, footer: { paddingTop: 64 }, footerContent: obj14, fan: { position: "absolute", left, width: "50%", maxWidth: 200 }, footerActions: { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 }, nextButton: { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ height: nativeDefault.space.PX_64, paddingHorizontal: left, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" });
  ({ color: nativeDefault.colors.TEXT_BRAND });
  ({ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: left, gap: nativeDefault.space.PX_4 });
  ({ flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 });
  ({ flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 });
  obj9 = { gap, paddingHorizontal: left, paddingTop: 0 };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md });
  ({ flex: 1, overflow: "hidden", borderRadius, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ position: "absolute", inset: 0, borderWidth: inset, borderRadius, borderColor: nativeDefault.colors.BACKGROUND_BRAND });
  ({ position: "absolute", inset, borderWidth, borderRadius: Math.max(0, borderRadius - inset), borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: left });
  obj14 = { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", borderTopWidth: map1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_HIGH);
  ({ flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 });
  ({ minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 });
  return obj;
});
let closure_30 = { code: "(function InterestGamePickerTsx1(){let[selected,depth]=this.__closure;return{opacity:selected?0:1-Math.min(1,Math.max(0,depth.get())/0.2)};})" };
let closure_31 = { code: "(function InterestGamePickerTsx2(){let[reduceMotion,TILE_PRESSED_SCALE,depth,selectionScale]=this.__closure;return{transform:[{scale:reduceMotion?1:(1-(1-TILE_PRESSED_SCALE)*depth.get())*selectionScale.get()}]};})" };
let closure_32 = { code: "(function InterestGamePickerTsx3(){let[unavailable,reduceMotion,withTiming,timingFast]=this.__closure;const opacity=unavailable?0.4:1;return{opacity:reduceMotion?opacity:withTiming(opacity,timingFast)};})" };
let closure_33 = react.memo(function StaticInterestGameTile(game) {
  let View;
  let formatToPlainStringResult;
  let gridPosition;
  let items10;
  let items11;
  let items12;
  let items13;
  let items8;
  let items9;
  let obj6;
  let performanceTracker;
  let radius;
  let selected;
  let styles;
  let tmp10;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp8;
  let tmp9;
  let width;
  game = game.game;
  ({ width, selected } = game);
  const unavailable = game.unavailable;
  const reduceMotion = game.reduceMotion;
  ({ styles, onPress: react } = game);
  let tmp = game;
  ({ performanceTracker, gridPosition, radius } = game);
  const context = react.useContext(game(unavailable[11]).InterestGridReadyContext);
  let items = [game.id, context];
  const callback = react.useCallback(() => context(game.id), items);
  let obj = game(unavailable[12]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = game(unavailable[12]);
  const sharedValue1 = obj2.useSharedValue(1);
  const ref = react.useRef(selected);
  const items1 = [reduceMotion, selected, sharedValue1];
  const effect = react.useEffect(() => {
    let current = !selected;
    if (selected) {
      current = ref.current;
    }
    if (!current) {
      current = reduceMotion;
    }
    if (!current) {
      set = sharedValue1.set;
      const withSequence = _mod1658.withSequence;
      _mod1658;
      const obj = timing_timing;
      const withTimingResult = obj.withTiming(1.02, timingPresets.timingFast);
      const obj2 = timing_timing;
      const result = set(withSequence(withTimingResult, obj2.withTiming(1, timingPresets.timingFast)));
    }
    ref.current = selected;
  }, items1);
  const items2 = [closure_30, selected, sharedValue];
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items2;
  const obj3 = game(unavailable[12]);
  class InterestGamePickerTsx1 {
    constructor() {
      let opacity = 0;
      if (!c0) {
        const _Math = Math;
        const _Math2 = Math;
        opacity = 1 - Math.min(1, Math.max(0, _undefined.get()) / 0.2);
      }
      return { opacity };
    }
  }
  const items3 = [tmp9, tmp10];
  InterestGamePickerTsx1.__closure = items3;
  InterestGamePickerTsx1.__workletHash = 14342270959027;
  InterestGamePickerTsx1.__initData = tmp8;
  const animatedStyle = obj3.useAnimatedStyle(InterestGamePickerTsx1);
  const items4 = [closure_31, reduceMotion, 0.98, sharedValue, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items4;
  const tmpResult = tmp(unavailable[12]);
  class InterestGamePickerTsx2 {
    constructor() {
      let items;
      let num = 1;
      if (!c0) {
        const diff = 1 - c1;
        const result = diff * _undefined.get();
        num = (1 - result) * _undefined2.get();
      }
      const obj = { transform: items };
      items = [{ scale: num }];
      return obj;
    }
  }
  const items5 = [tmp13, tmp14, tmp15, tmp16];
  InterestGamePickerTsx2.__closure = items5;
  InterestGamePickerTsx2.__workletHash = 6196820908735;
  InterestGamePickerTsx2.__initData = tmp12;
  const animatedStyle1 = tmpResult.useAnimatedStyle(InterestGamePickerTsx2);
  const items6 = [closure_32, unavailable, reduceMotion, , ];
  const useAnimatedStyle = tmp(tmp2[12]).useAnimatedStyle;
  tmp(unavailable[12]);
  items6[3] = tmp(unavailable[13]).withTiming;
  items6[4] = tmp(unavailable[14]).timingFast;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp19, tmp20, tmp21, tmp22, tmp23] = items6;
  class InterestGamePickerTsx3 {
    constructor() {
      let num = 1;
      if (c0) {
        num = 0.4;
      }
      let opacity = num;
      if (!c1) {
        opacity = _undefined(num, c3);
      }
      return { opacity };
    }
  }
  const items7 = [tmp20, tmp21, tmp22, tmp23];
  InterestGamePickerTsx3.__closure = items7;
  InterestGamePickerTsx3.__workletHash = 3898940419441;
  InterestGamePickerTsx3.__initData = tmp19;
  const obj4 = {
    accessibilityLabel: game.name,
    accessibilityRole: "button",
    accessibilityState: { disabled: unavailable, selected },
    accessibilityHint: formatToPlainStringResult,
    onPress() {
      return react(game.id);
    },
    onPressIn() {
      const tmp = unavailable;
      if (!tmp) {
        set = sharedValue.set;
        const obj = timing_timing;
        const result = set(obj.withTiming(1, timingPresets.timingFast));
      }
    },
    onPressOut() {
      set = sharedValue.set;
      const obj = timing_timing;
      return set(obj.withTiming(0, timingPresets.timingFast));
    },
    style: items8,
    children: closure_26(View, obj6)
  };
  formatToPlainStringResult = undefined;
  const animatedStyle2 = useAnimatedStyle(InterestGamePickerTsx3);
  const tmp26 = sharedValue1;
  if (unavailable) {
    const intl = tmp(tmp2[15]).intl;
    const obj5 = { count: max, max };
    formatToPlainStringResult = intl.formatToPlainString(selected(tmp2[16]).v9v0uY, obj5);
  }
  items8 = [styles.tileWrapper, ];
  size = { width, height: sharedValue.roundToNearestPixel(width / closure_21) };
  items8[1] = size;
  obj6 = { style: items9, children: items12 };
  items9 = [styles.screen, animatedStyle1];
  const obj7 = { style: styles.tile, children: items11 };
  View = selected(tmp2[12]).View;
  const obj8 = { style: items10, children: closure_25(selected(unavailable[17]), { game, width, performanceTracker, gridPosition, onReady: callback }) };
  items10 = [styles.screen, animatedStyle2];
  const View2 = selected(tmp2[12]).View;
  items11 = [closure_25(View2, obj8), closure_25(selected(tmp2[18]), { radius, style: animatedStyle })];
  items12 = [closure_26(ref, obj7), ];
  if (selected) {
    const obj10 = { pointerEvents: "none", style: styles.selected };
    const obj9 = { children: items13 };
    items13 = [closure_25(ref, obj10), ];
    const obj11 = { pointerEvents: "none", style: styles.selectedInner };
    items13[1] = closure_25(ref, obj11);
    selected = tmp30(closure_27, obj9);
  }
  items12[1] = selected;
  return closure_25(tmp26, obj4);
});
let closure_34 = { code: "(function InterestGamePickerTsx4(){let[reduceMotion,trayProgress,footerHeight,footerInset,tokens]=this.__closure;return{opacity:reduceMotion?trayProgress.get():1,transform:[{translateY:reduceMotion?0:(1-trayProgress.get())*(footerHeight>0?footerInset:tokens.space.PX_128)}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  let Button2;
  let HeaderTextButton;
  let SearchBar;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let arr3;
  let c16;
  let c22;
  let c23;
  let columnGap;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let isLoading;
  let items32;
  let items33;
  let items34;
  let items35;
  let items36;
  let items37;
  let items38;
  let items39;
  let items40;
  let items42;
  let items43;
  let items44;
  let items45;
  let items46;
  let minResult;
  let minSelection;
  let obj11;
  let obj14;
  let obj21;
  let obj24;
  let obj27;
  let obj40;
  let obj43;
  let obj44;
  let obj45;
  let obj48;
  let onLayout;
  let onRowSeen;
  let ref;
  let retry;
  let setGridRevealed;
  let str;
  let str3;
  let str4;
  let string2Result;
  let subtitle;
  let title;
  let tmp18;
  let tmp20;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp90;
  let useReducedMotion;
  const f116555 = (item, index) => item !== first4[index];
  const f116579 = (arr, index) => {
    let items;
    let onPress;
    let radius;
    let width;
    let closure_0 = index;
    let obj = {
      style: items,
      onLayout(nativeEvent) {
        closure_67.onRowLayout(index + 1, nativeEvent);
        const tmp = index;
        const tmp3 = closure_45;
        if (!tmp3) {
          first.setRow(tmp, nativeEvent.nativeEvent.layout);
        }
      },
      children: arr.map((game, index) => {
        const hasItem = stateFromStoresArray.includes(game.id);
        let tmp2 = !hasItem;
        const arr = stateFromStoresArray;
        if (tmp2) {
          let length;
          const tmp3 = flag;
          if (tmp3) {
            length = arr.length;
          } else {
            length = memo7.length;
          }
          tmp2 = length >= authStore3;
        }
        const obj = { game, performanceTracker, gridPosition: index * gesture + index, width, selected: hasItem, unavailable: tmp2, reduceMotion: stateFromStores, styles, radius, onPress };
        return closure_25(closure_33, obj, game.id);
      })
    };
    items = [styles.gridRow, ];
    const obj2 = { columnGap };
    items[1] = obj2;
    return ref2(first, obj, index);
  };
  catalog = catalog.catalog;
  ({ performanceContext: importDefault, title, minSelection } = catalog);
  ({ onRowSeen, subtitle } = catalog);
  if (minSelection === undefined) {
    minSelection = ref;
  }
  const onContinue = catalog.onContinue;
  const onSkip = catalog.onSkip;
  let initialSelection = catalog.initialSelection;
  if (initialSelection === undefined) {
    initialSelection = [];
  }
  let flag = catalog.allowEmptySelection;
  if (flag === undefined) {
    flag = false;
  }
  const onGameToggle = catalog.onGameToggle;
  const onSearch = catalog.onSearch;
  c16 = undefined;
  c22 = undefined;
  c23 = undefined;
  let ref6;
  let ref10;
  let stateFromStores;
  let c38;
  let c39;
  let closure_40;
  results = undefined;
  let error;
  let onSelect;
  let closure_45;
  let closure_46;
  let closure_47;
  let closure_48;
  let memo;
  let stateFromStores2;
  let ref11;
  let memo2;
  let memo4;
  let arr19;
  let memo5;
  let closure_56;
  let closure_57;
  let stateFromStoresArray;
  let memo6;
  let memo7;
  let closure_61;
  let closure_62;
  let sum1;
  let first4;
  let c65;
  let sum2;
  let closure_67;
  let scrollY;
  let sharedValue;
  let ref12;
  let result1;
  let ref13;
  let closure_74;
  let closure_75;
  let closure_76;
  let onRemove;
  function restoreTrendingScroll() {
    const current = ref4.current;
    const tmp2 = closure_46;
    if (tmp2) {
      if (null != current) {
        if (null != ref5.current) {
          if (null != key.current) {
            if (ref6.current > 0) {
              if (null != ref2.current) {
                const _Math = Math;
                const _Math2 = Math;
                const bound = Math.min(current, Math.max(0, tmp5.current + tmp4.current + sum2 - tmp6.current));
                const current2 = tmp7.current;
                const obj = { y: bound, animated: false };
                current2.scrollTo(obj);
                const result = scrollY.set(bound);
                closure_67.onScroll(bound, ref6.current);
                if (bound === current) {
                  tmp.current = null;
                }
              }
            }
          }
        }
      }
    }
  }
  let obj = initialSelection;
  let tmp = onSkip;
  const performanceTracker = onSkip(initialSelection.useState(() => {
    const InterestPickerPerformance = InterestPickerPerformance2.InterestPickerPerformance;
    const random = Math.random();
    const interestPickerPerformance = new InterestPickerPerformance((arg0) => {
      const obj = { sample_rate: catalog(onContinue[19]).COVER_LOAD_SAMPLE_RATE };
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_COVER_LOADED = ref1.WATERWHEELS_INTEREST_COVER_LOADED;
      require("AnalyticsUtils");
      const merged = Object.assign(closure_1_1);
      const merged1 = Object.assign(arg0);
      return track(WATERWHEELS_INTEREST_COVER_LOADED, obj);
    }, (arg0) => {
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_PICKER_READY = ref1.WATERWHEELS_INTEREST_PICKER_READY;
      const obj = {};
      require("AnalyticsUtils");
      const merged = Object.assign(closure_1_1);
      const merged1 = Object.assign(arg0);
      return track(WATERWHEELS_INTEREST_PICKER_READY, obj);
    }, random < InterestPickerPerformance2.COVER_LOAD_SAMPLE_RATE);
    return interestPickerPerformance;
  }), 1)[0];
  let items = [performanceTracker];
  const effect = initialSelection.useEffect(() => {
    let closure_0;
    const timeout = setTimeout(() => performanceTracker.finish("timeout"), catalog(onContinue[19]).PICKER_READY_TIMEOUT_MS);
    return () => {
      clearTimeout(closure_0);
      first.finish("abandoned");
    };
  }, items);
  let obj2 = onGameToggle;
  let tmp4 = catalog;
  let tmp5 = onContinue;
  const roundToNearestPixel = onGameToggle.roundToNearestPixel;
  let obj3 = catalog(onContinue[21]);
  const tmp6 = importDefault;
  const roundToNearestPixelResult = roundToNearestPixel(obj3.useToken(require("native").modules.mobile.INPUT_FIELD_RADIUS_LG));
  let c9 = roundToNearestPixelResult;
  const tmp8 = onSkip(initialSelection.useState(0), 2);
  let closure_10 = tmp8[1];
  const tmp9 = ref6(roundToNearestPixelResult, Math.max(require("native").space.PX_64, tmp8[0]));
  const gridRow = tmp9;
  const bottom = require("useSafeAreaInsets")().bottom;
  const tmp10 = onSkip(initialSelection.useState(0), 2);
  const first1 = tmp10[0];
  let closure_13 = tmp10[1];
  const tmp12 = onSkip(initialSelection.useState(() => {
    set = new Set(initialSelection);
    const fromResult = from(set);
    return fromResult.slice(0, authStore3);
  }), 2);
  const first2 = tmp12[0];
  let closure_15 = tmp12[1];
  let tmp14 = onSkip(initialSelection.useState(""), 2);
  [arr3, c16] = tmp14;
  ref = initialSelection.useRef(arr3);
  initialSelection.useRef(false);
  const tmp15 = onSkip(initialSelection.useState(false), 2);
  const first3 = tmp15[0];
  let closure_20 = tmp15[1];
  const ref3 = initialSelection.useRef(false);
  [tmp18, c22] = onSkip(initialSelection.useState(false), 2);
  onSkip(initialSelection.useState(false), 2);
  [tmp20, c23] = onSkip(initialSelection.useState(0), 2);
  onSkip(initialSelection.useState(0), 2);
  const ref1 = initialSelection.useRef(null);
  const ref2 = initialSelection.useRef(null);
  const ref4 = initialSelection.useRef(null);
  const ref5 = initialSelection.useRef(null);
  const key = initialSelection.useRef(null);
  ref6 = initialSelection.useRef(0);
  const ref7 = initialSelection.useRef(false);
  const ref8 = initialSelection.useRef(false);
  const ref9 = initialSelection.useRef(false);
  const tmp23 = require("useKeyboardIsOpen")();
  let obj4 = catalog(onContinue[24]);
  const appEntryKey = obj4.useAppEntryKey();
  const callback = initialSelection.useCallback(() => {
    ref4.current = null;
    ref8.current = false;
    ref9.current = false;
    _undefined3(false);
    ref3.current = false;
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_20(false);
  }, []);
  let items1 = [callback];
  const callback1 = initialSelection.useCallback(() => {
    if (!ref9.current) {
      if (ref7.current) {
        ref8.current = true;
      } else {
        callback();
      }
    }
  }, items1);
  const items2 = [callback];
  const callback2 = initialSelection.useCallback(() => {
    ref7.current = false;
    if (ref8.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = initialSelection.useEffect(() => {
    let obj = catalog(onContinue[23]);
    const obj2 = { appEntryKey };
    const keyboardIsOpen = obj.getKeyboardIsOpen(obj2);
    const obj3 = catalog(onContinue[23]);
    const obj4 = { appEntryKey };
    return obj3.subscribeToKeyboardIsOpen((arg0) => {
      let current = closure_0 && !arg0;
      closure_0 = arg0;
      if (!current) {
        if (current) {
          current = ref2.current;
        }
        if (current) {
          ref9.current = true;
          c22(true);
          ref8.current = false;
        }
      } else {
        callback1();
      }
    }, obj4);
  }, items3);
  const tmp29 = require("useBackPressHandler");
  const obj5 = catalog(onContinue[25]);
  let isAndroidResult = obj5.isAndroid();
  if (isAndroidResult) {
    isAndroidResult = first3 || arr3.length > 0;
  }
  tmp29(() => {
    const obj = useKeyboardIsOpen;
    const obj2 = { appEntryKey };
    if (obj.getKeyboardIsOpen(obj2)) {
      hasOwnProperty.dismiss();
      return true;
    } else {
      let tmp4 = ref3.current || tmp2;
      if (!tmp4) {
        const current = ref1.current;
        let isFocusedResult;
        if (current != null) {
          isFocusedResult = current.isFocused();
        }
        tmp4 = isFocusedResult;
      }
      flag = tmp4;
      if (flag) {
        if (ref.current.length > 0) {
          const current2 = ref1.current;
          if (current2 != null) {
            current2.setText("");
          }
        }
        callback();
        flag = true;
      }
      return flag;
    }
  }, isAndroidResult);
  size = tmp6(tmp5[27])();
  const width = size.width;
  let num = 0;
  ({ ref, onLayout } = size);
  if (undefined !== width) {
    num = width;
  }
  const height = size.height;
  let num2 = 0;
  if (undefined !== height) {
    num2 = height;
  }
  ref10 = obj.useRef(null);
  const items4 = [c9];
  const tmp4Result = tmp4(tmp5[28]);
  stateFromStores = tmp4Result.useStateFromStores(items4, () => useReducedMotion.useReducedMotion);
  let result = (num - 2 * ref2 - closure_15 * (first2 - 1)) / first2;
  const roundToNearestPixel2 = obj2.roundToNearestPixel;
  const rounded = Math.floor(result * obj2.get());
  const roundToNearestPixel2Result = roundToNearestPixel2(rounded / obj2.get());
  c38 = roundToNearestPixel2Result;
  const sum = closure_15 + (result - roundToNearestPixel2Result) * first2 / (first2 - 1);
  c39 = sum;
  let num3 = 4;
  const tmp34 = closure_15;
  const tmp35 = first2;
  if (roundToNearestPixel2Result > 0) {
    let _Math = Math;
    let _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixel2Result / ref3 + tmp34)) + 1);
  }
  closure_40 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    const _Math3 = Math;
    const _Math4 = Math;
    if (!flag) {
      num4 = ref;
    }
    minResult = min(max(minSelection, num4), c16);
  } else {
    minResult = ref;
  }
  const tmp43 = tmp6(tmp5[29])(arr3);
  results = tmp43.results;
  error = tmp43.error;
  onSelect = tmp43.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp43);
  memo = obj.useMemo(() => {
    let items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp45 = arr3.trim().length > 0;
  closure_45 = tmp45;
  closure_46 = tmp46;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    const items = [...first2];
    set = new Set(items);
    return from(set);
  }, items6);
  const tmp48 = tmp6(tmp5[31])(memo1);
  closure_47 = tmp48;
  closure_48 = tmp45;
  let tmp49 = catalog;
  if (tmp45) {
    tmp49 = memo;
  }
  memo = tmp49;
  const items7 = [closure_10];
  const items8 = [tmp49];
  const tmp4Result8 = tmp4(tmp5[28]);
  const stateFromStores1 = tmp4Result8.useStateFromStores(items7, () => {
    let game;
    return memo.some((item) => {
      const tmp = null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item);
      return tmp;
    });
  }, items8);
  const items9 = [closure_10];
  const items10 = [catalog];
  const tmp4Result9 = tmp4(tmp5[28]);
  stateFromStores2 = tmp4Result9.useStateFromStores(items9, () => catalog.some((item) => closure_1_10.didFetchingFail(item)), items10);
  ref11 = obj.useRef(stateFromStores2);
  const items11 = [stateFromStores2];
  const effect2 = obj.useEffect(() => {
    const tmp2 = stateFromStores2 && !ref11.current;
    if (tmp2) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref11.current = stateFromStores2;
  }, items11);
  const items12 = [tmp48];
  memo2 = obj.useMemo(() => {
    map = new Map(closure_47.map((id) => {
      const items = [id.id, id];
      return items;
    }));
    return map;
  }, items12);
  const items13 = [catalog, memo2];
  const items14 = [memo, memo2];
  const memo3 = obj.useMemo(() => {
    let closure_0 = memo2;
    return catalog.flatMap((item) => {
      let items1;
      const value = closure_0.get(item);
      const obj = catalog(onContinue[10]);
      if (obj.isInterestPickerGameAvailable(value)) {
        const items = [value];
        items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items13);
  memo4 = obj.useMemo(() => {
    let closure_0 = memo2;
    return memo.flatMap((item) => {
      let items1;
      const value = closure_0.get(item);
      const obj = catalog(onContinue[10]);
      if (obj.isInterestPickerGameAvailable(value)) {
        const items = [value];
        items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
  }, items14);
  arr19 = memo3;
  const tmp50 = closure_10;
  if (tmp45) {
    arr19 = memo4;
  }
  const items15 = [arr19];
  memo5 = obj.useMemo(() => {
    const obj = { length: Math.ceil(arr19.length / gesture) };
    return Array.from(obj, (arg0, arg1) => arr19.slice(arg1 * first2, (arg1 + 1) * first2));
  }, items15);
  closure_56 = tmp56;
  let tmp104Result3 = tmp45 && !tmp56 && null == error && 0 === arr19.length;
  let tmp59 = tmp58;
  if (!tmp45) {
    tmp59 = !tmp56;
  }
  closure_57 = tmp59;
  let tmp60 = tmp59 && 0 === arr19.length;
  const tmp61 = tmp45 && !(tmp45 && isLoading || stateFromStores1) && null != error;
  if (!stateFromStores2) {
    let OYUipC;
    if (!tmp61) {
      OYUipC = tmp6(tmp5[16]).OYUipC;
    }
    const items16 = [tmp50];
    const items17 = [flag, first2];
    const tmp4Result10 = tmp4(tmp5[28]);
    stateFromStoresArray = tmp4Result10.useStateFromStoresArray(items16, () => {
      let found;
      if (flag) {
        found = arr.filter((item) => {
          let result;
          const obj = game;
          game = game.getGame(item);
          if (null != game) {
            const obj2 = catalog(onContinue[10]);
            result = obj2.isInterestPickerGameAvailable(game);
          } else {
            result = !obj.hasNoData(item);
          }
          return result;
        });
      } else {
        found = arr;
      }
      return found;
    }, items17);
    const items18 = [memo2, stateFromStoresArray];
    memo6 = obj.useMemo(() => {
      let closure_0 = memo2;
      return stateFromStoresArray.flatMap((item) => {
        let items1;
        const value = closure_0.get(item);
        const obj = catalog(onContinue[10]);
        if (obj.isInterestPickerGameAvailable(value)) {
          const items = [value];
          items1 = items;
        } else {
          items1 = [];
        }
        return items1;
      });
    }, items18);
    const items19 = [memo6];
    memo7 = obj.useMemo(() => memo6.map((id) => id.id), items19);
    closure_61 = tmp63;
    const tmp64 = flag ? stateFromStoresArray.length : memo7.length;
    closure_62 = tmp64;
    let num6 = 64;
    if (flag) {
      num6 = 64;
      if (0 === memo6.length) {
        num6 = 0;
      }
    }
    sum1 = first1 + num6;
    const tmpResult = tmp(obj.useState(memo6), 2);
    first4 = tmpResult[0];
    let tmp68 = memo6.length > 0;
    const tmp67 = tmpResult[1];
    if (tmp68) {
      tmp68 = memo6.length !== first4.length || memo6.some(f116555);
      memo6.length !== first4.length || memo6.some(f116555);
    }
    if (tmp68) {
      tmp67(memo6);
    }
    let tmp71 = first4;
    if (flag) {
      tmp71 = first4;
      if (0 === memo6.length) {
        tmp71 = memo6;
      }
    }
    let tmp72 = (memo6.length > 0 || flag) && !tmp23;
    if (tmp72) {
      let tmp73 = !first3;
      if (first3) {
        tmp73 = tmp18;
      }
      tmp72 = tmp73;
    }
    c65 = tmp72;
    const items20 = [tmp59, roundToNearestPixel2Result, memo5, performanceTracker, first1, sum1, tmp72];
    const effect3 = obj.useEffect(() => {
      let tmp = closure_57 && c38 > 0;
      if (tmp) {
        let tmp4 = !c65;
        if (c65) {
          tmp4 = first1 > 0;
        }
        tmp = tmp4;
      }
      if (tmp) {
        const setGames = first.setGames;
        let num3 = 0;
        const mapped = memo5.map((arr) => arr.map((id) => id.id));
        if (c65) {
          num3 = sum1;
        }
        setGames(mapped, num3);
      }
    }, items20);
    let tmp76 = !tmp46;
    const tmp6Result = tmp6(tmp5[33]);
    if (!(first3 && !tmp45)) {
      tmp76 = tmp58;
    }
    if (tmp76) {
      tmp76 = !tmp56;
    }
    let num7 = 0;
    if (tmp72) {
      let tmp77 = null;
      if (first1 > 0) {
        tmp77 = sum1;
      }
      num7 = tmp77;
    }
    const tmp6ResultResult = tmp6Result(onRowSeen, tmp76, num7);
    closure_67 = tmp6ResultResult;
    const tmp4Result11 = tmp4(tmp5[34]);
    const interestScrollHeader = tmp4Result11.useInterestScrollHeader(tmp6ResultResult.onScroll);
    scrollY = interestScrollHeader.scrollY;
    const onScroll = interestScrollHeader.onScroll;
    if (tmp23) {
      let num9 = 0;
      if (!tmp104Result3) {
        num9 = tmp6(tmp5[9]).space.PX_16;
      }
      sum2 = num9;
    } else {
      sum2 = bottom;
      if (tmp72) {
        let num8 = 0;
        if (!tmp104Result3) {
          num8 = tmp6(tmp5[9]).space.PX_32;
        }
        sum2 = sum1 + num8;
      }
    }
    const tmp4Result12 = tmp4(tmp5[12]);
    sharedValue = tmp4Result12.useSharedValue(0);
    const items21 = [callback, stateFromStores, sharedValue, first1, sum1, ];
    const useAnimatedStyle = tmp4(tmp5[12]).useAnimatedStyle;
    tmp4(tmp5[12]);
    items21[5] = tmp6(tmp5[9]);
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    [tmp85, tmp86, tmp87, tmp88, tmp89, tmp90] = items21;
    class InterestGamePickerTsx4 {
      constructor() {
        let items;
        let num = 1;
        if (c0) {
          num = _undefined.get();
        }
        let num2 = 0;
        const obj = { opacity: num, transform: items };
        if (!c0) {
          let PX_128;
          const diff = 1 - _undefined.get();
          if (c2 > 0) {
            PX_128 = c3;
          } else {
            PX_128 = _undefined2.space.PX_128;
          }
          num2 = diff * PX_128;
        }
        items = [{ translateY: num2 }];
        return obj;
      }
    }
    const items22 = [tmp86, tmp87, tmp88, tmp89, tmp90];
    InterestGamePickerTsx4.__closure = items22;
    InterestGamePickerTsx4.__workletHash = 8778050255616;
    InterestGamePickerTsx4.__initData = tmp85;
    const items23 = [sharedValue, tmp72, stateFromStores, flag];
    const animatedStyle = useAnimatedStyle(InterestGamePickerTsx4);
    const effect4 = obj.useEffect(() => {
      let obj;
      if (stateFromStores) {
        obj = { duration: 100 };
      } else if (flag) {
        obj = { duration: c65 ? authStore5 : sidebars };
        const obj2 = { duration: c65 ? authStore5 : sidebars };
      } else {
        obj = tmp3 ? unpackModuleId : authStore2;
      }
      let num = 0;
      set = sharedValue.set;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (c65) {
        num = 1;
      }
      let str = "respect-motion-settings";
      if (stateFromStores) {
        str = "animate-always";
      }
      const result = set(withTiming(num, obj, str));
    }, items23);
    ref12 = obj.useRef(tmp64);
    const items24 = [tmp64];
    const effect5 = obj.useEffect(() => {
      if (ref12.current !== count) {
        ref12.current = count;
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = intl11.intl;
        const obj = { count, max };
        announce(intl.formatToPlainString(_modDef2712.v9v0uY, obj));
      }
    }, items24);
    const tmp4Result14 = tmp4(tmp5[30]);
    result1 = tmp4Result14.normalizeGameAutocompleteQuery(arr3);
    ref13 = obj.useRef(null);
    const items25 = [result1, tmp45 && isLoading || stateFromStores1, error, results, memo4.length, onSearch];
    const effect6 = obj.useEffect(() => {
      if (null != result1) {
        const tmp2 = closure_56 || null != error || null == results || ref13.current === arr;
        if (!tmp2) {
          ref13.current = result1;
          if (onSearch != null) {
            tmp7(result1.length, memo4.length);
          }
        }
      } else {
        ref13.current = null;
      }
    }, items25);
    closure_74 = obj.useRef(stateFromStoresArray);
    const items26 = [stateFromStoresArray];
    const layoutEffect = obj.useLayoutEffect(() => {
      closure_74.current = stateFromStoresArray;
    }, items26);
    const items27 = [onGameToggle, first3 && !tmp45, arr19];
    closure_75 = obj.useCallback((arg0) => {
      let closure_0 = arg0;
      if (!closure_40.current) {
        const current = closure_74.current;
        const hasItem = current.includes(arg0);
        const tmp2 = closure_74;
        if (hasItem) {
          let found;
          if (hasItem) {
            found = current.filter((item) => item !== closure_0);
          } else {
            found = [];
            found[HermesBuiltin.arraySpread(found, current, 0)] = arg0;
          }
          tmp2.current = found;
          closure_15(found);
          let num3 = -1;
          if (!closure_46) {
            num3 = arr19.findIndex((id) => id.id === closure_0);
          }
          if (onGameToggle != null) {
            let tmp14 = null;
            if (-1 !== num3) {
              tmp14 = num3;
            }
            tmp12(arg0, tmp14, tmp4);
          }
        }
      }
    }, items27);
    const tmp97 = tmp6(tmp5[36])((arg0) => {
      if (!closure_40.current) {
        const tmp = closure_46;
        if (!tmp) {
          callback();
          hasOwnProperty.dismiss();
        }
        const current = closure_74.current;
        if (current.length >= authStore3) {
          if (!current.includes(arg0)) {
            const _Date = Date;
            const timestamp = Date.now();
            ref10.current = timestamp;
            const intl = intl11.intl;
            const obj = { count: authStore3, max: authStore3 };
            const formatToPlainStringResult = intl.formatToPlainString(_modDef2712.v9v0uY, obj);
            const obj2 = HapticUtils;
            const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
            const obj4 = { text: formatToPlainStringResult };
            const obj3 = ToastActionCreatorsDefault;
            obj3.open("INTEREST_GAME_PICKER_LIMIT", obj4);
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(formatToPlainStringResult);
          }
        }
        const tmp20 = closure_48;
        if (tmp20) {
          onSelect(arg0);
        }
        const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
        HapticUtils;
        const hasItem = current.includes(arg0);
        const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
        result1 = triggerHapticFeedback(hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID);
        closure_75(arg0);
      }
    });
    closure_76 = tmp97;
    const items28 = [flag, memo7.length >= minResult, onContinue, stateFromStoresArray, memo7];
    const callback3 = obj.useCallback(() => {
      const current = closure_40.current;
      let tmp2 = !current;
      const tmp = closure_40;
      if (!current) {
        tmp2 = closure_61;
      }
      if (tmp2) {
        tmp.current = true;
        onContinue(true ? stateFromStoresArray : memo7);
      }
    }, items28);
    onRemove = tmp6(tmp5[36])((arg0) => {
      const current = closure_74.current;
      const tmp = closure_74;
      if (current.includes(arg0)) {
        let obj = HapticUtils;
        const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
        closure_75(arg0);
        const current2 = tmp.current;
        let closure_0 = memo2;
        const current3 = 0 === current2.flatMap((item) => {
          let items1;
          const value = closure_0.get(item);
          const obj = catalog(onContinue[10]);
          if (obj.isInterestPickerGameAvailable(value)) {
            const items = [value];
            items1 = items;
          } else {
            items1 = [];
          }
          return items1;
        }).length && ref2.current;
        if (current3) {
          ref2.current = false;
          const obj2 = ActionSheetActionCreatorsDefault;
          obj2.hideActionSheet(c28);
        }
      }
    });
    const tmp99 = tmp6(tmp5[36])(() => {
      let obj2;
      const current = 0 === closure_74.current.length || closure_40.current || ref2.current;
      if (!current) {
        ref2.current = true;
        const obj = { key, content: ref2(InterestReviewGamesSheetDefault, obj2) };
        const showActionSheet = ActionSheetActionCreators.showActionSheet;
        obj2 = {
          initialGames: memo6,
          onRemove,
          onDismiss() {
              ref2.current = false;
            }
        };
        ActionSheetActionCreators;
        showActionSheet(obj);
      }
    });
    const effect7 = obj.useEffect(() => () => {
      if (ref.current) {
        const obj = require("ActionSheetActionCreators");
        obj.hideActionSheet(key);
      }
    }, []);
    const items29 = [onSkip, memo7];
    const items30 = [callback];
    const callback4 = obj.useCallback(() => {
      if (!closure_40.current) {
        tmp.current = true;
        onSkip(memo7);
      }
    }, items29);
    const items31 = [catalog];
    const callback5 = obj.useCallback(() => {
      callback();
      hasOwnProperty.dismiss();
    }, items30);
    let callback6 = obj.useCallback(() => {
      const useGame = useGame2.useGame;
      let items = [
        ...catalog.map((item) => {
          const items = [item, true];
          return items;
        })
      ];
      useGame.refetchMany.apply(items);
    }, items31);
    const obj6 = { style: tmp9.screen, children: items42 };
    const obj7 = { ref, onLayout, style: tmp9.body, children: items33 };
    const obj8 = { style: tmp9.header, children: items32 };
    const obj9 = { style: tmp9.navLeading };
    const SafeAreaPaddingView = tmp4(tmp5[41]).SafeAreaPaddingView;
    items32 = [ref2(performanceTracker, obj9), , ];
    const obj10 = { style: tmp9.navTitle, collapsable: false, children: ref2(tmp4(tmp5[34]).InterestCompactTitle, obj11) };
    obj11 = { title, scrollY, collapseOffset: tmp20 };
    items32[1] = ref2(performanceTracker, obj10);
    const obj12 = {
      style: tmp9.navActions,
      onLayout(nativeEvent) {
          return closure_10(nativeEvent.nativeEvent.layout.width);
        },
      children: ref2(HeaderTextButton, obj14)
    };
    HeaderTextButton = tmp4(tmp5[42]).HeaderTextButton;
    let intl = tmp4(tmp5[15]).intl;
    const string = intl.string;
    const t = tmp4(tmp5[15]).t;
    const obj13 = { top: true, children: ref4(performanceTracker, obj8) };
    obj14 = { label: string(flag ? t["ETE/oC"] : t["5Wxrcd"]), labelStyle: tmp9.skip, onPress: callback4 };
    items32[2] = ref2(performanceTracker, obj12);
    items33 = [ref2(SafeAreaPaddingView, obj13), ];
    const obj15 = {
      ref: ref2,
      stickyHeaderIndices: [1],
      onScroll,
      onLayout(nativeEvent) {
          ref6.current = nativeEvent.nativeEvent.layout.height;
          closure_67.onViewportLayout(nativeEvent);
          first.setViewport(ref6.current);
          restoreTrendingScroll();
        },
      scrollEventThrottle: 16,
      contentInsetAdjustmentBehavior: "never",
      style: tmp9.screen,
      contentContainerStyle: items34,
      onScrollBeginDrag() {
          ref7.current = first3;
          const tmp = closure_46;
          if (tmp) {
            ref4.current = null;
            ref9.current = true;
            _undefined3(true);
            ref8.current = false;
            hasOwnProperty.dismiss();
          }
        },
      onScrollEndDrag: callback2,
      onMomentumScrollEnd: callback2,
      keyboardDismissMode: str,
      keyboardShouldPersistTaps: "handled",
      automaticallyAdjustKeyboardInsets: false,
      children: items36
    };
    items34 = [tmp9.content, ];
    const obj16 = { paddingBottom: sum2 };
    items34[1] = obj16;
    str = "on-drag";
    const ScrollView = tmp6(tmp5[12]).ScrollView;
    if (first3 && !tmp45) {
      str = "none";
    }
    const obj17 = {
      style: tmp9.intro,
      collapsable: false,
      onLayout(nativeEvent) {
          return _undefined4(nativeEvent.nativeEvent.layout.height);
        },
      children: items35
    };
    const obj18 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp9.subtitle, children: title };
    items35 = [ref2(tmp4(tmp5[43]).Heading, obj18), ];
    const obj19 = { style: tmp9.subtitle, variant: "body-sm/normal", color: "text-default", lineBreakStrategyIOS: "push-out", textBreakStrategy: "balanced", children: subtitle };
    items35[1] = ref2(tmp4(tmp5[43]).Text, obj19);
    items36 = [ref4(performanceTracker, obj17), , ];
    const obj20 = { children: ref4(performanceTracker, obj21) };
    obj21 = { style: tmp9.search, children: items37 };
    const obj22 = { scrollY, collapseOffset: tmp20 };
    items37 = [ref2(tmp6(tmp5[44]), obj22), ];
    const obj23 = { style: tmp9.searchField, children: ref2(SearchBar, obj24) };
    obj24 = {
      ref: ref1,
      grow: false,
      spellCheck: false,
      autoComplete: "off",
      textContentType: "none",
      importantForAutofill: "no",
      accessibilityLabel: intl2.string(tmp6(tmp5[16])["8Xenq+"]),
      onChange(current) {
          const tmp = closure_46;
          if (tmp) {
            if (current.trim().length > 0) {
              current = ref4.current;
              const tmp5 = ref4;
              if (current == null) {
                current = scrollY.get();
              }
              tmp5.current = current;
              ref5.current = null;
            }
            ref9.current = false;
            _undefined3(false);
            ref.current = current;
            _undefined2(current);
          }
          const tmp2 = first3 && closure_45 && 0 === current.trim().length;
          if (tmp2) {
            let num3 = ref4.current;
            const tmp3 = ref4;
            if (num3 == null) {
              num3 = 0;
            }
            tmp3.current = num3;
          }
        },
      onFocus() {
          const tmp = first3 || closure_45;
          if (!tmp) {
            ref4.current = 0;
            ref5.current = null;
            const current = ref2.current;
            if (current != null) {
              current.scrollTo({ y: 0, animated: false });
            }
            const result = scrollY.set(0);
            closure_67.onScroll(0, ref6.current);
          }
          ref9.current = false;
          _undefined3(false);
          ref3.current = true;
          closure_20(true);
          ref7.current = false;
          ref8.current = false;
        },
      onBlur: callback1,
      onSubmitEditing: callback5,
      placeholder: intl3.string(tmp6(tmp5[16])["8Xenq+"])
    };
    SearchBar = tmp4(tmp5[45]).SearchBar;
    intl2 = tmp4(tmp5[15]).intl;
    intl3 = tmp4(tmp5[15]).intl;
    items37[1] = ref2(performanceTracker, obj23);
    items36[1] = ref2(performanceTracker, obj20);
    let tmp106Result = tmp46;
    const obj25 = {
      style: tmp9.content,
      onLayout(nativeEvent) {
          key.current = nativeEvent.nativeEvent.layout.y;
          closure_67.onContentLayout(nativeEvent);
          first.setContentTop(key.current);
          restoreTrendingScroll();
        },
      children: items38
    };
    if (tmp106Result) {
      const obj26 = {
        onLayout(nativeEvent) {
              ref5.current = nativeEvent.nativeEvent.layout.height;
              restoreTrendingScroll();
            },
        children: ref2(tmp6(tmp5[46]), obj27)
      };
      obj27 = { selection: stateFromStoresArray, onGamePress: tmp97 };
      tmp106Result = tmp106(tmp105, obj26);
    }
    items38 = [tmp106Result, , , , ];
    let tmp104Result = !tmp46 && tmp56;
    if (tmp104Result) {
      const obj28 = { style: tmp9.grid, accessible: true, accessibilityLabel: intl4.string(tmp4(tmp5[15]).t.ZTNur7), accessibilityState: { busy: true }, children: items39 };
      intl4 = tmp4(tmp5[15]).intl;
      let arr = roundToNearestPixel2Result > 0;
      if (arr) {
        const _Array = Array;
        const obj29 = { length: num3 };
        arr = Array.from(obj29, (arg0, arg1) => {
          let items;
          let obj3;
          let radius;
          let width;
          let obj = {
            style: items,
            children: Array.from(obj3, (arg0, arg1) => {
              let items;
              let items1;
              const obj = { style: size, children: items1 };
              size = { width, height: onGameToggle.roundToNearestPixel(width / ref3) };
              const obj2 = { style: items };
              items = [, ];
              ({ screen: arr[0], tileWrapper: arr[1] } = gridRow);
              items1 = [ref2(require("InterestGhost"), obj2), ];
              const obj3 = { radius };
              items1[1] = ref2(require("InterestTileEdge"), obj3);
              return ref4(first, obj, arg1);
            })
          };
          items = [gridRow.gridRow, ];
          let obj2 = { columnGap };
          items[1] = obj2;
          obj3 = { length: gesture };
          return ref2(metroImportAll, obj, arg1);
        });
      }
      items39 = [arr, ];
      const obj30 = { count: num3 * tmp35, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult };
      items39[1] = ref2(tmp6(tmp5[48]), obj30);
      tmp104Result = tmp104(tmp105, obj28);
    }
    items38[1] = tmp104Result;
    if (tmp104Result3) {
      const obj31 = { style: tmp9.empty, children: items40 };
      const obj32 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: intl5.string(tmp6(tmp5[16]).w5cRz0) };
      const Heading = tmp4(tmp5[43]).Heading;
      intl5 = tmp4(tmp5[15]).intl;
      items40 = [ref2(Heading, obj32), ];
      const obj33 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: intl6.string(tmp6(tmp5[16]).Khsqzs) };
      const Text = tmp4(tmp5[43]).Text;
      intl6 = tmp4(tmp5[15]).intl;
      items40[1] = ref2(Text, obj33);
      tmp104Result3 = tmp104(tmp105, obj31);
    }
    items38[2] = tmp104Result3;
    let tmp104Result4 = !tmp46;
    if (tmp104Result4) {
      if (!tmp60) {
        tmp60 = tmp61;
      }
      tmp104Result4 = tmp60;
    }
    if (tmp104Result4) {
      const obj34 = { style: tmp9.status, children: null };
      const obj35 = { variant: "body-md/semibold", color: "text-strong", style: tmp9.subtitle, children: null };
      const Heading2 = tmp4(tmp5[43]).Heading;
      const intl7 = tmp4(tmp5[15]).intl;
      if (!stateFromStores2) {
        let V7UsE0;
        if (!tmp61) {
          V7UsE0 = tmp6(tmp5[16]).V7UsE0;
        }
        obj35.children = tmp111(V7UsE0);
        const items41 = [ref2(Heading2, obj35), , ];
        let tmp113 = flag;
        if (tmp113) {
          tmp113 = stateFromStores2 || tmp61;
        }
        let tmp106Result3 = !tmp113;
        if (tmp106Result3) {
          const obj36 = { variant: "body-sm/normal", color: "text-muted", style: tmp9.subtitle, children: string2Result };
          const Text2 = tmp4(tmp5[43]).Text;
          const intl8 = tmp4(tmp5[15]).intl;
          const string2 = intl8.string;
          if (flag) {
            string2Result = string2(tmp4(tmp5[15]).t.ZUEGFn);
          } else {
            string2Result = string2(OYUipC);
          }
          tmp106Result3 = tmp106(Text2, obj36);
        }
        items41[1] = tmp106Result3;
        if (!stateFromStores2) {
          stateFromStores2 = tmp61;
        }
        if (stateFromStores2) {
          const Button = tmp4(tmp5[49]).Button;
          if (tmp61) {
            callback6 = retry;
          }
          const obj37 = { onPress: callback6, size: "sm", text: intl9.string(tmp4(tmp5[15]).t["5911Lb"]), variant: "primary" };
          intl9 = tmp4(tmp5[15]).intl;
          stateFromStores2 = tmp106(Button, obj37);
        }
        items41[2] = stateFromStores2;
        obj34.children = items41;
        tmp104Result4 = tmp104(tmp105, obj34);
      }
      V7UsE0 = tmp6(tmp5[16])["+np3yH"];
    }
    items38[3] = tmp104Result4;
    let tmp106Result4 = !tmp46 && !tmp56 && !tmp61 && arr19.length > 0 && roundToNearestPixel2Result > 0;
    if (tmp106Result4) {
      const obj38 = { games: arr19, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult, gridStyle: tmp9.grid, onRevealedChange: setGridRevealed, children: roundToNearestPixel2Result > 0 && memo5.map(f116579) };
      setGridRevealed = undefined;
      const tmp6Result2 = tmp6(tmp5[11]);
      if (!tmp45) {
        setGridRevealed = tmp6ResultResult.setGridRevealed;
      }
      let str2 = "browse";
      roundToNearestPixel2Result > 0 && memo5.map(f116579);
      if (tmp45) {
        str2 = "search";
      }
      tmp106Result4 = tmp106(tmp6Result2, obj38, str2);
    }
    items38[4] = tmp106Result4;
    items36[2] = ref4(performanceTracker, obj25);
    items33[1] = ref4(ScrollView, obj15);
    items42 = [ref4(performanceTracker, obj7), ];
    const obj39 = { accessibilityElementsHidden: !tmp72, importantForAccessibility: str3, pointerEvents: str4, style: items43, children: ref4(performanceTracker, obj40) };
    str3 = "no-hide-descendants";
    const View = tmp6(tmp5[12]).View;
    if (tmp72) {
      str3 = "auto";
    }
    str4 = "none";
    if (tmp72) {
      str4 = "box-none";
    }
    items43 = [tmp9.footerPosition, animatedStyle];
    obj40 = { pointerEvents: "box-none", style: tmp9.footer, children: items45 };
    const obj41 = {
      onLayout(nativeEvent) {
          return closure_13(nativeEvent.nativeEvent.layout.height);
        },
      style: items44,
      children: ref2(performanceTracker, obj43)
    };
    items44 = [tmp9.footerContent, ];
    const _Math5 = Math;
    items44[1] = { paddingBottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) };
    const obj42 = { paddingBottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) };
    obj43 = { style: tmp9.footerActions, children: ref2(performanceTracker, obj44) };
    obj44 = { style: tmp9.nextButton, children: ref2(Button2, obj45) };
    Button2 = tmp4(tmp5[49]).Button;
    const intl10 = tmp4(tmp5[15]).intl;
    const string3 = intl10.string;
    const t2 = tmp4(tmp5[15]).t;
    obj45 = { text: string3(flag ? t2.i4jeWR : t2.PDTjLN), disabled: memo7.length < minResult, onPress: callback3, size: "lg", variant: "primary" };
    items45 = [ref2(performanceTracker, obj41), ];
    const obj46 = { pointerEvents: "box-none", style: items46, children: ref2(tmp6(tmp5[50]), obj48) };
    items46 = [tmp9.fan, ];
    const _Math6 = Math;
    items46[1] = { bottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) };
    const obj47 = { bottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) };
    obj48 = { games: tmp71, selectionCount: tmp64, reduceMotion: stateFromStores, firstRun: !flag, onOpenSheet: tmp99 };
    items45[1] = ref2(performanceTracker, obj46);
    items42[1] = ref2(View, obj39);
    return ref4(performanceTracker, obj6);
  }
  OYUipC = tmp6(tmp5[16])["+z/i45"];
};
