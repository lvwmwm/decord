// Module ID: 14294
// Function ID: 14295
// Name: SearchableDestinationList
// Dependencies: [32, 19, 17, 1071, 9224, 21, 5398, 575, 14295, 7573, 9225, 9227, 10019, 1258, 7585, 5963, 13547, 6884, 551, 5407, 1114, 10816, 12428, 10819, 7586, 2]
// Exports: default

// Module 14294 (SearchableDestinationList)
import debounceDefault from "debounce" /* 551 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import RunAfterInteractionsUtils from "RunAfterInteractionsUtils" /* 7573 */;
import UserRowConstants from "UserRowConstants" /* 9224 */;
import formatResults from "formatResults" /* 9225 */;
import _mod9227 from "module_9227" /* 9227 */;
import UserSearchUtils from "UserSearchUtils" /* 10019 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13547 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let results;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let unpackModuleId;
({ View: hasOwnProperty, Keyboard: metroRequire } = react_native);
const NOOP = Constants.NOOP;
const UserRowModes = UserRowConstants.UserRowModes;
({ jsx: c9, Fragment: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { searchBarContainer: obj2, noResults: obj3 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let closure_12 = createStyles(obj);
const result = size.fileFinishedImporting("modules/share/native/SearchableDestinationList.tsx");

export default function SearchableDestinationList(getRowIsUnavailable) {
  let SearchBar;
  let channelFilter;
  let defaultNoResultsFound;
  let disableGradient;
  let disableSelection;
  let disabledDestinations;
  let initialSelectedDestinations;
  let intl;
  let intl2;
  let isSearching;
  let obj10;
  let obj7;
  let originDestination;
  let selectedDestinations;
  let tmp25Result;
  let tmp34Result;
  let tmp38;
  let tmp39;
  let updateSearchText;
  ({ initialSelectedDestinations, disabledDestinations } = getRowIsUnavailable);
  getRowIsUnavailable = getRowIsUnavailable.getRowIsUnavailable;
  const onSelectedDestinationChange = getRowIsUnavailable.onSelectedDestinationChange;
  const onSearchTextChange = getRowIsUnavailable.onSearchTextChange;
  let NONE = getRowIsUnavailable.rowMode;
  ({ originDestination, channelFilter } = getRowIsUnavailable);
  if (NONE === undefined) {
    let tmp = selectedDestinations;
    NONE = selectedDestinations.NONE;
  }
  let PX_8 = getRowIsUnavailable.insetStart;
  if (PX_8 === undefined) {
    let tmp2 = getRowIsUnavailable;
    const tmp3 = onSelectedDestinationChange;
    PX_8 = getRowIsUnavailable(onSelectedDestinationChange[7]).space.PX_8;
  }
  let PX_12 = getRowIsUnavailable.insetEnd;
  if (PX_12 === undefined) {
    let tmp5 = onSelectedDestinationChange;
    PX_12 = getRowIsUnavailable(onSelectedDestinationChange[7]).space.PX_12;
  }
  let flag = getRowIsUnavailable.autoFocusSearch;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = getRowIsUnavailable.hideSearchOnDefaultNoResults;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ defaultNoResultsFound, disableGradient, disableSelection } = getRowIsUnavailable);
  const disableLongPress = getRowIsUnavailable.disableLongPress;
  selectedDestinations = undefined;
  let closure_9;
  results = undefined;
  updateSearchText = undefined;
  let ref;
  let str;
  let closure_14;
  let ref2;
  let closure_16;
  let onChange;
  let memo1;
  let memo2;
  let callback2;
  let callback3;
  let callback4;
  let ref1;
  let closure_24;
  let scaledTextLineHeight;
  let closure_26;
  let closure_27;
  const disableStickySections = getRowIsUnavailable.disableStickySections;
  let tmp6 = ref();
  let obj = NONE;
  ref = NONE.useRef(null);
  const useState = NONE.useState;
  if (initialSelectedDestinations == null) {
    initialSelectedDestinations = [];
  }
  const tmp8 = onSearchTextChange(useState(initialSelectedDestinations), 2);
  selectedDestinations = tmp8[0];
  closure_9 = tmp8[1];
  let obj2 = disabledDestinations(onSelectedDestinationChange[8]);
  const shareSearchResults = obj2.useShareSearchResults({ selectedDestinations, originDestination, channelFilter, includeMissingDMs: true });
  results = shareSearchResults.results;
  ({ isSearching, updateSearchText } = shareSearchResults);
  ref = obj.useRef("");
  const tmp13 = onSearchTextChange(obj.useState(""), 2);
  str = tmp13[0];
  closure_14 = tmp13[1];
  ref2 = obj.useRef(null);
  closure_16 = obj.useRef(null);
  const effect = obj.useEffect(() => () => {
    const current = ref.current;
    if (current != null) {
      current.cancel();
    }
  }, []);
  let items = [onSearchTextChange, updateSearchText];
  onChange = obj.useCallback((current) => {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    if (current !== ref.current) {
      ref.current = current;
      if (flag) {
        current = ref.current;
        if (current != null) {
          current.setText(current);
        }
      }
      updateSearchText(current);
      if (onSearchTextChange != null) {
        onSearchTextChange(current);
      }
      closure_14(current);
      ref2.current = null;
      const obj = RunAfterInteractionsUtils;
      closure_16.current = obj.runAfterInteractions(() => {
        const current = ref.current;
        if (current != null) {
          current.scrollToTop(false);
        }
      });
    }
  }, items);
  let items1 = [selectedDestinations, onSelectedDestinationChange, onChange];
  const effect1 = obj.useEffect(() => {
    onSelectedDestinationChange(first);
    const timerId = setTimeout(() => {
      disableLongPress.dismiss();
    }, 0);
    const timerId1 = setTimeout(() => {
      onChange("", true);
    }, 50);
  }, items1);
  const items2 = [results.length];
  const memo = obj.useMemo(() => {
    const items = [results.length];
    return items;
  }, items2);
  const items3 = [disabledDestinations];
  const callback1 = obj.useCallback(() => ({ type: "section", props: { hideTitle: true } }), []);
  memo1 = obj.useMemo(() => {
    let mapped;
    const arr = disabledDestinations;
    if (disabledDestinations != null) {
      mapped = arr.map(formatResults.destinationKey);
    }
    if (mapped == null) {
      mapped = [];
    }
    return mapped;
  }, items3);
  const items4 = [selectedDestinations];
  memo2 = obj.useMemo(() => {
    let mapped;
    const arr = first;
    if (first != null) {
      mapped = arr.map(formatResults.destinationKey);
    }
    if (mapped == null) {
      mapped = [];
    }
    return mapped;
  }, items4);
  const items5 = [disableSelection];
  callback2 = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    closure_9((arr) => {
      let items1;
      const findIndexResult = arr.findIndex((id) => id.id === id.id);
      if (-1 === findIndexResult) {
        const tmp7 = disableSelection;
        if (tmp7) {
          return arr;
        } else {
          const items = [id];
          HermesBuiltin.arraySpread(items, arr, 1);
          items1 = items;
        }
      } else {
        items1 = [];
        HermesBuiltin.arraySpread(items1, arr, 0);
        items1.splice(findIndexResult, 1);
      }
      return items1;
    });
  }, items5);
  const items6 = [callback2];
  callback3 = obj.useCallback((id) => {
    const obj = { type: "user", id: id.id };
    return callback2(obj);
  }, items6);
  const items7 = [callback2];
  callback4 = obj.useCallback((id) => {
    const obj = { type: "channel", id: id.id };
    return callback2(obj);
  }, items7);
  const items8 = [results, getRowIsUnavailable, memo2, memo1, disableSelection, disableLongPress, NONE, callback3, callback4];
  const callback5 = obj.useCallback((arg0, arg1) => {
    let label;
    let obj3;
    let obj4;
    let obj5;
    let record;
    let tmp15;
    let tmp2Result5;
    let type;
    ({ type, record } = results[arg1]);
    const arr = results;
    if (type !== _mod9227.AutocompleterResultTypes.HEADER) {
      const destinationKey = formatResults.destinationKey;
      formatResults;
      const tmp2Result4 = formatResults;
      const destinationKeyResult = destinationKey(tmp2Result4.getDestinationIdFromResult(results[arg1]));
      let tmp7;
      if (getRowIsUnavailable != null) {
        tmp7 = getRowIsUnavailable(record);
      }
      const hasItem = memo2.includes(destinationKeyResult);
      let tmp12 = disableSelection;
      const hasItem1 = memo1.includes(destinationKeyResult);
      if (disableSelection) {
        tmp12 = !hasItem;
      }
      if (!tmp12) {
        tmp12 = hasItem1;
      }
      if (!tmp12) {
        tmp12 = null != tmp7;
      }
      const obj = { disabled: tmp12, selected: hasItem, mode: NONE, subLabel: label, subLabelLineClamp: tmp15, start: 0 === arg1, end: arg1 === arr.length - 1 };
      if (null != tmp7) {
        NONE = UserRowModes.NONE;
      }
      label = undefined;
      if (tmp7 != null) {
        label = tmp7.label;
      }
      tmp15 = undefined;
      if (null != tmp7) {
        let num = tmp7.lineClamp;
        if (num == null) {
          num = 1;
        }
        tmp15 = num;
      }
      let tmp17;
      if (disableLongPress) {
        tmp17 = { onLongPress: NOOP };
        const obj2 = { onLongPress: NOOP };
      }
      const merged = Object.assign(tmp17);
      if (_mod9227.AutocompleterResultTypes.USER === type) {
        const element = { type: "user", props: obj3 };
        obj3 = { user: record, type: tmp2Result5.getRelationshipType(record.id), onPress: callback3 };
        const merged1 = Object.assign(obj);
        tmp2Result5 = UserSearchUtils;
        return element;
      } else if (_mod9227.AutocompleterResultTypes.GROUP_DM === type) {
        const element1 = { type: "gdm", props: obj4 };
        obj4 = { channel: record, onPress: callback4 };
        const merged2 = Object.assign(obj);
        return element1;
      } else {
        if (_mod9227.AutocompleterResultTypes.TEXT_CHANNEL !== type) {
          if (_mod9227.AutocompleterResultTypes.VOICE_CHANNEL !== type) {
            const tmp2Result6 = GlobalUtils;
            return tmp2Result6.assertNever(type);
          }
        }
        const element2 = { type: "channel", props: obj5 };
        obj5 = { channel: record, onPress: callback4 };
        const merged3 = Object.assign(obj);
        return element2;
      }
    }
  }, items8);
  ref1 = obj.useRef(null);
  const tmp26 = getRowIsUnavailable(onSelectedDestinationChange[14])();
  closure_24 = tmp26;
  let obj4 = disabledDestinations(onSelectedDestinationChange[15]);
  scaledTextLineHeight = obj4.useScaledTextLineHeight("body-xs/medium");
  const items9 = [results, getRowIsUnavailable, tmp26, scaledTextLineHeight];
  const callback6 = obj.useCallback((arg0, arg1) => {
    let record;
    let type;
    ({ type, record } = results[arg1]);
    let tmp2;
    if (type !== _mod9227.AutocompleterResultTypes.HEADER) {
      let lineClamp;
      if (getRowIsUnavailable != null) {
        const tmp5 = getRowIsUnavailable(record);
        if (tmp5 != null) {
          lineClamp = tmp5.lineClamp;
        }
      }
      tmp2 = lineClamp;
    }
    if (null != tmp2) {
      let tmp6;
      if (tmp2 > 1) {
        tmp6 = roundToNearestPixelDefault(closure_24 + (tmp2 - 1) * scaledTextLineHeight);
      }
      return tmp6;
    }
    tmp6 = closure_24;
  }, items9);
  const someResult = memo.some((item) => item > 0);
  const tmp30 = str.trim().length > 0;
  const tmp31 = getRowIsUnavailable(onSelectedDestinationChange[17])(() => debounceDefault((current) => {
    ref2.current = current;
    const AccessibilityAnnouncer = disabledDestinations(onSelectedDestinationChange[19]).AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = disabledDestinations(onSelectedDestinationChange[20]).intl;
    announce(intl.string(disabledDestinations(onSelectedDestinationChange[20]).t.V6nAfF), "polite");
  }, 1000));
  closure_26 = tmp31;
  closure_27 = tmp32;
  const items10 = [tmp31, !isSearching && tmp30 && !someResult, str];
  const effect2 = obj.useEffect(() => {
    const tmp = closure_27;
    if (tmp) {
      if (ref2.current !== str) {
        closure_26(tmp3);
        return () => closure_1_26.cancel();
      }
    }
  }, items10);
  if (someResult) {
    let obj3 = { ref: ref1, sections: memo, getItemProps: callback5, getSectionProps: callback1, getItemSize: tmp39, insetStart: PX_8, insetEnd: PX_12, disableStickySections };
    tmp39 = undefined;
    const UsersFastList = tmp10(tmp11[21]).UsersFastList;
    if (null != getRowIsUnavailable) {
      tmp39 = callback6;
    }
    tmp34Result = tmp34(UsersFastList, obj3);
    tmp38 = tmp34;
  } else {
    if (!tmp30) {
      let obj5;
      if (null != defaultNoResultsFound) {
        obj5 = { style: tmp6.noResults, children: defaultNoResultsFound };
      }
      tmp34Result = tmp34(tmp35, obj5);
      tmp38 = tmp34;
    }
    const obj6 = { style: tmp6.noResults, children: closure_9(tmp25Result, obj7) };
    obj7 = { title: intl.string(disabledDestinations(onSelectedDestinationChange[20]).t.V6nAfF) };
    tmp25Result = getRowIsUnavailable(onSelectedDestinationChange[22]);
    intl = tmp10(tmp11[20]).intl;
    obj5 = obj6;
  }
  let tmp38Result = !disableGradient;
  const tmp40 = updateSearchText;
  const tmp41 = results;
  if (!disableGradient) {
    tmp38Result = tmp38(tmp25(tmp11[23]), { absolute: true });
  }
  const items11 = [tmp38Result, , ];
  if (flag2) {
    let tmp38Result2;
    if (!someResult) {
      tmp38Result2 = null;
    }
    const obj8 = { children: items11 };
    items11[1] = tmp38Result2;
    items11[2] = tmp34Result;
    return tmp40(tmp41, obj8);
  }
  const obj9 = { style: tmp6.searchBarContainer, children: tmp38(SearchBar, obj10) };
  obj10 = { ref, size: "md", onChange, autoFocus: flag, accessibilityLabel: intl2.string(disabledDestinations(onSelectedDestinationChange[20]).t.CaEER6) };
  SearchBar = tmp10(tmp11[24]).SearchBar;
  const tmp44 = disableSelection;
  if (flag) {
    flag = someResult;
  }
  intl2 = tmp10(tmp11[20]).intl;
  tmp38Result2 = tmp38(tmp44, obj9);
};
