// Module ID: 18516
// Function ID: 18517
// Name: InterestGamePicker
// Dependencies: [32, 19, 17, 5205, 2146, 18501, 1071, 21, 5204, 575, 18502, 18514, 1258, 5716, 1634, 1659, 6954, 1503, 5719, 1381, 8825, 504, 18517, 6794, 14917, 5636, 2685, 18518, 7305, 18519, 5751, 5213, 1113, 5916, 5634, 18520, 9327, 7585, 9037, 5725, 18523, 7381, 1712, 18524, 18525, 18526, 5739, 18527, 18528, 18530, 18531, 2]
// Exports: default

// Module 18516 (InterestGamePicker)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl13 from "intl" /* 1113 */;
import _mod1659 from "module_1659" /* 1659 */;
import _mod1712 from "module_1712" /* 1712 */;
import _modDef2685 from "module_2685" /* 2685 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5213 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5634 */;
import HapticUtils from "HapticUtils" /* 5636 */;
import timing_timing from "timing/timing" /* 5751 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5916 */;
import GameAutocompleteUtils from "GameAutocompleteUtils" /* 6794 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6954 */;
import useGame2 from "useGame" /* 9327 */;
import InterestPickerPerformance2 from "InterestPickerPerformance" /* 18514 */;
import InterestReviewGamesSheetDefault from "InterestReviewGamesSheet" /* 18520 */;
import InterestGameTileDefault from "InterestGameTile" /* 18528 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import GameStore from "GameStore" /* 2146 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18501 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const ActionSheetActionCreatorsDefault = ActionSheetActionCreators;
let map, max, results, set;

let c10;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_21;
let closure_22;
let hasOwnProperty;
let map1;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
({ Keyboard: hasOwnProperty, PixelRatio: metroRequire, View: metroImportDefault } = react_native);
({ FIRST_RUN_TRAY_ENTER: c10, FIRST_RUN_TRAY_EXIT: unpackModuleId, FOOTER_BORDER_WIDTH: closure_12, GRID_COLUMNS: map1, GRID_GAP: closure_14, MAX_SELECTIONS: closure_15, MIN_SELECTIONS: closure_16, SCREEN_HORIZONTAL_PADDING: closure_17, INTEREST_GAME_TRAY_HEIGHT: closure_18, TILE_ASPECT_RATIO: closure_19 } = InterestGamePickerConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: closure_21, jsxs: closure_22 } = Fragment);
let c23 = "waterwheels-interest-review-games";
let closure_24 = createStyles.createStyles((borderRadius, minWidth) => {
  let obj10;
  let obj11;
  let obj13;
  const obj = { screen: { flex: 1 }, body: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, header: { height: nativeDefault.space.PX_64, paddingHorizontal: right, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" }, skip: { color: nativeDefault.colors.TEXT_BRAND }, cancel: { color: nativeDefault.colors.TEXT_MUTED }, content: { flexGrow: 1 }, empty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: right, gap: nativeDefault.space.PX_4 }, intro: { flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: right, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 }, subtitle: { textAlign: "center" }, search: { flexShrink: 0, paddingHorizontal: right, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 }, searchField: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md }, navLeading: { minWidth, flexShrink: 0, alignItems: "flex-start" }, navTitle: { flex: 1, alignSelf: "stretch", justifyContent: "center", minWidth: 0 }, navActions: { minWidth, flexShrink: 0, alignItems: "flex-end" }, grid: obj10, gridRow: { flexDirection: "row" }, tileWrapper: obj11, status: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: right }, footerPosition: { position: "absolute", bottom: 0, left: 0, right: 0 }, footer: { paddingTop: 64 }, footerContent: obj13, fade: { position: "absolute", bottom: 0, left: 0, right: 0 }, fan: { position: "absolute", left: right, width: "50%", maxWidth: 200 }, centeredFan: { position: "absolute", left: right, right }, footerActions: { flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 }, nextButton: { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ height: nativeDefault.space.PX_64, paddingHorizontal: right, paddingVertical: nativeDefault.space.PX_4, flexDirection: "row", alignItems: "center", justifyContent: "space-between" });
  ({ color: nativeDefault.colors.TEXT_BRAND });
  ({ color: nativeDefault.colors.TEXT_MUTED });
  ({ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: right, gap: nativeDefault.space.PX_4 });
  ({ flexShrink: 0, alignItems: "center", gap: nativeDefault.space.PX_4, paddingHorizontal: right, paddingTop: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_16 });
  ({ flexShrink: 0, paddingHorizontal: right, paddingTop: 0, paddingBottom: nativeDefault.space.PX_16 });
  obj10 = { gap, paddingHorizontal: right, paddingTop: 0 };
  obj11 = { borderRadius };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderRadius: nativeDefault.radii.md });
  ({ flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: right });
  obj13 = { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", borderTopWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: right, paddingTop: nativeDefault.space.PX_12, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_HIGH);
  ({ flexShrink: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 });
  ({ minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 });
  return obj;
});
let closure_25 = { code: "(function InterestGamePickerTsx1(generation){let[catalogScrollGeneration,scrollTo,scrollRef,scrollY]=this.__closure;catalogScrollGeneration.set(generation);scrollTo(scrollRef,0,0,false);scrollY.set(0);})" };
let closure_26 = { code: "(function InterestGamePickerTsx2(){let[reduceMotion,allowEmptySelection,trayProgress,footerHeight,footerInset,tokens]=this.__closure;return{opacity:reduceMotion||allowEmptySelection?trayProgress.get():1,transform:[{translateY:reduceMotion||allowEmptySelection?0:(1-trayProgress.get())*(footerHeight>0?footerInset:tokens.space.PX_128)}]};})" };
let closure_27 = { code: "(function InterestGamePickerTsx3(){let[trayProgress]=this.__closure;return{opacity:trayProgress.get()};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGamePicker.tsx");

export default function InterestGamePicker(catalog) {
  let Button2;
  let HeaderTextButton2;
  let SearchBar;
  let _undefined;
  let _undefined2;
  let arr3;
  let c10;
  let c17;
  let columnGap;
  let intl;
  let intl11;
  let intl12;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let isLoading;
  let items34;
  let items35;
  let items36;
  let items37;
  let items38;
  let items39;
  let items40;
  let items41;
  let items42;
  let items44;
  let items45;
  let items46;
  let items47;
  let items48;
  let items49;
  let key;
  let minResult;
  let minSelection;
  let obj14;
  let obj17;
  let obj25;
  let obj28;
  let obj43;
  let obj48;
  let obj49;
  let obj52;
  let onLayout;
  let onRowSeen;
  let ref;
  let retry;
  let setGridRevealed;
  let str4;
  let str5;
  let stringResult;
  let subtitle;
  let title;
  let tmp110Result;
  let tmp110Result8;
  let tmp20;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp9;
  let tmp90;
  let tmp94;
  let tmp95;
  const f116293 = (item, index) => item !== first4[index];
  const f116318 = (arr, index) => {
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
        const tmp3 = closure_42;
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
          tmp2 = length >= closure_15;
        }
        const obj = { game, performanceTracker, gridPosition: index * map1 + index, width, selected: hasItem, unavailable: tmp2, reduceMotion: stateFromStores, radius, onPress };
        return closure_21(InterestGameTileDefault, obj, game.id);
      })
    };
    items = [closure_12.gridRow, ];
    const obj2 = { columnGap };
    items[1] = obj2;
    return closure_21(onSearch, obj, index);
  };
  catalog = catalog.catalog;
  ({ performanceContext: importDefault, title, minSelection } = catalog);
  ({ onRowSeen, subtitle } = catalog);
  if (minSelection === undefined) {
    minSelection = closure_16;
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
  c10 = undefined;
  c17 = undefined;
  c23 = undefined;
  let ref1;
  let ref7;
  let stateFromStores;
  let c35;
  let c36;
  let closure_37;
  results = undefined;
  let error;
  let onSelect;
  let closure_42;
  let closure_43;
  let closure_44;
  let memo;
  let stateFromStores2;
  let ref8;
  let memo2;
  let memo4;
  let memo3;
  let memo5;
  let closure_52;
  let closure_53;
  let stateFromStoresArray;
  let memo6;
  let memo7;
  let closure_57;
  let closure_58;
  let sum1;
  let first4;
  let closure_61;
  let closure_62;
  let scrollY;
  let sharedValue1;
  let ref9;
  let result1;
  let ref10;
  let closure_68;
  let closure_69;
  let closure_70;
  let onRemove;
  let obj = initialSelection;
  let tmp = onSkip;
  const performanceTracker = onSkip(initialSelection.useState(() => {
    const InterestPickerPerformance = InterestPickerPerformance2.InterestPickerPerformance;
    const random = Math.random();
    const interestPickerPerformance = new InterestPickerPerformance((arg0) => {
      const obj = { sample_rate: catalog(onContinue[11]).COVER_LOAD_SAMPLE_RATE };
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_COVER_LOADED = first3.WATERWHEELS_INTEREST_COVER_LOADED;
      require("AnalyticsUtils");
      const merged = Object.assign(closure_1_1);
      const merged1 = Object.assign(arg0);
      return track(WATERWHEELS_INTEREST_COVER_LOADED, obj);
    }, (arg0) => {
      const track = require("AnalyticsUtils").track;
      const WATERWHEELS_INTEREST_PICKER_READY = first3.WATERWHEELS_INTEREST_PICKER_READY;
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
    const timeout = setTimeout(() => performanceTracker.finish("timeout"), catalog(onContinue[11]).PICKER_READY_TIMEOUT_MS);
    return () => {
      clearTimeout(closure_0);
      first.finish("abandoned");
    };
  }, items);
  let obj2 = onGameToggle;
  let tmp4 = catalog;
  const tmp5 = onContinue;
  const roundToNearestPixel = onGameToggle.roundToNearestPixel;
  let obj3 = catalog(onContinue[13]);
  const tmp6 = importDefault;
  const roundToNearestPixelResult = roundToNearestPixel(obj3.useToken(require("native").modules.mobile.INPUT_FIELD_RADIUS_LG));
  let c9 = roundToNearestPixelResult;
  const tmp8 = onSkip(initialSelection.useState(0), 2);
  [tmp9, c10] = tmp8;
  const tmp10 = onSkip(initialSelection.useState(0), 2);
  let closure_11 = tmp10[1];
  const tmp11 = ref1(roundToNearestPixelResult, Math.max(require("native").space.PX_64, tmp9, tmp10[0]));
  let closure_12 = tmp11;
  const bottom = require("useSafeAreaInsets")().bottom;
  const tmp12 = onSkip(initialSelection.useState(0), 2);
  const first1 = tmp12[0];
  let closure_14 = tmp12[1];
  let tmp14 = onSkip(initialSelection.useState(() => {
    set = new Set(initialSelection);
    const fromResult = from(set);
    return fromResult.slice(0, closure_15);
  }), 2);
  const first2 = tmp14[0];
  closure_16 = tmp14[1];
  const tmp16 = onSkip(initialSelection.useState(""), 2);
  [arr3, c17] = tmp16;
  ref = initialSelection.useRef(arr3);
  const ref2 = initialSelection.useRef(false);
  const tmp17 = onSkip(initialSelection.useState(false), 2);
  let first3 = tmp17[0];
  let closure_21 = tmp17[1];
  const ref3 = initialSelection.useRef(false);
  let tmp19 = onSkip(initialSelection.useState(0), 2);
  [tmp20, c23] = tmp19;
  ref1 = initialSelection.useRef(null);
  let obj4 = catalog(onContinue[15]);
  const animatedRef = obj4.useAnimatedRef();
  const ref4 = initialSelection.useRef(0);
  const obj5 = catalog(onContinue[15]);
  const sharedValue = obj5.useSharedValue(0);
  const ref5 = initialSelection.useRef(false);
  const ref6 = initialSelection.useRef(false);
  const tmp24 = require("useKeyboardIsOpen")();
  const obj6 = catalog(onContinue[17]);
  const appEntryKey = obj6.useAppEntryKey();
  const callback = initialSelection.useCallback(() => {
    ref6.current = false;
    ref3.current = false;
    const current = ref1.current;
    if (current != null) {
      current.blur();
    }
    closure_21(false);
  }, []);
  let items1 = [callback];
  const callback1 = initialSelection.useCallback(() => {
    if (ref5.current) {
      ref6.current = true;
    } else {
      callback();
    }
  }, items1);
  const items2 = [callback];
  const callback2 = initialSelection.useCallback(() => {
    ref5.current = false;
    if (ref6.current) {
      callback();
    }
  }, items2);
  const items3 = [appEntryKey, callback1];
  const effect1 = initialSelection.useEffect(() => {
    const obj = catalog(onContinue[16]);
    const obj2 = { appEntryKey };
    const keyboardIsOpen = obj.getKeyboardIsOpen(obj2);
    const obj3 = catalog(onContinue[16]);
    const obj4 = { appEntryKey };
    return obj3.subscribeToKeyboardIsOpen((arg0) => {
      const tmp = closure_0 && !arg0;
      closure_0 = arg0;
      if (tmp) {
        callback1();
      }
    }, obj4);
  }, items3);
  const tmp30 = require("useBackPressHandler");
  const obj7 = catalog(onContinue[19]);
  let isAndroidResult = obj7.isAndroid();
  if (isAndroidResult) {
    isAndroidResult = first3 || arr3.length > 0;
  }
  tmp30(() => {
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
  size = tmp6(tmp5[20])();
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
  ref7 = obj.useRef(null);
  const items4 = [performanceTracker];
  const tmp4Result = tmp4(tmp5[21]);
  stateFromStores = tmp4Result.useStateFromStores(items4, () => first.useReducedMotion);
  let result = (num - 2 * c17 - closure_14 * (first1 - 1)) / first1;
  const roundToNearestPixel2 = obj2.roundToNearestPixel;
  const rounded = Math.floor(result * obj2.get());
  const roundToNearestPixel2Result = roundToNearestPixel2(rounded / obj2.get());
  c35 = roundToNearestPixel2Result;
  const sum = closure_14 + (result - roundToNearestPixel2Result) * first1 / (first1 - 1);
  c36 = sum;
  let num3 = 4;
  const tmp35 = closure_14;
  const tmp36 = first1;
  if (roundToNearestPixel2Result > 0) {
    const _Math = Math;
    const _Math2 = Math;
    num3 = Math.max(4, Math.ceil(num2 / (roundToNearestPixel2Result / ref2 + tmp35)) + 1);
  }
  closure_37 = obj.useRef(false);
  if (Number.isFinite(minSelection)) {
    let num4 = 0;
    const _Math3 = Math;
    const _Math4 = Math;
    max = Math.max;
    if (!flag) {
      num4 = closure_16;
    }
    minResult = min(max(minSelection, num4), first2);
  } else {
    minResult = closure_16;
  }
  const tmp44 = tmp6(tmp5[22])(arr3);
  results = tmp44.results;
  error = tmp44.error;
  onSelect = tmp44.onSelect;
  const items5 = [results];
  ({ isLoading, retry } = tmp44);
  memo = obj.useMemo(() => {
    let items = results;
    if (results == null) {
      items = [];
    }
    const found = items.filter(GameAutocompleteUtils.isGameAutocompleteResultAllowedInGameWidgets);
    return found.map((id) => id.id);
  }, items5);
  const tmp46 = arr3.trim().length > 0;
  closure_42 = tmp46;
  const items6 = [memo, catalog, first2];
  const memo1 = obj.useMemo(() => {
    const items = [...first2];
    set = new Set(items);
    return from(set);
  }, items6);
  const tmp48 = tmp6(tmp5[24])(memo1);
  closure_43 = tmp48;
  closure_44 = tmp46;
  let tmp49 = catalog;
  if (tmp46) {
    tmp49 = memo;
  }
  memo = tmp49;
  const items7 = [c9];
  const items8 = [tmp49];
  const tmp4Result9 = tmp4(tmp5[21]);
  const stateFromStores1 = tmp4Result9.useStateFromStores(items7, () => {
    let game;
    return memo.some((item) => {
      const tmp = null == game.getGame(item) && !game.hasNoData(item) && !game.didFetchingFail(item);
      return tmp;
    });
  }, items8);
  const items9 = [c9];
  const items10 = [catalog];
  const tmp4Result10 = tmp4(tmp5[21]);
  stateFromStores2 = tmp4Result10.useStateFromStores(items9, () => catalog.some((item) => closure_1_9.didFetchingFail(item)), items10);
  ref8 = obj.useRef(stateFromStores2);
  const items11 = [stateFromStores2];
  const effect2 = obj.useEffect(() => {
    const tmp2 = stateFromStores2 && !ref8.current;
    if (tmp2) {
      const obj = HapticUtils;
      const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_ERROR);
    }
    ref8.current = stateFromStores2;
  }, items11);
  const items12 = [tmp48];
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
  const items14 = [memo, memo2];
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
  const tmp50 = c9;
  if (tmp46) {
    memo3 = memo4;
  }
  const items15 = [memo3];
  memo5 = obj.useMemo(() => {
    const obj = { length: Math.ceil(memo3.length / map1) };
    return Array.from(obj, (arg0, arg1) => memo3.slice(arg1 * first1, (arg1 + 1) * first1));
  }, items15);
  closure_52 = tmp55;
  let tmp108Result3 = tmp46 && !tmp55 && null == error && 0 === memo3.length;
  let tmp57 = !tmp46;
  let tmp58 = tmp57;
  if (!tmp46) {
    tmp58 = !tmp55;
  }
  closure_53 = tmp58;
  let tmp108Result4 = tmp58 && 0 === memo3.length;
  const tmp60 = tmp46 && !(tmp46 && isLoading || stateFromStores1) && null != error;
  if (!stateFromStores2) {
    let OYUipC;
    let sum2;
    if (!tmp60) {
      OYUipC = tmp6(tmp5[26]).OYUipC;
    }
    const items16 = [tmp50];
    const items17 = [flag, first2];
    const tmp4Result11 = tmp4(tmp5[21]);
    stateFromStoresArray = tmp4Result11.useStateFromStoresArray(items16, () => {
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
    closure_57 = tmp62;
    const tmp63 = flag ? stateFromStoresArray.length : memo7.length;
    closure_58 = tmp63;
    sum1 = first1 + 64;
    const _Math5 = Math;
    const bound = Math.max(bottom, tmp6(tmp5[9]).space.PX_16);
    const tmpResult = tmp(obj.useState(memo6), 2);
    first4 = tmpResult[0];
    let tmp68 = memo6.length > 0;
    const tmp67 = tmpResult[1];
    if (tmp68) {
      tmp68 = memo6.length !== first4.length || memo6.some(f116293);
      memo6.length !== first4.length || memo6.some(f116293);
    }
    if (tmp68) {
      tmp67(memo6);
    }
    closure_61 = tmp71;
    const items20 = [tmp58, roundToNearestPixel2Result, memo5, performanceTracker, first1, sum1, memo6.length > 0 && !tmp24 && !first3];
    const effect3 = obj.useEffect(() => {
      let tmp = closure_53 && c35 > 0;
      if (tmp) {
        let tmp4 = !closure_61;
        if (closure_61) {
          tmp4 = first1 > 0;
        }
        tmp = tmp4;
      }
      if (tmp) {
        const setGames = first.setGames;
        let num3 = 0;
        const mapped = memo5.map((arr) => arr.map((id) => id.id));
        if (closure_61) {
          num3 = sum1;
        }
        setGames(mapped, num3);
      }
    }, items20);
    if (!first3) {
      first3 = tmp24;
    }
    let tmp73 = null;
    if (!first3) {
      let num6 = 0;
      if (memo6.length > 0 && !tmp24 && !first3) {
        let tmp74 = null;
        if (first1 > 0) {
          tmp74 = sum1;
        }
        num6 = tmp74;
      }
      tmp73 = num6;
    }
    const tmp6Result = tmp6(tmp5[27]);
    if (!tmp46) {
      tmp57 = !tmp55;
    }
    const tmp6ResultResult = tmp6Result(onRowSeen, tmp57, tmp73);
    closure_62 = tmp6ResultResult;
    const tmp77 = tmp6(tmp5[28])((arg0, arg1, arg2) => {
      let tmp = closure_42;
      if (!tmp) {
        const str = ref.current;
        tmp = str.trim().length > 0;
      }
      if (!tmp) {
        tmp = arg2 !== ref4.current;
      }
      if (!tmp) {
        closure_62.onScroll(arg0, arg1);
      }
    });
    const tmp4Result12 = tmp4(tmp5[29]);
    const interestScrollHeader = tmp4Result12.useInterestScrollHeader(tmp77, sharedValue);
    scrollY = interestScrollHeader.scrollY;
    const onScroll = interestScrollHeader.onScroll;
    if (tmp24) {
      let num8 = 0;
      if (!tmp108Result3) {
        num8 = tmp6(tmp5[9]).space.PX_16;
      }
      sum2 = num8;
    } else {
      sum2 = bottom;
      if (memo6.length > 0 && !tmp24 && !first3) {
        let num7 = 0;
        if (!tmp108Result3) {
          num7 = tmp6(tmp5[9]).space.PX_32;
        }
        sum2 = sum1 + num7;
      }
    }
    const tmp4Result13 = tmp4(tmp5[15]);
    sharedValue1 = tmp4Result13.useSharedValue(0);
    const items21 = [ref4, stateFromStores, flag, sharedValue1, first1, sum1, ];
    const useAnimatedStyle = tmp4(tmp5[15]).useAnimatedStyle;
    tmp4(tmp5[15]);
    items21[6] = tmp6(tmp5[9]);
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    [tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90] = items21;
    class InterestGamePickerTsx2 {
      constructor() {
        let items;
        let num;
        if (c0) {
          num = _undefined.get();
        } else {
          num = 1;
        }
        let num2 = 0;
        const obj = { opacity: num, transform: items };
        if (!c0) {
          num2 = 0;
          if (!c1) {
            let PX_128;
            const diff = 1 - _undefined.get();
            if (c3 > 0) {
              PX_128 = c4;
            } else {
              PX_128 = _undefined2.space.PX_128;
            }
            num2 = diff * PX_128;
          }
        }
        items = [{ translateY: num2 }];
        return obj;
      }
    }
    const items22 = [tmp85, tmp86, tmp87, tmp88, tmp89, tmp90];
    InterestGamePickerTsx2.__closure = items22;
    InterestGamePickerTsx2.__workletHash = 9249123634342;
    InterestGamePickerTsx2.__initData = tmp84;
    const animatedStyle = useAnimatedStyle(InterestGamePickerTsx2);
    const items23 = [sharedValue, sharedValue1];
    c0 = undefined;
    [tmp94, tmp95] = items23;
    const tmp4Result15 = tmp4(tmp5[15]);
    class InterestGamePickerTsx3 {
      constructor() {
        const obj = { opacity: _undefined.get() };
        return obj;
      }
    }
    const items24 = [tmp95];
    InterestGamePickerTsx3.__closure = items24;
    InterestGamePickerTsx3.__workletHash = 9597945551336;
    InterestGamePickerTsx3.__initData = tmp94;
    const items25 = [sharedValue1, memo6.length > 0 && !tmp24 && !first3, stateFromStores, flag];
    const animatedStyle1 = tmp4Result15.useAnimatedStyle(InterestGamePickerTsx3);
    const effect4 = obj.useEffect(() => {
      let obj;
      if (stateFromStores) {
        obj = { duration: 100 };
      } else {
        const tmp2 = flag;
        if (tmp2) {
          obj = { duration: 160 };
        } else {
          obj = closure_61 ? authStore : unpackModuleId;
        }
      }
      let num = 0;
      set = sharedValue1.set;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (closure_61) {
        num = 1;
      }
      let str = "respect-motion-settings";
      if (stateFromStores) {
        str = "animate-always";
      }
      const result = set(withTiming(num, obj, str));
    }, items25);
    ref9 = obj.useRef(tmp63);
    const items26 = [tmp63];
    const effect5 = obj.useEffect(() => {
      if (ref9.current !== count) {
        ref9.current = count;
        const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = intl13.intl;
        const obj = { count, max: first2 };
        announce(intl.formatToPlainString(_modDef2685.v9v0uY, obj));
      }
    }, items26);
    const tmp4Result16 = tmp4(tmp5[23]);
    result1 = tmp4Result16.normalizeGameAutocompleteQuery(arr3);
    ref10 = obj.useRef(null);
    const items27 = [result1, tmp46 && isLoading || stateFromStores1, error, results, memo4.length, onSearch];
    const effect6 = obj.useEffect(() => {
      if (null != result1) {
        const tmp3 = closure_52 || null != error || null == results || ref10.current === tmp;
        if (!tmp3) {
          ref10.current = result1;
          if (onSearch != null) {
            const obj = { query: result1, resultCount: memo4.length };
            tmp8(obj);
          }
        }
      } else {
        ref10.current = null;
      }
    }, items27);
    closure_68 = obj.useRef(stateFromStoresArray);
    const items28 = [stateFromStoresArray];
    const layoutEffect = obj.useLayoutEffect(() => {
      closure_68.current = stateFromStoresArray;
    }, items28);
    const items29 = [onGameToggle, memo3];
    closure_69 = obj.useCallback((arg0) => {
      let closure_0 = arg0;
      if (!closure_37.current) {
        const current = closure_68.current;
        const hasItem = current.includes(arg0);
        const tmp2 = closure_68;
        if (hasItem) {
          let found;
          if (hasItem) {
            found = current.filter((item) => item !== closure_0);
          } else {
            found = [];
            found[HermesBuiltin.arraySpread(found, current, 0)] = arg0;
          }
          tmp2.current = found;
          closure_16(found);
          const findIndexResult = memo3.findIndex((id) => id.id === closure_0);
          if (onGameToggle != null) {
            let tmp14 = null;
            if (-1 !== findIndexResult) {
              tmp14 = findIndexResult;
            }
            tmp12(arg0, tmp14, tmp4);
          }
        }
      }
    }, items29);
    closure_70 = tmp6(tmp5[28])((arg0) => {
      if (!closure_37.current) {
        callback();
        hasOwnProperty.dismiss();
        const current = closure_68.current;
        if (current.length >= first2) {
          if (!current.includes(arg0)) {
            const _Date = Date;
            const timestamp = Date.now();
            ref7.current = timestamp;
            const intl = intl13.intl;
            const obj = { count: first2, max: first2 };
            const formatToPlainStringResult = intl.formatToPlainString(_modDef2685.v9v0uY, obj);
            const obj2 = HapticUtils;
            const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
            const obj4 = { text: formatToPlainStringResult };
            const obj3 = ToastActionCreatorsDefault;
            obj3.open("INTEREST_GAME_PICKER_LIMIT", obj4);
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            AccessibilityAnnouncer.announce(formatToPlainStringResult);
          }
        }
        const tmp19 = closure_44;
        if (tmp19) {
          onSelect(arg0);
        }
        const triggerHapticFeedback = HapticUtils.triggerHapticFeedback;
        HapticUtils;
        const hasItem = current.includes(arg0);
        const HapticFeedbackTypes = HapticUtils.HapticFeedbackTypes;
        result1 = triggerHapticFeedback(hasItem ? HapticFeedbackTypes.SELECTION : HapticFeedbackTypes.RIGID);
        closure_69(arg0);
      }
    });
    const items30 = [flag, memo7.length >= minResult, onContinue, stateFromStoresArray, memo7];
    const callback3 = obj.useCallback(() => {
      const current = closure_37.current;
      let tmp2 = !current;
      const tmp = closure_37;
      if (!current) {
        tmp2 = closure_57;
      }
      if (tmp2) {
        tmp.current = true;
        onContinue(true ? stateFromStoresArray : memo7);
      }
    }, items30);
    onRemove = tmp6(tmp5[28])((arg0) => {
      const current = closure_68.current;
      const tmp = closure_68;
      if (current.includes(arg0)) {
        let obj = HapticUtils;
        const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
        closure_69(arg0);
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
          obj2.hideActionSheet(c23);
        }
      }
    });
    const tmp103 = tmp6(tmp5[28])(() => {
      let obj2;
      const current = 0 === closure_68.current.length || closure_37.current || ref2.current;
      if (!current) {
        ref2.current = true;
        const obj = { key, content: closure_21(InterestReviewGamesSheetDefault, obj2) };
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
        obj.hideActionSheet(c23);
      }
    }, []);
    const items31 = [onSkip, memo7];
    const callback4 = obj.useCallback(() => {
      if (!closure_37.current) {
        tmp.current = true;
        onSkip(memo7);
      }
    }, items31);
    const items32 = [callback];
    const items33 = [catalog];
    const callback5 = obj.useCallback(() => {
      callback();
      hasOwnProperty.dismiss();
    }, items32);
    let callback6 = obj.useCallback(() => {
      const useGame = useGame2.useGame;
      let items = [
        ...catalog.map((item) => {
          const items = [item, true];
          return items;
        })
      ];
      useGame.refetchMany.apply(items);
    }, items33);
    const obj11 = {
      style: tmp11.navLeading,
      onLayout(nativeEvent) {
          return closure_11(nativeEvent.nativeEvent.layout.width);
        },
      children: tmp110Result
    };
    tmp110Result = flag;
    const obj10 = { style: tmp11.header, children: items34 };
    const obj8 = { style: tmp11.screen, children: items44 };
    const obj9 = { ref, onLayout, style: tmp11.body, children: items35 };
    const SafeAreaPaddingView = tmp4(tmp5[37]).SafeAreaPaddingView;
    if (flag) {
      const obj12 = { label: intl.string(tmp4(tmp5[32]).t["ETE/oC"]), labelStyle: tmp11.cancel, onPress: callback4 };
      const HeaderTextButton = tmp4(tmp5[38]).HeaderTextButton;
      intl = tmp4(tmp5[32]).intl;
      tmp110Result = tmp110(HeaderTextButton, obj12);
    }
    items34 = [closure_21(onSearch, obj11), , ];
    const obj13 = { style: tmp11.navTitle, collapsable: false, children: closure_21(tmp4(tmp5[29]).InterestCompactTitle, obj14) };
    obj14 = { title, scrollY, collapseOffset: tmp20 };
    items34[1] = closure_21(onSearch, obj13);
    const obj15 = {
      style: tmp11.navActions,
      onLayout(nativeEvent) {
          return _undefined(nativeEvent.nativeEvent.layout.width);
        },
      children: closure_21(HeaderTextButton2, obj17)
    };
    HeaderTextButton2 = tmp4(tmp5[38]).HeaderTextButton;
    if (flag) {
      const obj16 = { label: intl3.string(tmp4(tmp5[32]).t.i4jeWR), disabled: memo7.length < minResult, onPress: callback3 };
      intl3 = tmp4(tmp5[32]).intl;
      obj17 = obj16;
    } else {
      obj17 = { label: intl2.string(tmp4(tmp5[32]).t["5Wxrcd"]), labelStyle: tmp11.skip, onPress: callback4 };
      intl2 = tmp4(tmp5[32]).intl;
    }
    const obj18 = { top: true, children: ref3(onSearch, obj10) };
    items34[2] = closure_21(onSearch, obj15);
    items35 = [closure_21(SafeAreaPaddingView, obj18), ];
    const obj19 = {
      ref: animatedRef,
      stickyHeaderIndices: [1],
      onScroll,
      onLayout(nativeEvent) {
          closure_62.onViewportLayout(nativeEvent);
          first.setViewport(nativeEvent.nativeEvent.layout.height);
        },
      scrollEventThrottle: 16,
      contentInsetAdjustmentBehavior: "never",
      style: tmp11.screen,
      contentContainerStyle: items36,
      onScrollBeginDrag() {
          ref5.current = first3;
        },
      onScrollEndDrag: callback2,
      onMomentumScrollEnd: callback2,
      keyboardDismissMode: "on-drag",
      keyboardShouldPersistTaps: "handled",
      automaticallyAdjustKeyboardInsets: false,
      children: items38
    };
    items36 = [tmp11.content, ];
    const obj20 = { paddingBottom: sum2 };
    items36[1] = obj20;
    const obj21 = {
      style: tmp11.intro,
      collapsable: false,
      onLayout(nativeEvent) {
          return key(nativeEvent.nativeEvent.layout.height);
        },
      children: items37
    };
    const ScrollView = tmp6(tmp5[15]).ScrollView;
    const obj22 = { variant: "heading-xl/semibold", color: "text-strong", style: tmp11.subtitle, children: title };
    items37 = [closure_21(tmp4(tmp5[39]).Heading, obj22), ];
    const obj23 = { style: tmp11.subtitle, variant: "body-sm/normal", color: "text-default", lineBreakStrategyIOS: "push-out", textBreakStrategy: "balanced", children: subtitle };
    items37[1] = closure_21(tmp4(tmp5[39]).Text, obj23);
    items38 = [ref3(onSearch, obj21), , ];
    const obj24 = { children: ref3(onSearch, obj25) };
    obj25 = { style: tmp11.search, children: items39 };
    const obj26 = { scrollY, collapseOffset: tmp20 };
    items39 = [closure_21(tmp6(tmp5[40]), obj26), ];
    const obj27 = { style: tmp11.searchField, children: closure_21(SearchBar, obj28) };
    obj28 = {
      ref: ref1,
      grow: false,
      spellCheck: false,
      autoComplete: "off",
      textContentType: "none",
      importantForAutofill: "no",
      accessibilityLabel: intl4.string(tmp6(tmp5[26])["8Xenq+"]),
      onChange: function handleSearchChange(current) {
          let tmp13;
          let tmp14;
          let tmp15;
          let tmp16;
          let tmp17;
          const str = ref.current;
          const trimmed = str.trim();
          const trimmed1 = current.trim();
          ref.current = current;
          if (trimmed !== trimmed1) {
            if (0 === trimmed1.length) {
              ref4.current = ref4.current + 1;
              closure_62.resetScrollOffset();
            }
            const items = [closure_25, sharedValue, , , ];
            const scheduleOnUI = _mod1712.scheduleOnUI;
            _mod1712;
            items[2] = _mod1659.scrollTo;
            items[3] = animatedRef;
            items[4] = scrollY;
            let c0;
            let c1;
            let c2;
            let c3;
            [tmp13, tmp14, tmp15, tmp16, tmp17] = items;
            class InterestGamePickerTsx1 {
              constructor(arg0) {
                result = closure_0.set(current);
                tmp2 = closure_1(closure_2, 0, 0, false);
                result1 = closure_3.set(0);
                return;
              }
            }
            const items1 = [tmp14, tmp15, tmp16, tmp17];
            InterestGamePickerTsx1.__closure = items1;
            InterestGamePickerTsx1.__workletHash = 16713136699696;
            InterestGamePickerTsx1.__initData = tmp13;
            scheduleOnUI(InterestGamePickerTsx1, ref4.current);
          }
          _undefined2(current);
        },
      onFocus() {
          ref3.current = true;
          closure_21(true);
          ref5.current = false;
          ref6.current = false;
        },
      onBlur: callback1,
      onSubmitEditing: callback5,
      placeholder: intl5.string(tmp6(tmp5[26])["8Xenq+"])
    };
    SearchBar = tmp4(tmp5[41]).SearchBar;
    intl4 = tmp4(tmp5[32]).intl;
    intl5 = tmp4(tmp5[32]).intl;
    items39[1] = closure_21(onSearch, obj27);
    items38[1] = closure_21(onSearch, obj24);
    let tmp108Result = tmp55;
    const obj29 = {
      style: tmp11.content,
      onLayout(nativeEvent) {
          const tmp = closure_42;
          if (!tmp) {
            closure_62.onContentLayout(nativeEvent);
          }
          first.setContentTop(nativeEvent.nativeEvent.layout.y);
        },
      children: items41
    };
    if (tmp108Result) {
      const obj30 = { style: tmp11.grid, accessible: true, accessibilityLabel: intl6.string(tmp4(tmp5[32]).t.ZTNur7), accessibilityState: { busy: true }, children: items40 };
      intl6 = tmp4(tmp5[32]).intl;
      let arr = roundToNearestPixel2Result > 0;
      if (arr) {
        const _Array = Array;
        const obj31 = { length: num3 };
        arr = Array.from(obj31, (arg0, arg1) => {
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
              size = { width, height: onGameToggle.roundToNearestPixel(width / ref2) };
              const obj2 = { style: items };
              items = [, ];
              ({ screen: arr[0], tileWrapper: arr[1] } = closure_1_12);
              items1 = [closure_21(require("InterestGhost"), obj2), ];
              const obj3 = { radius };
              items1[1] = closure_21(require("InterestTileEdge"), obj3);
              return ref3(onSearch, obj, arg1);
            })
          };
          items = [closure_12.gridRow, ];
          let obj2 = { columnGap };
          items[1] = obj2;
          obj3 = { length: map1 };
          return closure_21(metroImportDefault, obj, arg1);
        });
      }
      items40 = [arr, ];
      const obj32 = { count: num3 * tmp36, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult };
      items40[1] = closure_21(tmp6(tmp5[45]), obj32);
      tmp108Result = tmp108(tmp109, obj30);
    }
    items41 = [tmp108Result, , , ];
    if (tmp108Result3) {
      const obj33 = { style: tmp11.empty, children: items42 };
      const obj34 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: intl7.string(tmp6(tmp5[26]).w5cRz0) };
      const Heading = tmp4(tmp5[39]).Heading;
      intl7 = tmp4(tmp5[32]).intl;
      items42 = [closure_21(Heading, obj34), ];
      const obj35 = { variant: "body-sm/semibold", color: "text-muted", style: tmp11.subtitle, children: intl8.string(tmp6(tmp5[26]).Khsqzs) };
      const Text = tmp4(tmp5[39]).Text;
      intl8 = tmp4(tmp5[32]).intl;
      items42[1] = closure_21(Text, obj35);
      tmp108Result3 = tmp108(tmp109, obj33);
    }
    items41[1] = tmp108Result3;
    if (!tmp108Result4) {
      tmp108Result4 = tmp60;
    }
    if (tmp108Result4) {
      const obj36 = { style: tmp11.status, children: null };
      const obj37 = { variant: "body-md/semibold", color: "text-strong", style: tmp11.subtitle, children: null };
      const Heading2 = tmp4(tmp5[39]).Heading;
      const intl9 = tmp4(tmp5[32]).intl;
      if (!stateFromStores2) {
        let V7UsE0;
        if (!tmp60) {
          V7UsE0 = tmp6(tmp5[26]).V7UsE0;
        }
        obj37.children = tmp114(V7UsE0);
        const items43 = [closure_21(Heading2, obj37), , ];
        let tmp116 = flag;
        if (tmp116) {
          tmp116 = stateFromStores2 || tmp60;
        }
        let tmp110Result5 = !tmp116;
        if (tmp110Result5) {
          const obj38 = { variant: "body-sm/normal", color: "text-muted", style: tmp11.subtitle, children: stringResult };
          const Text2 = tmp4(tmp5[39]).Text;
          const intl10 = tmp4(tmp5[32]).intl;
          const string = intl10.string;
          if (flag) {
            stringResult = string(tmp4(tmp5[32]).t.ZUEGFn);
          } else {
            stringResult = string(OYUipC);
          }
          tmp110Result5 = tmp110(Text2, obj38);
        }
        items43[1] = tmp110Result5;
        if (!stateFromStores2) {
          stateFromStores2 = tmp60;
        }
        if (stateFromStores2) {
          const Button = tmp4(tmp5[46]).Button;
          if (tmp60) {
            callback6 = retry;
          }
          const obj39 = { onPress: callback6, size: "sm", text: intl11.string(tmp4(tmp5[32]).t["5911Lb"]), variant: "primary" };
          intl11 = tmp4(tmp5[32]).intl;
          stateFromStores2 = tmp110(Button, obj39);
        }
        items43[2] = stateFromStores2;
        obj36.children = items43;
        tmp108Result4 = tmp108(tmp109, obj36);
      }
      V7UsE0 = tmp6(tmp5[26])["+np3yH"];
    }
    items41[2] = tmp108Result4;
    let tmp110Result6 = !tmp55 && !tmp60 && memo3.length > 0 && roundToNearestPixel2Result > 0;
    if (tmp110Result6) {
      const obj40 = { games: memo3, tileWidth: roundToNearestPixel2Result, columnGap: sum, radius: roundToNearestPixelResult, gridStyle: tmp11.grid, onRevealedChange: setGridRevealed, children: roundToNearestPixel2Result > 0 && memo5.map(f116318) };
      setGridRevealed = undefined;
      const tmp6Result2 = tmp6(tmp5[47]);
      if (!tmp46) {
        setGridRevealed = tmp6ResultResult.setGridRevealed;
      }
      let str = "browse";
      roundToNearestPixel2Result > 0 && memo5.map(f116318);
      if (tmp46) {
        str = "search";
      }
      tmp110Result6 = tmp110(tmp6Result2, obj40, str);
    }
    items41[3] = tmp110Result6;
    let str2 = "search";
    if (!tmp46) {
      let str3 = "catalog";
      if (tmp46 && isLoading || stateFromStores1) {
        str3 = "loading";
      }
      str2 = str3;
    }
    items38[2] = ref3(onSearch, obj29, str2);
    items35[1] = ref3(ScrollView, obj19);
    items44 = [ref3(onSearch, obj9), , ];
    let tmp110Result7 = flag;
    if (tmp110Result7) {
      const obj41 = { pointerEvents: "none", style: items45, children: closure_21(tmp6(tmp5[49]), {}) };
      items45 = [tmp11.fade, animatedStyle1];
      const View = tmp6(tmp5[15]).View;
      tmp110Result7 = tmp110(View, obj41);
    }
    items44[1] = tmp110Result7;
    const obj42 = { accessibilityElementsHidden: !(memo6.length > 0 && !tmp24 && !first3), importantForAccessibility: str4, pointerEvents: str5, style: items46, children: ref3(onSearch, obj43) };
    str4 = "no-hide-descendants";
    const View2 = tmp6(tmp5[15]).View;
    if (memo6.length > 0 && !tmp24 && !first3) {
      str4 = "auto";
    }
    str5 = "none";
    if (memo6.length > 0 && !tmp24 && !first3) {
      str5 = "box-none";
    }
    items46 = [tmp11.footerPosition, animatedStyle];
    let str6 = "auto";
    obj43 = { pointerEvents: "box-none", style: tmp11.footer, children: items48 };
    if (flag) {
      str6 = "box-none";
    }
    const obj44 = {
      pointerEvents: str6,
      onLayout(nativeEvent) {
          return closure_14(nativeEvent.nativeEvent.layout.height);
        },
      style: items47,
      children: tmp110Result8
    };
    if (flag) {
      items47 = { height: ref - 64 + bound };
      const obj45 = { height: ref - 64 + bound };
    } else {
      items47 = [tmp11.footerContent, ];
      const obj46 = { paddingBottom: bound };
      items47[1] = obj46;
    }
    tmp110Result8 = !flag;
    if (tmp110Result8) {
      const obj47 = { style: tmp11.footerActions, children: closure_21(onSearch, obj48) };
      obj48 = { style: tmp11.nextButton, children: closure_21(Button2, obj49) };
      obj49 = { text: intl12.string(tmp4(tmp5[32]).t.PDTjLN), disabled: memo7.length < minResult, onPress: callback3, size: "lg", variant: "primary" };
      Button2 = tmp4(tmp5[46]).Button;
      intl12 = tmp4(tmp5[32]).intl;
      tmp110Result8 = tmp110(tmp109, obj47);
    }
    items48 = [closure_21(onSearch, obj44), ];
    const obj50 = { pointerEvents: "box-none", style: items49, children: closure_21(tmp6(tmp5[50]), obj52) };
    items49 = [flag ? tmp11.centeredFan : tmp11.fan, ];
    const obj51 = { bottom: bound };
    items49[1] = obj51;
    obj52 = { games: first4, selectionEmpty: 0 === memo6.length, coverImageWidth: roundToNearestPixel2Result, selectionCount: tmp63, reduceMotion: stateFromStores, firstRun: !flag, centered: flag, onOpenSheet: tmp103 };
    items48[1] = closure_21(onSearch, obj50);
    items44[2] = closure_21(View2, obj42);
    return ref3(onSearch, obj8);
  }
  OYUipC = tmp6(tmp5[26])["+z/i45"];
};
