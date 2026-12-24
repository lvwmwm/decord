// Module ID: 15401
// Function ID: 15402
// Name: UserProfileAddGameActionSheet
// Dependencies: [32, 19, 17, 502, 11031, 8981, 21, 5398, 575, 2161, 7022, 2162, 8392, 6121, 13810, 7518, 7585, 504, 15402, 8029, 15403, 9815, 15406, 15404, 15405, 11032, 5407, 1114, 5918, 9096, 9882, 5834, 15400, 7818, 7817, 7586, 6867, 5925, 7591, 2]
// Exports: default

// Module 15401 (UserProfileAddGameActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1114 */;
import getGameMediaRefURLDefault from "getGameMediaRefURL" /* 2161 */;
import StringUtils from "StringUtils" /* 2162 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import TableRow2 from "TableRow" /* 7022 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 8029 */;
import Constants from "Constants" /* 8981 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 9096 */;
import _extends from "_extends" /* 9882 */;
import WidgetUtils from "WidgetUtils" /* 11032 */;
import GamePlatformBadgeRowDefault from "GamePlatformBadgeRow" /* 13810 */;
import openUserProfileAddGameActionSheet from "openUserProfileAddGameActionSheet" /* 15400 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import WidgetStore from "WidgetStore" /* 11031 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let map, set;

let c10;
let c9;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let tmp8;
const UnknownGameIcon = tmp8(8392);
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const View = react_native.View;
let closure_8 = Constants.TrackUserProfileEditActions;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { searchBar: obj2, list: obj3, loading: obj4, emptyState: obj5, emptyStateText: { textAlign: "center" }, gameIcon: size, gameIconBackground: obj6 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { paddingVertical: nativeDefault.space.PX_24, alignItems: "center" };
obj5 = { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_24 };
size = { width: 32, height: 32, borderRadius: nativeDefault.radii.sm };
obj6 = { backgroundColor: nativeDefault.unsafe_rawColors.NEUTRAL_36 };
let closure_11 = createStyles(obj);
let closure_12 = react.memo(function AddGameRow(option) {
  let closure_129_1;
  let end;
  let items;
  let metadata;
  let obj5;
  let platformAvailability;
  let start;
  let tmp2Result;
  let tmp7Result;
  option = option.option;
  ({ metadata, onSelect: closure_129_1 } = option);
  ({ start, end } = option);
  const tmp = closure_11();
  let icon;
  const id = option.id;
  const tmp4 = getGameMediaRefURLDefault;
  if (metadata != null) {
    icon = metadata.icon;
  }
  const tmp4Result = tmp4(id, icon, { size: 32 });
  const obj = {
    label: option.label,
    labelLineClamp: 1,
    icon: tmp7Result,
    trailing: React4(tmp2Result, { platforms: platformAvailability }),
    disabled: option.disabled,
    start,
    end,
    onPress() {
      return closure_1_1(option.id);
    }
  };
  const TableRow = TableRow2.TableRow;
  const obj2 = StringUtils;
  if (obj2.isNullOrEmpty(tmp4Result)) {
    const obj3 = { size: "sm", style: tmp.gameIcon };
    tmp7Result = tmp7(UnknownGameIcon.UnknownGameIcon, obj3);
  } else {
    const obj4 = { style: items, source: obj5 };
    items = [, ];
    ({ gameIcon: arr[0], gameIconBackground: arr[1] } = tmp);
    obj5 = { uri: tmp4Result };
    tmp7Result = tmp7(tmp2(6121), obj4);
  }
  platformAvailability = undefined;
  tmp2Result = GamePlatformBadgeRowDefault;
  if (metadata != null) {
    platformAvailability = metadata.platformAvailability;
  }
  return React4(TableRow, obj);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileAddGameActionSheet.tsx");

export default function UserProfileAddGameActionSheet(widgetType) {
  let BottomSheetTitleHeader;
  let SearchBar;
  let Text;
  let closure_3;
  let closure_4;
  let intl;
  let intl2;
  let intl3;
  let items14;
  let items15;
  let obj12;
  let obj7;
  let obj9;
  let str;
  let tmp24;
  let tmp36Result;
  widgetType = widgetType.widgetType;
  const returnFocusRef = widgetType.returnFocusRef;
  str = undefined;
  _slicedToArray = undefined;
  react = undefined;
  let closure_6;
  let onSelect;
  let ref;
  let trackEditAction;
  let callback1;
  let closure_20;
  let callback3;
  let tmp = onSelect();
  let tmp2 = returnFocusRef;
  const tmp3 = str;
  const insets = returnFocusRef(str[15])().insets;
  let obj = react;
  let tmp4 = returnFocusRef(str[16])();
  const tmp5 = _slicedToArray;
  [str, _slicedToArray] = react.useState("");
  const tmp7 = str.trim().length > 0;
  react = tmp7;
  let obj2 = widgetType(str[17]);
  let items = [closure_6];
  const stateFromStores = obj2.useStateFromStores(items, () => closure_6.getId());
  const tmp10 = returnFocusRef(str[18])(stateFromStores);
  closure_6 = tmp10;
  const items1 = [tmp10, widgetType];
  const memo = react.useMemo(() => {
    const _Set = Set;
    const found = closure_6.filter(UserProfileGameWidgetTypes.isGameWidget);
    const found1 = found.find((type) => type.type === widgetType);
    let mapped;
    if (found1 != null) {
      const games = found1.games;
      mapped = games.map((gameId) => gameId.gameId);
    }
    const _Set1 = new _Set(mapped);
    return _Set1;
  }, items1);
  let obj3 = widgetType(str[20]);
  let obj4 = { surface: widgetType(str[21]).GameSearchSurface.PROFILE_WIDGET, query: str };
  const profileSortedGames = obj3.useProfileSortedGames(obj4);
  const options = profileSortedGames.options;
  const metadataByGameId = profileSortedGames.metadataByGameId;
  const isLoading = profileSortedGames.isLoading;
  onSelect = profileSortedGames.onSelect;
  let obj5 = widgetType(str[22]);
  const suggestedGames = obj5.useSuggestedGames(widgetType);
  const gameIds = suggestedGames.gameIds;
  const onAddGame = suggestedGames.onAddGame;
  const tmp14 = returnFocusRef(str[23])(gameIds);
  let closure_14 = tmp14;
  const items2 = [options, memo, tmp14, tmp7];
  const tmp15 = returnFocusRef(str[24])(gameIds);
  const memo1 = react.useMemo(function() {
    const mapped = options.map((id) => {
      const obj = { id: id.value, label: id.label, disabled: set.has(id.value) };
      return obj;
    });
    const tmp = closure_4;
    if (tmp) {
      return mapped;
    } else {
      const found = closure_14.filter((id) => {
        const hasItem = set.has(id.id);
        let result = !hasItem;
        if (result) {
          const obj = widgetType(str[25]);
          result = obj.isGameAllowedInGameWidgets(id);
        }
        return result;
      });
      const mapped1 = found.map((id) => ({ id: id.id, label: id.name, disabled: false }));
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(mapped1.map((id) => id.id));
      const items = [];
      const arraySpreadResult = HermesBuiltin.arraySpread(items, mapped1, 0);
      HermesBuiltin.arraySpread(items, mapped.filter((id) => !set.has(id.id)), arraySpreadResult);
      return items;
    }
  }, items2);
  const items3 = [metadataByGameId, tmp14];
  const memo2 = react.useMemo(() => {
    map = new Map(metadataByGameId);
    const iter = closure_14[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let media = nextResult.media;
      let icon;
      let tmp4 = nextResult;
      set = map.set;
      let id = nextResult.id;
      if (media != null) {
        icon = media.icon;
      }
      let obj = { icon, platformAvailability: tmp4.platformAvailability };
      let result = set(id, obj);
      continue;
    }
    return map;
  }, items3);
  const items4 = [memo];
  const items5 = [gameIds.length];
  const tmp17 = tmp7 && !isLoading && 0 === memo1.length;
  const tmp8Result = widgetType(tmp3[17]);
  const tmp18 = isLoading || tmp8Result.useStateFromStores(items4, () => {
    const suggestedFetchAttempted = WidgetStore.suggestedFetchAttempted;
    let suggestedFetchIsLoading = !suggestedFetchAttempted;
    if (suggestedFetchAttempted) {
      suggestedFetchIsLoading = tmp.suggestedFetchIsLoading;
    }
    if (!suggestedFetchIsLoading) {
      suggestedFetchIsLoading = !tmp.suggestedFetchError && 0 === gameIds.length;
      const tmp2 = !tmp.suggestedFetchError && 0 === gameIds.length;
    }
    return suggestedFetchIsLoading;
  }, items5) || tmp15;
  const tmp5Result = tmp5(obj.useState(false), 2);
  const first = tmp5Result[0];
  let tmp22 = first;
  const tmp21 = tmp5Result[1];
  if (!first) {
    tmp22 = tmp7;
  }
  if (!tmp22) {
    tmp22 = tmp18;
  }
  if (!tmp22) {
    tmp21(true);
  }
  if (tmp7) {
    tmp24 = isLoading && 0 === memo1.length;
  } else {
    tmp24 = !first && tmp18;
  }
  ref = obj.useRef(false);
  const items6 = [tmp7, isLoading, memo1.length];
  const effect = obj.useEffect(() => {
    let current = !closure_4;
    if (closure_4) {
      current = isLoading;
    }
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl4.intl;
      const obj = { count: memo1.length };
      announce(intl.formatToPlainString(intl4.t.ZGVL3g, obj), "polite");
    }
  }, items6);
  const items7 = [returnFocusRef];
  const effect1 = obj.useEffect(() => () => {
    const obj = widgetType(str[28]);
    const obj2 = { ref, delay: 100 };
    return obj.setAccessibilityFocus(obj2);
  }, items7);
  const items8 = [stateFromStores, widgetType];
  trackEditAction = obj.useCallback((arg0) => {
    const trackUserProfileEditAction = UserProfileAnalyticsUtils.trackUserProfileEditAction;
    const obj = { userId: stateFromStores, widgetEdited: widgetType };
    UserProfileAnalyticsUtils;
    const merged = Object.assign(arg0);
    return trackUserProfileEditAction(obj);
  }, items8);
  const items9 = [tmp7, memo1];
  callback1 = obj.useCallback((normalizeResult) => {
    const tmp = closure_4;
    if (!tmp) {
      let length;
      if ("" !== normalizeResult.trim()) {
        const obj2 = { keys: ["label"] };
        const obj = _extends;
        length = obj.matchSorter(memo1, normalizeResult, obj2).length;
      }
      return length;
    }
    length = memo1.length;
  }, items9);
  closure_20 = obj.useRef({ query: "", getResultCount: callback1, trackEditAction });
  const items10 = [str, callback1, trackEditAction];
  const effect2 = obj.useEffect(() => {
    const obj = { query: str, getResultCount: callback1, trackEditAction };
    closure_20.current = obj;
  }, items10);
  const effect3 = obj.useEffect(() => {
    let obj = { action: options.PRESS_ADD_GAME };
    callback(obj);
    return () => {
      let query;
      const current = ref.current;
      const obj = { action: options.GAME_SEARCH_SESSION_ENDED, numCharacters: query.trim().length, numResults: current.getResultCount(current.query) };
      ({ query, trackEditAction } = current);
      trackEditAction(obj);
    };
  }, []);
  const items11 = [tmp7, trackEditAction, callback1];
  const items12 = [widgetType, onSelect, gameIds, onAddGame, trackEditAction];
  const callback2 = obj.useCallback((str) => {
    const tmp = closure_4 || "" === str.trim();
    if (!tmp) {
      const obj = { action: options.GAME_SEARCH_SESSION_STARTED, numCharacters: str.trim().length, numResults: callback1(str) };
      callback(obj);
    }
    closure_3(str);
  }, items11);
  callback3 = obj.useCallback((gameId) => {
    let obj3;
    if (!ref.current) {
      tmp.current = true;
      onSelect(gameId);
      const obj2 = { widgetType, game: obj3 };
      obj3 = { gameId };
      const obj = WidgetUtils;
      const result = obj.addPendingGameToWidget(obj2);
      if (gameIds.includes(gameId)) {
        onAddGame(gameId);
      }
      const AccessibilityAnnouncer = tmp5(5407).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = tmp5(1114).intl;
      announce(intl.string(intl4.t.q0U3DE));
      const obj4 = { action: options.GAME_ADDED, gameId };
      callback(obj4);
      const obj5 = ActionSheetActionCreatorsDefault;
      obj5.hideActionSheet(openUserProfileAddGameActionSheet.USER_PROFILE_ADD_GAME_ACTION_SHEET_KEY);
    }
  }, items12);
  const items13 = [memo1, memo2, callback3];
  const callback4 = obj.useCallback((arg0, arg1) => {
    const obj = { option: memo1[arg1], metadata: memo2.get(memo1[arg1].id), start: 0 === arg1, end: arg1 === memo1.length - 1, onSelect: callback3 };
    return React4(closure_12, obj);
  }, items13);
  const obj6 = { scrollable: true, header: metadataByGameId(BottomSheetTitleHeader, obj7), children: items14 };
  const BottomSheet = tmp8(tmp3[33]).BottomSheet;
  obj7 = { title: intl.string(widgetType(tmp3[27]).t.PYyENc) };
  BottomSheetTitleHeader = tmp8(tmp3[34]).BottomSheetTitleHeader;
  intl = tmp8(tmp3[27]).intl;
  const obj8 = { style: tmp.searchBar, children: metadataByGameId(SearchBar, obj9) };
  obj9 = { size: "md", accessibilityLabel: intl2.string(widgetType(tmp3[27]).t.uqw8wK), onChange: callback2 };
  SearchBar = tmp8(tmp3[35]).SearchBar;
  intl2 = tmp8(tmp3[27]).intl;
  items14 = [metadataByGameId(stateFromStores, obj8), ];
  const tmp35 = isLoading;
  if (tmp24) {
    const obj10 = { style: tmp.loading, children: metadataByGameId(widgetType(tmp3[36]).ActivityIndicator, { size: "large" }) };
    tmp36Result = tmp36(tmp37, obj10);
  } else if (tmp17) {
    const obj11 = { style: tmp.emptyState, children: metadataByGameId(Text, obj12) };
    obj12 = { variant: "body-md/medium", color: "text-subtle", style: tmp.emptyStateText, children: intl3.string(widgetType(tmp3[27]).t.jkk7t9) };
    Text = tmp8(tmp3[37]).Text;
    intl3 = tmp8(tmp3[27]).intl;
    tmp36Result = tmp36(tmp37, obj11);
  } else {
    const obj13 = { style: tmp.list, inActionSheet: true, keyboardShouldPersistTaps: "handled", sections: items15, itemSize: tmp4, estimatedListSize: "windowSize", renderItem: callback4, insetEnd: tmp2(tmp3[8]).space.PX_16 + insets.bottom };
    items15 = [memo1.length];
    const tmp2Result = tmp2(tmp3[38]);
    tmp36Result = tmp36(tmp2Result, obj13);
  }
  items14[1] = tmp36Result;
  return tmp35(BottomSheet, obj6);
};
