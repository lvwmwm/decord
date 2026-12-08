// Module ID: 20291
// Function ID: 20292
// Name: InterestPickerFlow
// Dependencies: [32, 19, 1071, 21, 20287, 20292, 18489, 18486, 1258, 20294, 18491, 1113, 2684, 2]
// Exports: default

// Module 20291 (InterestPickerFlow)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import InterestPickerCatalogs from "InterestPickerCatalogs" /* 18486 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickerFlow.tsx");

export default function InterestPickerFlow(onComplete) {
  let arm;
  let discoverEnabled;
  let intl;
  let obj5;
  let string;
  let tmp17Result;
  let tmp23;
  ({ arm, discoverEnabled } = onComplete);
  onComplete = onComplete.onComplete;
  let getPicks;
  let first;
  arm = undefined;
  let memo;
  let tmp = discoverEnabled;
  const tmp2 = getPicks;
  const catalog = onComplete.catalog;
  let obj = discoverEnabled(getPicks[4]);
  const interestPickerPicks = obj.useInterestPickerPicks();
  getPicks = interestPickerPicks.getPicks;
  const setPicks = interestPickerPicks.setPicks;
  let tmp4 = setPicks(first.useState("picker"), 2);
  first = tmp4[0];
  let closure_5 = tmp4[1];
  const first1 = setPicks(first.useState(discoverEnabled(getPicks[5]).createInterestGuildsResource), 1)[0];
  const ref = first.useRef(false);
  const ref2 = first.useRef(0);
  const ref3 = first.useRef(0);
  const callback = first.useCallback((arg0) => {
    ref2.current = Math.max(ref2.current, arg0);
  }, []);
  const callback1 = first.useCallback((arg0) => {
    ref3.current = Math.max(ref3.current, arg0);
  }, []);
  const callback2 = first.useCallback(() => ref3.current, []);
  const ref4 = first.useRef(0);
  if (discoverEnabled) {
    arm = tmp(tmp2[6]).DISCOVER_PICKER_ARM;
  }
  let items = [arm];
  memo = obj2.useMemo(() => {
    const obj = { arm, catalog_version: InterestPickerCatalogs.INTEREST_PICKER_CATALOG_VERSION };
    return obj;
  }, items);
  let items1 = [first, memo];
  const effect = obj2.useEffect(() => {
    if ("picker" === first) {
      const _Date = Date;
      ref4.current = Date.now();
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.WATERWHEELS_INTEREST_PICKER_EXPOSURE, memo);
    }
  }, items1);
  const items2 = [first1];
  const effect1 = obj2.useEffect(() => () => first1.dispose(), items2);
  if ("guilds" === first) {
    const obj3 = {
      analyticsContext: memo,
      onRowSeen: callback1,
      getMaxRowSeen: callback2,
      gameIds: getPicks(),
      resource: first1,
      onBack() {
          return closure_5("picker");
        },
      onComplete() {
          const tmp = getPicks();
          if (!ref.current) {
            tmp3.current = true;
            const tmp4 = 0 === tmp2;
            setPicks(tmp);
            first1.dispose();
            onComplete(tmp, tmp4);
          }
        }
    };
    const tmp16 = onComplete(tmp2[9]);
    tmp17Result = first1(tmp16, obj3);
  } else {
    const obj4 = {
      catalog,
      performanceContext: obj5,
      onRowSeen: callback,
      title: intl.string(onComplete(tmp2[12])["5MUKTF"]),
      subtitle: string(discoverEnabled ? tmp23.JHGKEA : tmp23.g99NWl),
      minSelection: 1,
      initialSelection: getPicks(),
      onGameToggle(game_id, grid_position, selected) {
          const obj = { game_id, grid_position, selected };
          const track = AnalyticsUtilsDefault.track;
          const WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE = AnalyticEvents.WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE;
          AnalyticsUtilsDefault;
          const merged = Object.assign(memo);
          return track(WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj);
        },
      onSearch(arg0) {
          let query;
          let resultCount;
          ({ query, resultCount } = arg0);
          const obj = { query, query_length: query.length, result_count: resultCount, no_results: 0 === resultCount };
          const track = AnalyticsUtilsDefault.track;
          const WATERWHEELS_INTEREST_PICKER_SEARCH = AnalyticEvents.WATERWHEELS_INTEREST_PICKER_SEARCH;
          AnalyticsUtilsDefault;
          const merged = Object.assign(memo);
          return track(WATERWHEELS_INTEREST_PICKER_SEARCH, obj);
        },
      onContinue(pick_ids) {
          const obj = { max_row_seen: ref2.current, pick_count: pick_ids.length, pick_ids, duration_ms: Math.max(0, Date.now() - ref4.current) };
          const track = AnalyticsUtilsDefault.track;
          const WATERWHEELS_INTEREST_PICKER_CONTINUE = AnalyticEvents.WATERWHEELS_INTEREST_PICKER_CONTINUE;
          AnalyticsUtilsDefault;
          const merged = Object.assign(memo);
          track(WATERWHEELS_INTEREST_PICKER_CONTINUE, obj);
          const tmp4 = discoverEnabled;
          if (tmp4) {
            if (!ref.current) {
              tmp11.current = true;
              setPicks(pick_ids);
              first1.dispose();
              onComplete(pick_ids, false);
            }
          } else {
            setPicks(pick_ids);
            first1.setPicks(pick_ids);
            closure_5("guilds");
          }
        },
      onSkip() {
          const items = [];
          const obj = { max_row_seen: ref2.current, pick_count: items.length, pick_ids: items, duration_ms: Math.max(0, Date.now() - ref4.current) };
          const track = AnalyticsUtilsDefault.track;
          const WATERWHEELS_INTEREST_PICKER_SKIP = AnalyticEvents.WATERWHEELS_INTEREST_PICKER_SKIP;
          AnalyticsUtilsDefault;
          const merged = Object.assign(memo);
          track(WATERWHEELS_INTEREST_PICKER_SKIP, obj);
          const items1 = [];
          if (discoverEnabled) {
            if (!ref.current) {
              tmp10.current = true;
              setPicks(items1);
              first1.dispose();
              onComplete(items1, true);
            }
          } else {
            setPicks(items1);
            const popular = first1.loadPopular();
            closure_5("guilds");
          }
        }
    };
    obj5 = { surface: "onboarding" };
    const tmp19 = onComplete(tmp2[10]);
    let merged = Object.assign(memo);
    intl = tmp(tmp2[11]).intl;
    const intl2 = tmp(tmp2[11]).intl;
    string = intl2.string;
    tmp23 = onComplete(tmp2[12]);
    tmp17Result = first1(tmp19, obj4);
  }
  return tmp17Result;
};
