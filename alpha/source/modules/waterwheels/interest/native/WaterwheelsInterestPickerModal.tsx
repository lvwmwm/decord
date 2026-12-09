// Module ID: 18509
// Function ID: 18510
// Name: WaterwheelsInterestPickerModal
// Dependencies: [32, 19, 17, 8934, 5236, 8947, 18501, 18508, 1071, 21, 5204, 18510, 18511, 8944, 18503, 8946, 8943, 5772, 18512, 1258, 18514, 18515, 18516, 1113, 2685, 2]

// Module 18509 (WaterwheelsInterestPickerModal)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 8946 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18501 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18503 */;
import WaterwheelsInterestPickerModalConstants from "WaterwheelsInterestPickerModalConstants" /* 18508 */;
import InterestPickerCatalogs from "InterestPickerCatalogs" /* 18511 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18512 */;
import InterestPickerPerformance from "InterestPickerPerformance" /* 18514 */;
import InterestPickerCompletion from "InterestPickerCompletion" /* 18515 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ICYMIStore from "ICYMIStore" /* 8934 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5236 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8947 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let set;

let ModalAnimation;
let closure_12;
let unpackModuleId;
class WaterwheelsInterestPickerModal {
  constructor(edit) {
    let intl;
    let intl2;
    let obj5;
    let obj6;
    let tmp17;
    let flag = edit.edit;
    if (flag === undefined) {
      flag = false;
    }
    let first;
    let first1;
    let memo;
    let obj3;
    function completePicker(arg0, arg1) {
      if (!ref.current) {
        const obj = InterestPickerCompletion;
        const interestPickerCompletion = obj.getInterestPickerCompletion(arg0, arg1);
        const picks = interestPickerCompletion.picks;
        if (!flag) {
          const obj2 = { max_row_seen: ref3.current, pick_count: tmp6, pick_ids: tmp7, duration_ms: Math.max(0, Date.now() - ref2.current) };
          const track = AnalyticsUtilsDefault.track;
          AnalyticsUtilsDefault;
          const tmp12 = arg1 ? unpackModuleId.WATERWHEELS_INTEREST_PICKER_SKIP : unpackModuleId.WATERWHEELS_INTEREST_PICKER_CONTINUE;
          const merged = Object.assign(obj3);
          const _Math = Math;
          const _Date = Date;
          track(tmp12, obj2);
        }
        callback(picks);
      }
    }
    let tmp2 = flag;
    let tmp = closure_15();
    let obj = flag(first[11]);
    const interestPickerGameList = obj.useInterestPickerGameList(WaterwheelsInterestPickerModal_str);
    let num = 1;
    first = first1(memo.useState(() => ref3.getPicks()), 1)[0];
    first1 = first1(memo.useState(() => flag ? first : []), 1)[0];
    let items = [interestPickerGameList, flag, first1];
    memo = memo.useMemo(function() {
      if (null == interestPickerGameList) {
        return null;
      } else {
        const obj = InterestPickerCatalogs;
        const interestPickerCatalog = obj.getInterestPickerCatalog(tmp);
        if (null == interestPickerCatalog) {
          return null;
        } else {
          const tmp17 = flag;
          if (tmp17) {
            const _Array = Array;
            const _Set = Set;
            const self = this;
            const self2 = this;
            set = new Set(first1);
            const fromResult = from(set);
            const _Set2 = Set;
            const self3 = this;
            const self4 = this;
            const set1 = new Set(fromResult);
            const items = [];
            const arraySpreadResult = HermesBuiltin.arraySpread(items, fromResult, 0);
            HermesBuiltin.arraySpread(items, interestPickerCatalog.filter((item) => !set1.has(item)), arraySpreadResult);
            const _Math = Math;
            return items.slice(0, Math.max(fromResult.length, items.length - items.length % GRID_COLUMNS));
          } else {
            return interestPickerCatalog;
          }
        }
      }
    }, items);
    let obj2 = flag(first[13]);
    const waterwheelsDiscoverEnabled = obj2.useWaterwheelsDiscoverEnabled(WaterwheelsInterestPickerModal_str);
    const ref = memo.useRef(false);
    const ref2 = memo.useRef(0);
    const ref3 = memo.useRef(0);
    const items1 = [first];
    const callback = memo.useCallback(function(items) {
      if (!ref.current) {
        tmp.current = true;
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(first);
        const _Set2 = Set;
        const self4 = this;
        const self3 = this;
        let someResult = set.size !== new Set(items).size;
        const set1 = new Set(items);
        if (!someResult) {
          items = [];
          HermesBuiltin.arraySpread(items, tmp9, 0);
          someResult = items.some((item) => !set.has(item));
        }
        const obj = InterestPickerActionCreators;
        const result = obj.setInterestPickerPicks(items);
        const discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
        if (someResult) {
          obj3 = ICYMIActionCreatorsDefault;
          const dehydrated = obj3.fetchDehydrated({ isDiscoverPickerCommit: true, clearDiscoverSnapshot: true });
        } else {
          let tmp19 = "idle" === discoverSnapshot.status;
          if (!tmp19) {
            let tmp20 = "success" === discoverSnapshot.status;
            if (tmp20) {
              let tmp22 = null == discoverSnapshot.loadedAt;
              if (!tmp22) {
                const _Date = Date;
                const diff = Date.now() - discoverSnapshot.loadedAt;
                tmp22 = diff >= tmp14(8943).DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              tmp20 = tmp22;
            }
            tmp19 = tmp20;
          }
          if (tmp19) {
            const obj2 = ICYMIActionCreatorsDefault;
            const dehydrated1 = obj2.fetchDehydrated();
          }
        }
        const obj4 = ModalActionCreatorsDefault;
        obj4.popWithKey(closure_10);
        if (SelectedGuildStore.getGuildId() !== authStore2) {
          const tmp14Result = WaterwheelsDiscoverNavigation;
          const waterwheelsDiscover = tmp14Result.selectWaterwheelsDiscover();
        }
      }
    }, items1);
    const items2 = [interestPickerGameList, waterwheelsDiscoverEnabled, flag];
    const effect = memo.useEffect(() => {
      const tmp = !flag && null != interestPickerGameList && waterwheelsDiscoverEnabled;
      if (tmp) {
        const _Date = Date;
        ref2.current = Date.now();
        const obj = { arm: InterestPickerPerformance.DISCOVER_PICKER_ARM, catalog_version: InterestPickerCatalogs.INTEREST_PICKER_CATALOG_VERSION };
        const track = AnalyticsUtilsDefault.track;
        const WATERWHEELS_INTEREST_PICKER_EXPOSURE = unpackModuleId.WATERWHEELS_INTEREST_PICKER_EXPOSURE;
        AnalyticsUtilsDefault;
        track(WATERWHEELS_INTEREST_PICKER_EXPOSURE, obj);
      }
    }, items2);
    const effect1 = memo.useEffect(() => {
      let obj = flag(first[14]);
      const result = obj.setInterestPickerOpen(true);
      return () => {
        const obj = flag(first[14]);
        return obj.setInterestPickerOpen(false);
      };
    }, []);
    const items3 = [waterwheelsDiscoverEnabled];
    const effect2 = memo.useEffect(() => {
      const current = waterwheelsDiscoverEnabled || ref.current;
      if (!current) {
        const obj = ModalActionCreatorsDefault;
        obj.popWithKey(closure_10);
      }
    }, items3);
    const items4 = [memo, callback, waterwheelsDiscoverEnabled, flag];
    const effect3 = memo.useEffect(() => {
      const tmp = null == memo && waterwheelsDiscoverEnabled;
      if (tmp) {
        const tmp2 = flag;
        if (tmp2) {
          const obj = ModalActionCreatorsDefault;
          obj.popWithKey(closure_10);
        } else {
          callback([]);
        }
      }
    }, items4);
    if (null != memo) {
      if (null != interestPickerGameList) {
        if (waterwheelsDiscoverEnabled) {
          obj3 = { arm: tmp2(tmp3[20]).DISCOVER_PICKER_ARM, catalog_version: tmp2(tmp3[12]).INTEREST_PICKER_CATALOG_VERSION };
          const tmp14 = jsx;
          let obj4 = { style: tmp.screen, children: tmp14(tmp17, obj5) };
          obj5 = {
            catalog: memo,
            performanceContext: obj6,
            title: intl.string(interestPickerGameList(first[24])["5MUKTF"]),
            subtitle: intl2.string(interestPickerGameList(first[24]).JHGKEA),
            minSelection: num,
            initialSelection: first1,
            allowEmptySelection: flag,
            onRowSeen(arg0) {
                    ref3.current = Math.max(ref3.current, arg0);
                  },
            onGameToggle(game_id, grid_position, selected) {
                    const tmp = flag;
                    if (!tmp) {
                      const obj = { game_id, grid_position, selected };
                      const track = AnalyticsUtilsDefault.track;
                      const WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE = unpackModuleId.WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE;
                      AnalyticsUtilsDefault;
                      const merged = Object.assign(obj3);
                      track(WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj);
                    }
                  },
            onSearch(arg0) {
                    let query;
                    let resultCount;
                    ({ query, resultCount } = arg0);
                    const tmp = flag;
                    if (!tmp) {
                      const obj = { query, query_length: query.length, result_count: resultCount, no_results: 0 === resultCount };
                      const track = AnalyticsUtilsDefault.track;
                      const WATERWHEELS_INTEREST_PICKER_SEARCH = unpackModuleId.WATERWHEELS_INTEREST_PICKER_SEARCH;
                      AnalyticsUtilsDefault;
                      const merged = Object.assign(obj3);
                      track(WATERWHEELS_INTEREST_PICKER_SEARCH, obj);
                    }
                  },
            onContinue(arg0) {
                    completePicker(arg0, false);
                  },
            onSkip(arg0) {
                    const tmp = flag;
                    if (tmp) {
                      const obj = ModalActionCreatorsDefault;
                      obj.popWithKey(closure_10);
                    } else {
                      completePicker(arg0, true);
                    }
                  }
          };
          obj6 = { surface: "modal" };
          let tmp19 = obj3;
          tmp17 = interestPickerGameList(tmp3[22]);
          let merged = Object.assign(obj3);
          intl = tmp2(tmp3[23]).intl;
          intl2 = tmp2(tmp3[23]).intl;
          const tmp15 = waterwheelsDiscoverEnabled;
          if (flag) {
            num = 0;
          }
          return tmp14(tmp15, obj4);
        }
      }
    }
    return null;
  }
}
const View = react_native.View;
const GRID_COLUMNS = InterestGamePickerConstants.GRID_COLUMNS;
let closure_10 = WaterwheelsInterestPickerModalConstants.WATERWHEELS_INTEREST_PICKER_MODAL_KEY;
({ AnalyticEvents: unpackModuleId, WATERWHEELS: closure_12, ModalAnimation } = Constants);
const jsx = Fragment.jsx;
const WaterwheelsInterestPickerModal_str = "WaterwheelsInterestPickerModal";
let closure_15 = createStyles.createStyles({ screen: { flex: 1 } });
WaterwheelsInterestPickerModal.modalConfig = { animation: ModalAnimation.SLIDE_IN_OUT };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/WaterwheelsInterestPickerModal.tsx");

export default WaterwheelsInterestPickerModal;
