// Module ID: 18428
// Function ID: 18429
// Name: WaterwheelsInterestPickerModal
// Dependencies: [32, 19, 17, 8909, 5219, 8922, 18419, 18427, 1071, 21, 5186, 1506, 18429, 18430, 8919, 18421, 8921, 8918, 5754, 18431, 1258, 18433, 18434, 18435, 1113, 2682, 2]

// Module 18428 (WaterwheelsInterestPickerModal)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import ICYMIActionCreatorsDefault from "ICYMIActionCreators" /* 8921 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18419 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18421 */;
import WaterwheelsInterestPickerModalConstants from "WaterwheelsInterestPickerModalConstants" /* 18427 */;
import InterestPickerCatalogs from "InterestPickerCatalogs" /* 18430 */;
import WaterwheelsDiscoverNavigation from "WaterwheelsDiscoverNavigation" /* 18431 */;
import InterestPickerPerformance from "InterestPickerPerformance" /* 18433 */;
import InterestPickerCompletion from "InterestPickerCompletion" /* 18434 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ICYMIStore from "ICYMIStore" /* 8909 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5219 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8922 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let navigation, set;

let ModalAnimation;
let closure_12;
let unpackModuleId;
class WaterwheelsInterestPickerModal {
  constructor(edit) {
    let intl;
    let intl2;
    let obj6;
    let obj7;
    let tmp19;
    let flag = edit.edit;
    if (flag === undefined) {
      flag = false;
    }
    let interestPickerGameList;
    let first;
    let first1;
    let obj4;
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
          const merged = Object.assign(obj4);
          const _Math = Math;
          const _Date = Date;
          track(tmp12, obj2);
        }
        callback(picks);
      }
    }
    let tmp2 = flag;
    let tmp = closure_15();
    let obj = flag(interestPickerGameList[11]);
    navigation = obj.useNavigation();
    let obj2 = flag(interestPickerGameList[12]);
    interestPickerGameList = obj2.useInterestPickerGameList(WaterwheelsInterestPickerModal_str);
    let num = 1;
    first = first(first1.useState(() => ref2.getPicks()), 1)[0];
    first1 = first(first1.useState(() => flag ? first : []), 1)[0];
    let items = [interestPickerGameList, flag, first1];
    const memo = first1.useMemo(function() {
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
    let obj3 = flag(interestPickerGameList[14]);
    const waterwheelsDiscoverEnabled = obj3.useWaterwheelsDiscoverEnabled(WaterwheelsInterestPickerModal_str);
    const ref = first1.useRef(false);
    const ref2 = first1.useRef(0);
    const ref3 = first1.useRef(0);
    const items1 = [first];
    const callback = first1.useCallback(function(items) {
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
        const obj2 = InterestPickerActionCreators;
        const result1 = obj2.markInterestPickerSeen();
        const discoverSnapshot = ICYMIStore.getDiscoverSnapshot();
        if (someResult) {
          obj4 = ICYMIActionCreatorsDefault;
          const dehydrated = obj4.fetchDehydrated({ isDiscoverPickerCommit: true, clearDiscoverSnapshot: true });
        } else {
          let tmp20 = "idle" === discoverSnapshot.status;
          if (!tmp20) {
            let tmp21 = "success" === discoverSnapshot.status;
            if (tmp21) {
              let tmp23 = null == discoverSnapshot.loadedAt;
              if (!tmp23) {
                const _Date = Date;
                const diff = Date.now() - discoverSnapshot.loadedAt;
                tmp23 = diff >= tmp14(8918).DISCOVER_SNAPSHOT_MAX_AGE_MS;
              }
              tmp21 = tmp23;
            }
            tmp20 = tmp21;
          }
          if (tmp20) {
            const obj3 = ICYMIActionCreatorsDefault;
            const dehydrated1 = obj3.fetchDehydrated();
          }
        }
        const obj5 = ModalActionCreatorsDefault;
        obj5.popWithKey(closure_10);
        if (SelectedGuildStore.getGuildId() !== authStore2) {
          const tmp14Result = WaterwheelsDiscoverNavigation;
          const waterwheelsDiscover = tmp14Result.selectWaterwheelsDiscover();
        }
      }
    }, items1);
    const items2 = [interestPickerGameList, waterwheelsDiscoverEnabled, flag];
    const effect = first1.useEffect(() => {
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
    const effect1 = first1.useEffect(() => {
      let obj = flag(interestPickerGameList[15]);
      const result = obj.setInterestPickerOpen(true);
      return () => {
        const obj = flag(interestPickerGameList[15]);
        return obj.setInterestPickerOpen(false);
      };
    }, []);
    const items3 = [flag, navigation];
    const effect2 = first1.useEffect(() => navigation.addListener("beforeRemove", () => {
      let current = closure_1_0 || ref.current;
      if (!current) {
        const obj = flag(interestPickerGameList[14]);
        current = !obj.getWaterwheelsDiscoverEnabled(WaterwheelsInterestPickerModal_str, false);
      }
      if (!current) {
        const obj2 = flag(interestPickerGameList[15]);
        const result = obj2.markInterestPickerSeen();
      }
    }), items3);
    const items4 = [waterwheelsDiscoverEnabled];
    const effect3 = first1.useEffect(() => {
      const current = waterwheelsDiscoverEnabled || ref.current;
      if (!current) {
        const obj = ModalActionCreatorsDefault;
        obj.popWithKey(closure_10);
      }
    }, items4);
    const items5 = [memo, callback, waterwheelsDiscoverEnabled, flag];
    const effect4 = first1.useEffect(() => {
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
    }, items5);
    if (null != memo) {
      if (null != interestPickerGameList) {
        if (waterwheelsDiscoverEnabled) {
          obj4 = { arm: tmp2(tmp3[21]).DISCOVER_PICKER_ARM, catalog_version: tmp2(tmp3[13]).INTEREST_PICKER_CATALOG_VERSION };
          let obj5 = { style: tmp.screen, children: tmp16(tmp19, obj6) };
          let tmp17 = memo;
          obj6 = {
            catalog: memo,
            performanceContext: obj7,
            title: intl.string(navigation(interestPickerGameList[25])["5MUKTF"]),
            subtitle: intl2.string(navigation(interestPickerGameList[25]).JHGKEA),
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
                      const merged = Object.assign(obj4);
                      track(WATERWHEELS_INTEREST_PICKER_TILE_TOGGLE, obj);
                    }
                  },
            onSearch(query_length, result_count) {
                    const tmp = flag;
                    if (!tmp) {
                      const obj = { query_length, result_count, no_results: 0 === result_count };
                      const track = AnalyticsUtilsDefault.track;
                      const WATERWHEELS_INTEREST_PICKER_SEARCH = unpackModuleId.WATERWHEELS_INTEREST_PICKER_SEARCH;
                      AnalyticsUtilsDefault;
                      const merged = Object.assign(obj4);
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
          obj7 = { surface: "modal" };
          let tmp20 = obj7;
          let tmp21 = obj4;
          tmp19 = navigation(interestPickerGameList[23]);
          let merged = Object.assign(obj4);
          intl = tmp2(tmp3[24]).intl;
          intl2 = tmp2(tmp3[24]).intl;
          if (flag) {
            num = 0;
          }
          return jsx(tmp17, obj5);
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
