// Module ID: 18284
// Function ID: 18285
// Name: InterestGamePicker
// Dependencies: [32, 19, 17, 5155, 2144, 18270, 1071, 21, 5154, 575, 6740, 18285, 1657, 5698, 6599, 1112, 2711, 18289, 18287, 18292, 1257, 5663, 1632, 6896, 1501, 8765, 504, 18293, 6737, 14702, 5583, 18294, 18295, 5163, 7247, 5861, 5581, 18296, 9266, 7527, 8976, 5672, 18298, 7323, 18299, 18286, 18288, 5686, 18619, 18620, 2]
// Exports: default

// Module 18284 (InterestGamePicker)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl11 from "intl" /* 1112 */;
import _mod1657 from "module_1657" /* 1657 */;
import _modDef2711 from "module_2711" /* 2711 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5163 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5581 */;
import HapticUtils from "HapticUtils" /* 5583 */;
import timing_timing from "timing/timing" /* 5698 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import timingPresets from "timingPresets" /* 6599 */;
import GameAutocompleteUtils from "GameAutocompleteUtils" /* 6737 */;
import useGame2 from "useGame" /* 9266 */;
import InterestPickerPerformance2 from "InterestPickerPerformance" /* 18292 */;
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet" /* 18296 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import GameStore from "GameStore" /* 2144 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18270 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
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
  let obj15;
  let obj9;
  const obj = { screen: { flex: 1 }, body: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, header: { height: nativeDefault.space.PX_64, paddingHorizontal: left, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, skip: { color: nativeDefault.colors.TEXT_BRAND }, content: { flexGrow: 1 }, empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: left, gap: nativeDefault.space.PX_4 }, intro: { flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 }, subtitle: { textAlign: "center" }, search: { flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 }, searchField: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md }, navLeading: { minWidth, flexShrink: 0 }, navTitle: { flex: 1, alignSelf: "stretch", justifyContent: "center", minWidth: 0 }, navActions: { minWidth, flexShrink: 0, alignItems: "flex-end" }, grid: obj9, gridRow: { flexDirection: "row" }, tileWrapper: { borderRadius }, selectedGlow: { shadowColor: nativeDefault.colors.BACKGROUND_BRAND, shadowOffset: { width: 0, height: 2 }, shadowRadius: 33, shadowOpacity: 0.2, elevation: 8 }, tile: { flex: 1, overflow: "hidden", borderRadius, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, selected: { position: "absolute", inset: 0, borderWidth: inset, borderRadius, borderColor: nativeDefault.colors.BACKGROUND_BRAND }, selectedInner: { position: "absolute", inset, borderWidth, borderRadius: Math.max(0, borderRadius - inset), borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, status: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: left }, footerPosition: { position: "absolute", bottom: 0, left: 0, right: 0 }, footer: { paddingTop: 64 }, footerContent: obj15, fan: { position: "absolute", left, width: "50%", maxWidth: 200 }, footerActions: { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 }, nextButton: { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ height: nativeDefault.space.PX_64, paddingHorizontal: left, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" });
  ({ color: nativeDefault.colors.TEXT_BRAND });
  ({ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: left, gap: nativeDefault.space.PX_4 });
  ({ flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 });
  ({ flexShrink: 0, paddingHorizontal: left, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 });
  obj9 = { gap, paddingHorizontal: left, paddingTop: 0 };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md });
  ({ shadowColor: nativeDefault.colors.BACKGROUND_BRAND, shadowOffset: { width: 0, height: 2 }, shadowRadius: 33, shadowOpacity: 0.2, elevation: 8 });
  ({ flex: 1, overflow: "hidden", borderRadius, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ position: "absolute", inset: 0, borderWidth: inset, borderRadius, borderColor: nativeDefault.colors.BACKGROUND_BRAND });
  ({ position: "absolute", inset, borderWidth, borderRadius: Math.max(0, borderRadius - inset), borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: left });
  obj15 = { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", borderTopWidth: map1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: left, paddingTop: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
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
      const withSequence = _mod1657.withSequence;
      _mod1657;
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
  items8 = [styles.tileWrapper, selected && styles.selectedGlow, ];
  size = { width, height: sharedValue.roundToNearestPixel(width / closure_21) };
  items8[2] = size;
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
let closure_34 = { code: "(function InterestGamePickerTsx4(){let[reduceMotion,trayProgress,footerHeight,FAN_OVERHANG,tokens]=this.__closure;return{opacity:reduceMotion?trayProgress.get():1,transform:[{translateY:reduceMotion?0:(1-trayProgress.get())*(footerHeight>0?footerHeight+FAN_OVERHANG:tokens.space.PX_128)}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  let Button2;
  let HeaderTextButton;
  let SearchBar;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let c16;
  let c17;
  let c21;
  let c22;
  let columnGap;
  let intl10;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let isLoading;
  let items30;
  let items31;
  let items32;
  let items33;
  let items34;
  let items35;
  let items36;
  let items37;
  let items38;
  let items40;
  let items41;
  let items42;
  let items43;
  let items44;
  let key;
  let minResult;
  let minSelection;
  let obj12;
  let obj18;
  let obj20;
  let obj35;
  let obj38;
  let obj39;
  let obj40;
  let obj43;
  let onLayout;
  let onRowSeen;
  let ref;
  let retry;
  let setGridRevealed;
  let str;
  let str3;
  let str4;
  let str5;
  let str7;
  let subtitle;
  let sum2;
  let title;
  let tmp101Result4;
  let tmp15;
  let tmp19;
  let tmp21;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp83;
  let useReducedMotion;
  const f116204 = (item, index) => item !== first4[index];
  const f116229 = (arr, index) => {
    let items;
    let onPress;
    let radius;
    let width;
    let closure_0 = index;
    let obj = {
      style: items,
      onLayout(nativeEvent) {
        closure_62.onRowLayout(index + 1, nativeEvent);
        const tmp = index;
        const tmp3 = closure_41;
        if (!tmp3) {
          first.setRow(tmp, nativeEvent.nativeEvent.layout);
        }
      },
      children: arr.map((game, index) => {
        const hasItem = first2.includes(game.id);
        const obj = { game, performanceTracker, gridPosition: index * gesture + index, width, selected: hasItem, unavailable: !hasItem && memo7.length >= authStore3, reduceMotion: stateFromStores, styles, radius, onPress };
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
    minSelection = c17;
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
  c17 = undefined;
  c21 = undefined;
  c22 = undefined;
  let callback;
  let ref5;
  let stateFromStores;
  let c33;
  let c34;
  let closure_35;
  let c36;
  results = undefined;
  let error;
  let onSelect;
  let closure_41;
  let closure_42;
  let closure_43;
  let closure_44;
  let memo;
  let stateFromStores2;
  let ref6;
  let memo2;
  let memo4;
  let memo3;
  let memo5;
  let closure_52;
  let closure_53;
  let closure_54;
  let memo6;
  let memo7;
  let closure_57;
  let length;
  let sum1;
  let first4;
  let c61;
  let closure_62;
  let scrollY;
  let onScrollTo;
  let sharedValue;
  let ref7;
  let result1;
  let ref8;
  let closure_69;
  let closure_70;
  let closure_71;
  let onRemove;
  let onNext;
  let obj = initialSelection;
  let tmp = onSkip;
  const performanceTracker = onSkip(initialSelection.useState(() => {
    const InterestPickerPerformance = InterestPickerPerformance2.InterestPickerPerformance;
    const random = Math.random();
    const interestPickerPerformance = new InterestPickerPerformance((arg0) => {
      const obj = { sample_rate: catalog(onContinue[19]).COVER_LOAD_SAMPLE_RATE };
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_COVER_LOADED = ref2.WATERWHEELS_INTEREST_COVER_LOADED;
      require("AnalyticsUtils");
      const merged = Object.assign(closure_1_1);
      const merged1 = Object.assign(arg0);
      return track(WATERWHEELS_INTEREST_COVER_LOADED, obj);
    }, (arg0) => {
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_PICKER_READY = ref2.WATERWHEELS_INTEREST_PICKER_READY;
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
  const tmp5 = onContinue;
  const roundToNearestPixel = onGameToggle.roundToNearestPixel;
  let obj3 = catalog(onContinue[21]);
  const tmp6 = importDefault;
  const roundToNearestPixelResult = roundToNearestPixel(obj3.useToken(require("native").modules.mobile.INPUT_FIELD_RADIUS_LG));
  let c9 = roundToNearestPixelResult;
  let tmp8 = onSkip(initialSelection.useState(0), 2);
  let closure_10 = tmp8[1];
  const tmp9 = callback(roundToNearestPixelResult, Math.max(require("native").space.PX_64, tmp8[0]));
  const gridRow = tmp9;
  const bottom = require("useSafeAreaInsets")().bottom;
  let tmp10 = onSkip(initialSelection.useState(0), 2);
  const first1 = tmp10[0];
  let closure_13 = tmp10[1];
  let tmp12 = onSkip(initialSelection.useState(() => {
    set = new Set(initialSelection);
    const fromResult = from(set);
    return fromResult.slice(0, authStore3);
  }), 2);
  const first2 = tmp12[0];
  let closure_15 = tmp12[1];
  [str, c16] = onSkip(initialSelection.useState(""), 2);
  const tmp13 = onSkip(initialSelection.useState(""), 2);
  let tmp14 = onSkip(initialSelection.useState(false), 2);
  [tmp15, c17] = tmp14;
  ref = initialSelection.useRef(false);
  const tmp16 = onSkip(initialSelection.useState(false), 2);
  const first3 = tmp16[0];
  let closure_20 = tmp16[1];
  [tmp19, c21] = onSkip(initialSelection.useState(false), 2);
  onSkip(initialSelection.useState(false), 2);
  let tmp20 = onSkip(initialSelection.useState(0), 2);
  [tmp21, c22] = tmp20;
  const ref1 = initialSelection.useRef(null);
  initialSelection.useRef(null);
  const ref2 = initialSelection.useRef(false);
  const ref3 = initialSelection.useRef(false);
  const ref4 = initialSelection.useRef(false);
  const tmp24 = require("useKeyboardIsOpen")();
  let obj4 = catalog(onContinue[24]);
  const appEntryKey = obj4.useAppEntryKey();
  callback = initialSelection.useCallback(() => {
    ref3.current = false;
    ref4.current = false;
    _undefined4(false);
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_20(false);
  }, []);
  let items1 = [callback];
  const callback1 = initialSelection.useCallback(() => {
    if (!ref4.current) {
      if (ref2.current) {
        ref3.current = true;
      } else {
        callback();
      }
    }
  }, items1);
  const items2 = [callback];
  const callback2 = initialSelection.useCallback(() => {
    ref2.current = false;
    if (ref3.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = initialSelection.useEffect(() => {
    const obj = catalog(onContinue[23]);
    const obj2 = { appEntryKey };
    const keyboardIsOpen = obj.getKeyboardIsOpen(obj2);
    const obj3 = catalog(onContinue[23]);
    const obj4 = { appEntryKey };
    return obj3.subscribeToKeyboardIsOpen((arg0) => {
      const tmp = closure_0 && !arg0;
      closure_0 = arg0;
      if (tmp) {
        callback1();
      }
    }, obj4);
  }, items3);
  size = require("useMeasuredLayout")();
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
  ref5 = obj.useRef(null);
  const items4 = [c9];
  const tmp4Result = tmp4(tmp5[26]);
  stateFromStores = tmp4Result.useStateFromStores(items4, () => useReducedMotion.useReducedMotion);
  let result = (num - 2 * ref - closure_15 * (first2 - 1)) / first2;
  const roundToNearestPixel2 = obj2.roundToNearestPixel;
  const rounded = Math.floor(result * obj2.get());
  const roundToNearestPixel2Result = roundToNearestPixel2(rounded / obj2.get());
  c33 = roundToNearestPixel2Result;
  const sum = closure_15 + (result - roundToNearestPixel2Result) * first2 / (first2 - 1);
  c34 = sum;
  let num3 = 4;
  const tmp31 = closure_15;
  const tmp32 = first2;
  if (roundToNearestPixel2Result > 0) {
    const _Math = Math;
    const _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixel2Result / c21 + tmp31)) + 1);
  }
  closure_35 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    const _Math3 = Math;
    const _Math4 = Math;
    if (!flag) {
      num4 = c17;
    }
    minResult = min(max(minSelection, num4), c16);
  } else {
    minResult = c17;
  }
  c36 = minResult;
  const tmp40 = tmp6(tmp5[27])(str);
  results = tmp40.results;
  error = tmp40.error;
  onSelect = tmp40.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp40);
  memo = obj.useMemo(() => {
    let items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp42 = str.trim().length > 0;
  closure_41 = tmp42;
  closure_42 = tmp43;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    const items = [...first2];
    set = new Set(items);
    return from(set);
  }, items6);
  const tmp45 = tmp6(tmp5[29])(memo1);
  closure_43 = tmp45;
  closure_44 = tmp42;
  let tmp46 = catalog;
  if (tmp42) {
    tmp46 = memo;
  }
  memo = tmp46;
  const items7 = [closure_10];
  const items8 = [tmp46];
  const tmp4Result7 = tmp4(tmp5[26]);
  const stateFromStores1 = tmp4Result7.useStateFromStores(items7, () => {
    let game;
    return memo.some((item) => {
      const tmp = null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item);
      return tmp;
    });
  }, items8);
  const items9 = [closure_10];
  const items10 = [catalog];
  const tmp4Result8 = tmp4(tmp5[26]);
  stateFromStores2 = tmp4Result8.useStateFromStores(items9, () => catalog.some((item) => closure_1_10.didFetchingFail(item)), items10);
  ref6 = obj.useRef(stateFromStores2);
  const items11 = [stateFromStores2];
  const effect2 = obj.useEffect(() => {
    const tmp2 = stateFromStores2 && !ref6.current;
    if (tmp2) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref6.current = stateFromStores2;
  }, items11);
  const items12 = [tmp45];
  memo2 = obj.useMemo(() => {
    map = new Map(closure_43.map((id) => {
      const items = [id.id, id];
      return items;
    }));
    return map;
  }, items12);
  const items13 = [catalog, memo2];
  memo3 = obj.useMemo(() => {
    let closure_0 = memo2;
    return catalog.flatMap((item) => {
      const value = closure_0.get(item);
      if (null != value) {
        let items;
        const obj = memo2(onContinue[10]);
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items13);
  const items14 = [memo, memo2];
  memo4 = obj.useMemo(() => {
    let closure_0 = memo2;
    return memo.flatMap((item) => {
      const value = closure_0.get(item);
      if (null != value) {
        let items;
        const obj = memo2(onContinue[10]);
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items14);
  if (tmp42) {
    memo3 = memo4;
  }
  const items15 = [memo3];
  memo5 = obj.useMemo(() => {
    const obj = { length: Math.ceil(memo3.length / gesture) };
    return Array.from(obj, (arg0, arg1) => memo3.slice(arg1 * first2, (arg1 + 1) * first2));
  }, items15);
  closure_52 = tmp51;
  let tmp99Result3 = tmp42 && !tmp51 && null == error && 0 === memo3.length;
  closure_53 = tmp53;
  let tmp55 = tmp54;
  if (!tmp42) {
    tmp55 = !tmp51;
  }
  closure_54 = tmp55;
  let tmp56 = tmp55 && 0 === memo3.length;
  const tmp57 = tmp42 && !(tmp42 && isLoading || stateFromStores1) && null != error;
  const items16 = [memo2, first2];
  memo6 = obj.useMemo(() => {
    let closure_0 = memo2;
    return first2.flatMap((item) => {
      const value = closure_0.get(item);
      if (null != value) {
        let items;
        const obj = memo2(onContinue[10]);
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
  }, items16);
  const items17 = [memo6];
  memo7 = obj.useMemo(() => memo6.map((id) => id.id), items17);
  let tmp58 = memo7.length >= minResult;
  if (tmp58) {
    let tmp59 = !flag;
    if (flag) {
      tmp59 = memo7.length === first2.length;
    }
    tmp58 = tmp59;
  }
  closure_57 = tmp58;
  length = memo7.length;
  let num5 = 0;
  if (length > 0) {
    num5 = 64;
  }
  sum1 = first1 + num5;
  const items18 = [tmp55, roundToNearestPixel2Result, memo5, performanceTracker, first1, sum1, initialSelection.length > 0 || flag];
  const effect3 = obj.useEffect(() => {
    let tmp = closure_54 && c33 > 0;
    if (tmp) {
      let tmp4 = !closure_53;
      if (closure_53) {
        tmp4 = first1 > 0;
      }
      tmp = tmp4;
    }
    if (tmp) {
      const setGames = first.setGames;
      let num3 = 0;
      const mapped = memo5.map((arr) => arr.map((id) => id.id));
      if (closure_53) {
        num3 = sum1;
      }
      setGames(mapped, num3);
    }
  }, items18);
  const tmpResult = tmp(obj.useState(memo6), 2);
  first4 = tmpResult[0];
  let tmp64 = memo6.length > 0;
  const tmp63 = tmpResult[1];
  if (tmp64) {
    tmp64 = memo6.length !== first4.length || memo6.some(f116204);
    memo6.length !== first4.length || memo6.some(f116204);
  }
  if (tmp64) {
    tmp63(memo6);
  }
  let tmp67 = first4;
  if (flag) {
    tmp67 = first4;
    if (0 === length) {
      tmp67 = memo6;
    }
  }
  let tmp68 = (length > 0 || flag) && !tmp24;
  if (tmp68) {
    let tmp69 = !first3;
    if (first3) {
      tmp69 = tmp19;
    }
    tmp68 = tmp69;
  }
  c61 = tmp68;
  let tmp71 = !tmp43;
  const tmp6Result = tmp6(tmp5[31]);
  if (!(first3 && !tmp42)) {
    tmp71 = tmp54;
  }
  if (tmp71) {
    tmp71 = !tmp51;
  }
  let num6 = 0;
  if (tmp68) {
    let tmp72 = null;
    if (first1 > 0) {
      tmp72 = sum1;
    }
    num6 = tmp72;
  }
  const tmp6ResultResult = tmp6Result(onRowSeen, tmp71, num6);
  closure_62 = tmp6ResultResult;
  const tmp4Result9 = tmp4(tmp5[32]);
  const interestScrollHeader = tmp4Result9.useInterestScrollHeader(tmp6ResultResult.onScroll);
  scrollY = interestScrollHeader.scrollY;
  onScrollTo = tmp6ResultResult.onScrollTo;
  const items19 = [onScrollTo, scrollY, first3 && !tmp42];
  const onScroll = interestScrollHeader.onScroll;
  const layoutEffect = obj.useLayoutEffect(() => {
    const tmp = closure_42 && scrollY.get() > 0 && null != ref2.current;
    if (tmp) {
      const current = ref2.current;
      current.scrollTo({ y: 0, animated: false });
      const result = scrollY.set(0);
      onScrollTo(0);
    }
  }, items19);
  const tmp4Result10 = tmp4(tmp5[12]);
  sharedValue = tmp4Result10.useSharedValue(0);
  const items20 = [c34, stateFromStores, sharedValue, first1, 64, ];
  const useAnimatedStyle = tmp4(tmp5[12]).useAnimatedStyle;
  tmp4(tmp5[12]);
  items20[5] = tmp6(tmp5[9]);
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp78, tmp79, tmp80, tmp81, tmp82, tmp83] = items20;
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
          PX_128 = tmp5 + c3;
        } else {
          PX_128 = _undefined2.space.PX_128;
        }
        num2 = diff * PX_128;
      }
      items = [{ translateY: num2 }];
      return obj;
    }
  }
  const items21 = [tmp79, tmp80, tmp81, tmp82, tmp83];
  InterestGamePickerTsx4.__closure = items21;
  InterestGamePickerTsx4.__workletHash = 15140325438961;
  InterestGamePickerTsx4.__initData = tmp78;
  const items22 = [sharedValue, tmp68, stateFromStores, flag];
  const animatedStyle = useAnimatedStyle(InterestGamePickerTsx4);
  const effect4 = obj.useEffect(() => {
    let obj;
    if (stateFromStores) {
      obj = { duration: 100 };
    } else if (flag) {
      obj = { duration: c61 ? authStore5 : sidebars };
      const obj2 = { duration: c61 ? authStore5 : sidebars };
    } else {
      obj = tmp3 ? unpackModuleId : authStore2;
    }
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (c61) {
      num = 1;
    }
    let str = "respect-motion-settings";
    if (stateFromStores) {
      str = "animate-always";
    }
    const result = set(withTiming(num, obj, str));
  }, items22);
  ref7 = obj.useRef(length);
  const items23 = [length];
  const effect5 = obj.useEffect(() => {
    if (ref7.current !== length) {
      ref7.current = length;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl11.intl;
      const obj = { count: length, max };
      announce(intl.formatToPlainString(_modDef2711.v9v0uY, obj));
    }
  }, items23);
  const tmp4Result12 = tmp4(tmp5[28]);
  result1 = tmp4Result12.normalizeGameAutocompleteQuery(str);
  ref8 = obj.useRef(null);
  const items24 = [result1, tmp42 && isLoading || stateFromStores1, error, results, memo4.length, onSearch];
  const effect6 = obj.useEffect(() => {
    if (null != result1) {
      const tmp2 = closure_52 || null != error || null == results || ref8.current === arr;
      if (!tmp2) {
        ref8.current = result1;
        if (onSearch != null) {
          tmp7(result1.length, memo4.length);
        }
      }
    } else {
      ref8.current = null;
    }
  }, items24);
  closure_69 = obj.useRef(first2);
  const items25 = [onGameToggle, first3 && !tmp42, memo3];
  closure_70 = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    if (!closure_35.current) {
      const current = closure_69.current;
      const hasItem = current.includes(arg0);
      const tmp2 = closure_69;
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
        if (!closure_42) {
          num3 = memo3.findIndex((id) => id.id === closure_0);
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
  }, items25);
  const tmp89 = tmp6(tmp5[34])((arg0) => {
    if (!closure_35.current) {
      const tmp = closure_42;
      if (!tmp) {
        callback();
        hasOwnProperty.dismiss();
      }
      const current = closure_69.current;
      if (current.length >= authStore3) {
        if (!current.includes(arg0)) {
          const _Date = Date;
          const timestamp = Date.now();
          ref5.current = timestamp;
          const intl = intl11.intl;
          const obj = { count: authStore3, max: authStore3 };
          const formatToPlainStringResult = intl.formatToPlainString(_modDef2711.v9v0uY, obj);
          const obj2 = HapticUtils;
          const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
          const obj4 = { text: formatToPlainStringResult };
          const obj3 = ToastActionCreatorsDefault;
          obj3.open("INTEREST_GAME_PICKER_LIMIT", obj4);
          const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(formatToPlainStringResult);
        }
      }
      const tmp20 = closure_44;
      if (tmp20) {
        onSelect(arg0);
      }
      const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
      HapticUtils;
      const hasItem = current.includes(arg0);
      const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
      result1 = triggerHapticFeedback(hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID);
      closure_70(arg0);
    }
  });
  closure_71 = tmp89;
  const items26 = [tmp58, onContinue, memo7];
  const callback3 = obj.useCallback(() => {
    const current = closure_35.current;
    let tmp2 = !current;
    const tmp = closure_35;
    if (!current) {
      tmp2 = closure_57;
    }
    if (tmp2) {
      tmp.current = true;
      onContinue(memo7);
    }
  }, items26);
  onRemove = tmp6(tmp5[34])((arg0) => {
    const current = closure_69.current;
    if (current.includes(arg0)) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
      closure_70(arg0);
    }
  });
  const tmp91 = tmp6(tmp5[34])((arg0) => {
    onRemove(arg0);
    const tmp2 = 1 === memo6.length && memo6[0].id === arg0;
    if (tmp2) {
      _undefined3(false);
    }
  });
  const tmp92 = tmp6(tmp5[34])(() => {
    const current = closure_69.current;
    const flatMapResult = current.flatMap((item) => {
      const value = closure_0.get(item);
      if (null != value) {
        let items;
        const obj = memo2(onContinue[10]);
        if (!obj.isAgeRestrictedContentClassification(value.contentClassification)) {
          items = [value];
        }
        return items;
      }
      items = [];
    });
    let current2 = closure_35.current;
    const tmp2 = closure_35;
    if (!current2) {
      current2 = flatMapResult.length < c36;
    }
    if (!current2) {
      current2 = flag && flatMapResult.length !== tmp.current.length;
    }
    if (!current2) {
      tmp2.current = true;
      if (ref.current) {
        tmp5.current = false;
        let obj = ActionSheetActionCreatorsDefault;
        obj.hideActionSheet(c28);
      }
      onContinue(flatMapResult.map((id) => id.id));
    }
  });
  onNext = tmp92;
  const tmp93 = tmp6(tmp5[34])(() => {
    const tmp = closure_69.current.length > 0 && !closure_35.current;
    if (tmp) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_LIGHT);
      _undefined3(true);
    }
  });
  const tmp94 = tmp6(tmp5[34])(() => {
    let obj2;
    let tmp10;
    let tmp12;
    let tmp8;
    const current = 0 === closure_69.current.length || closure_35.current || ref.current;
    if (!current) {
      ref.current = true;
      const obj = { key, content: tmp8(tmp10, obj2) };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      obj2 = {
        initialGames: memo6,
        minSelection,
        hasUnresolvedSelection: tmp12,
        onRemove,
        onNext,
        onDismiss() {
            ref.current = false;
          }
      };
      tmp12 = flag;
      ActionSheetActionCreators;
      tmp10 = InterestReviewGamesSheetDefault;
      tmp8 = closure_25;
      if (true) {
        tmp12 = memo6.length !== first2.length;
      }
      showActionSheet(obj);
    }
  });
  const effect7 = obj.useEffect(() => () => {
    if (ref.current) {
      const obj = require("ActionSheetActionCreators");
      obj.hideActionSheet(appEntryKey);
    }
  }, []);
  const items27 = [onSkip, memo7];
  const items28 = [callback];
  const callback4 = obj.useCallback(() => {
    if (!closure_35.current) {
      tmp.current = true;
      onSkip(memo7);
    }
  }, items27);
  const items29 = [catalog];
  const callback5 = obj.useCallback(() => {
    callback();
    hasOwnProperty.dismiss();
  }, items28);
  let callback6 = obj.useCallback(() => {
    const useGame = useGame2.useGame;
    let items = [
      ...catalog.map((item) => {
        const items = [item, true];
        return items;
      })
    ];
    useGame.refetchMany.apply(items);
  }, items29);
  let str2 = "auto";
  const obj6 = { ref, onLayout, style: tmp9.body, pointerEvents: str3, accessibilityElementsHidden: tmp101Result4, importantForAccessibility: str4, children: items31 };
  str3 = "auto";
  const obj5 = { style: tmp9.screen, children: items40 };
  if (tmp101Result4) {
    str3 = "none";
  }
  str4 = str2;
  if (tmp101Result4) {
    str4 = "no-hide-descendants";
  }
  const obj7 = { style: tmp9.header, children: items30 };
  const obj8 = { style: tmp9.navLeading };
  const SafeAreaPaddingView = tmp4(tmp5[39]).SafeAreaPaddingView;
  items30 = [ref2(performanceTracker, obj8), , ];
  const obj9 = { style: tmp9.navTitle, collapsable: false, children: ref2(tmp4(tmp5[32]).InterestCompactTitle, { title, scrollY, collapseOffset: tmp21 }) };
  items30[1] = ref2(performanceTracker, obj9);
  const obj10 = {
    style: tmp9.navActions,
    onLayout(nativeEvent) {
      return closure_10(nativeEvent.nativeEvent.layout.width);
    },
    children: ref2(HeaderTextButton, obj12)
  };
  HeaderTextButton = tmp4(tmp5[40]).HeaderTextButton;
  let intl = tmp4(tmp5[15]).intl;
  const string = intl.string;
  const t = tmp4(tmp5[15]).t;
  const obj11 = { top: true, children: ref3(performanceTracker, obj7) };
  obj12 = { label: string(flag ? t["ETE/oC"] : t["5Wxrcd"]), labelStyle: tmp9.skip, onPress: callback4 };
  items30[2] = ref2(performanceTracker, obj10);
  items31 = [ref2(SafeAreaPaddingView, obj11), ];
  const obj13 = {
    ref: ref2,
    stickyHeaderIndices: [1],
    onScroll,
    onLayout(nativeEvent) {
      closure_62.onViewportLayout(nativeEvent);
      first.setViewport(nativeEvent.nativeEvent.layout.height);
    },
    scrollEventThrottle: 16,
    contentInsetAdjustmentBehavior: "never",
    style: tmp9.screen,
    contentContainerStyle: items32,
    onScrollBeginDrag() {
      ref2.current = first3;
      const tmp = closure_42;
      if (tmp) {
        ref4.current = true;
        _undefined4(true);
        ref3.current = false;
        hasOwnProperty.dismiss();
      }
    },
    onScrollEndDrag: callback2,
    onMomentumScrollEnd: callback2,
    keyboardDismissMode: str5,
    keyboardShouldPersistTaps: "handled",
    automaticallyAdjustKeyboardInsets: false,
    children: items34
  };
  items32 = [tmp9.content, ];
  const ScrollView = tmp6(tmp5[12]).ScrollView;
  if (tmp24) {
    let num8 = 0;
    if (!tmp99Result3) {
      num8 = tmp6(tmp5[9]).space.PX_16;
    }
    sum2 = num8;
  } else if (0 !== length) {
    let num7 = 0;
    if (!tmp99Result3) {
      num7 = tmp6(tmp5[9]).space.PX_32;
    }
    sum2 = sum1 + num7;
  } else {
    sum2 = bottom;
  }
  items32[1] = { paddingBottom: sum2 };
  str5 = "on-drag";
  if (first3 && !tmp42) {
    str5 = "none";
  }
  const obj14 = {
    style: tmp9.intro,
    collapsable: false,
    onLayout(nativeEvent) {
      return _undefined5(nativeEvent.nativeEvent.layout.height);
    },
    children: items33
  };
  items33 = [, ];
  const obj15 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp9.subtitle, children: title };
  items33[0] = ref2(tmp4(tmp5[41]).Heading, obj15);
  const obj16 = { style: tmp9.subtitle, variant: "body-sm/normal", color: "text-default", lineBreakStrategyIOS: "push-out", textBreakStrategy: "balanced", children: subtitle };
  items33[1] = ref2(tmp4(tmp5[41]).Text, obj16);
  items34 = [ref3(performanceTracker, obj14), , ];
  const obj17 = { children: ref3(performanceTracker, obj18) };
  obj18 = { style: tmp9.search, children: items35 };
  items35 = [ref2(tmp6(tmp5[42]), { scrollY, collapseOffset: tmp21 }), ];
  const obj19 = { style: tmp9.searchField, children: ref2(SearchBar, obj20) };
  obj20 = {
    ref: ref1,
    grow: false,
    spellCheck: false,
    autoComplete: "off",
    textContentType: "none",
    importantForAutofill: "no",
    accessibilityLabel: intl2.string(tmp6(tmp5[16])["8Xenq+"]),
    onChange(arg0) {
      ref4.current = false;
      _undefined4(false);
      _undefined2(arg0);
    },
    onFocus() {
      ref4.current = false;
      _undefined4(false);
      closure_20(true);
      ref2.current = false;
      ref3.current = false;
    },
    onBlur: callback1,
    onSubmitEditing: callback5,
    placeholder: intl3.string(tmp6(tmp5[16])["8Xenq+"])
  };
  SearchBar = tmp4(tmp5[43]).SearchBar;
  intl2 = tmp4(tmp5[15]).intl;
  intl3 = tmp4(tmp5[15]).intl;
  items35[1] = ref2(performanceTracker, obj19);
  items34[1] = ref2(performanceTracker, obj17);
  let tmp101Result = tmp43;
  const obj21 = {
    style: tmp9.content,
    onLayout(nativeEvent) {
      closure_62.onContentLayout(nativeEvent);
      first.setContentTop(nativeEvent.nativeEvent.layout.y);
    },
    children: items36
  };
  if (tmp101Result) {
    const obj22 = { selection: first2, onGamePress: tmp89 };
    tmp101Result = tmp101(tmp6(tmp5[44]), obj22);
  }
  items36 = [tmp101Result, , , , ];
  let tmp99Result = !tmp43 && tmp51;
  if (tmp99Result) {
    const obj23 = { style: tmp9.grid, accessible: true, accessibilityLabel: intl4.string(tmp4(tmp5[15]).t.ZTNur7), accessibilityState: { busy: true }, children: items37 };
    intl4 = tmp4(tmp5[15]).intl;
    let arr = roundToNearestPixel2Result > 0;
    if (arr) {
      const _Array = Array;
      const obj24 = { length: num3 };
      arr = Array.from(obj24, (arg0, arg1) => {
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
            size = { width, height: onGameToggle.roundToNearestPixel(width / c21) };
            const obj2 = { style: items };
            items = [, ];
            ({ screen: arr[0], tileWrapper: arr[1] } = gridRow);
            items1 = [ref2(require("InterestGhost"), obj2), ];
            const obj3 = { radius };
            items1[1] = ref2(require("InterestTileEdge"), obj3);
            return ref3(first, obj, arg1);
          })
        };
        items = [gridRow.gridRow, ];
        let obj2 = { columnGap };
        items[1] = obj2;
        obj3 = { length: gesture };
        return ref2(metroImportAll, obj, arg1);
      });
    }
    items37 = [arr, ];
    const obj25 = { count: num3 * tmp32, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult };
    items37[1] = ref2(tmp6(tmp5[46]), obj25);
    tmp99Result = tmp99(tmp100, obj23);
  }
  items36[1] = tmp99Result;
  if (tmp99Result3) {
    const obj26 = { style: tmp9.empty, children: items38 };
    const obj27 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: intl5.string(tmp6(tmp5[16]).w5cRz0) };
    const Heading = tmp4(tmp5[41]).Heading;
    intl5 = tmp4(tmp5[15]).intl;
    items38 = [ref2(Heading, obj27), ];
    const obj28 = { variant: "body-sm/semibold", color: "text-muted", style: tmp9.subtitle, children: intl6.string(tmp6(tmp5[16]).Khsqzs) };
    const Text = tmp4(tmp5[41]).Text;
    intl6 = tmp4(tmp5[15]).intl;
    items38[1] = ref2(Text, obj28);
    tmp99Result3 = tmp99(tmp100, obj26);
  }
  items36[2] = tmp99Result3;
  let tmp99Result4 = !tmp43;
  if (tmp99Result4) {
    if (!tmp56) {
      tmp56 = tmp57;
    }
    tmp99Result4 = tmp56;
  }
  if (tmp99Result4) {
    const obj29 = { style: tmp9.status, children: null };
    const obj30 = { variant: "body-md/semibold", color: "text-strong", style: tmp9.subtitle, children: null };
    const Heading2 = tmp4(tmp5[41]).Heading;
    const intl7 = tmp4(tmp5[15]).intl;
    if (!stateFromStores2) {
      let V7UsE0;
      if (!tmp57) {
        V7UsE0 = tmp6(tmp5[16]).V7UsE0;
      }
      obj30.children = tmp107(V7UsE0);
      const items39 = [ref2(Heading2, obj30), , ];
      const obj31 = { variant: "body-sm/normal", color: "text-muted", style: tmp9.subtitle, children: null };
      const Text2 = tmp4(tmp5[41]).Text;
      const intl8 = tmp4(tmp5[15]).intl;
      if (!stateFromStores2) {
        let OYUipC;
        if (!tmp57) {
          OYUipC = tmp6(tmp5[16]).OYUipC;
        }
        obj31.children = tmp109(OYUipC);
        items39[1] = ref2(Text2, obj31);
        if (!stateFromStores2) {
          stateFromStores2 = tmp57;
        }
        if (stateFromStores2) {
          const Button = tmp4(tmp5[47]).Button;
          if (tmp57) {
            callback6 = retry;
          }
          const obj32 = { onPress: callback6, size: "sm", text: intl9.string(tmp4(tmp5[15]).t["5911Lb"]), variant: "primary" };
          intl9 = tmp4(tmp5[15]).intl;
          stateFromStores2 = tmp101(Button, obj32);
        }
        items39[2] = stateFromStores2;
        obj29.children = items39;
        tmp99Result4 = tmp99(tmp100, obj29);
      }
      OYUipC = tmp6(tmp5[16])["+z/i45"];
    }
    V7UsE0 = tmp6(tmp5[16])["+np3yH"];
  }
  items36[3] = tmp99Result4;
  let tmp101Result3 = !tmp43 && !tmp51 && !tmp57 && memo3.length > 0 && roundToNearestPixel2Result > 0;
  if (tmp101Result3) {
    const obj33 = { games: memo3, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult, gridStyle: tmp9.grid, onRevealedChange: setGridRevealed, children: roundToNearestPixel2Result > 0 && memo5.map(f116229) };
    setGridRevealed = undefined;
    const tmp6Result2 = tmp6(tmp5[11]);
    if (!tmp42) {
      setGridRevealed = tmp6ResultResult.setGridRevealed;
    }
    let str6 = "browse";
    roundToNearestPixel2Result > 0 && memo5.map(f116229);
    if (tmp42) {
      str6 = "search";
    }
    tmp101Result3 = tmp101(tmp6Result2, obj33, str6);
  }
  items36[4] = tmp101Result3;
  items34[2] = ref3(performanceTracker, obj21);
  items31[1] = ref3(ScrollView, obj13);
  items40 = [ref3(performanceTracker, obj6), , ];
  let tmp115 = !tmp68;
  const View = tmp6(tmp5[12]).View;
  if (tmp68) {
    tmp115 = tmp101Result4;
  }
  const obj34 = { accessibilityElementsHidden: tmp115, importantForAccessibility: str2, pointerEvents: str7, style: items41, children: ref3(performanceTracker, obj35) };
  if (!tmp68) {
    str2 = "no-hide-descendants";
  }
  str7 = "none";
  if (tmp68) {
    str7 = "none";
    if (!tmp101Result4) {
      str7 = "box-none";
    }
  }
  items41 = [tmp9.footerPosition, animatedStyle];
  obj35 = { pointerEvents: "box-none", style: tmp9.footer, children: items43 };
  const obj36 = {
    onLayout(nativeEvent) {
      return closure_13(nativeEvent.nativeEvent.layout.height);
    },
    style: items42,
    children: ref2(performanceTracker, obj38)
  };
  items42 = [tmp9.footerContent, { paddingBottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) }];
  obj38 = { style: tmp9.footerActions, children: ref2(performanceTracker, obj39) };
  obj39 = { style: tmp9.nextButton, children: ref2(Button2, obj40) };
  obj40 = { text: intl10.string(tmp4(tmp5[15]).t.PDTjLN), disabled: !tmp58, onPress: callback3, size: "lg", variant: "primary" };
  ({ paddingBottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) });
  Button2 = tmp4(tmp5[47]).Button;
  intl10 = tmp4(tmp5[15]).intl;
  items43 = [ref2(performanceTracker, obj36), ];
  const obj41 = { pointerEvents: "box-none", style: items44, children: ref2(tmp6(tmp5[48]), obj43) };
  items44 = [tmp9.fan, { bottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) }];
  ({ bottom: Math.max(bottom, tmp6(tmp5[9]).space.PX_16) });
  obj43 = { games: tmp67, reduceMotion: stateFromStores, firstRun: !flag, onOpenSheet: tmp94, onOpenDeck: tmp93 };
  items43[1] = ref2(performanceTracker, obj41);
  items40[1] = ref2(View, obj34);
  if (tmp101Result4) {
    const obj44 = {
      games: memo6,
      safeAreaBottom: bottom,
      canContinue: tmp58,
      reduceMotion: stateFromStores,
      onRemove: tmp91,
      onDismiss() {
          return _undefined3(false);
        },
      onNext: tmp92
    };
    tmp101Result4 = ref2(tmp6(tmp5[49]), obj44);
  }
  items40[2] = tmp101Result4;
  return ref3(performanceTracker, obj5);
};
