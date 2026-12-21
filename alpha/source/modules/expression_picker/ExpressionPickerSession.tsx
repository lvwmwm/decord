// Module ID: 11428
// Function ID: 11429
// Name: ExpressionPickerSession
// Dependencies: [19, 1230, 1071, 1272, 5687, 2]
// Exports: beginExpressionPickerSession, getExpressionPickerSessionId, getSearchResultSelectedPayload, getSearchSessionPayload, recordExpressionPickerSearch, recordExpressionPickerSelection, recordExpressionPickerTab, setExpressionPickerCloseReason, useExpressionPickerSession

// Module 11428 (ExpressionPickerSession)
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1230 */;
import v1 from "v1" /* 1272 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import react_mod from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let AnalyticsSections;
let hasOwnProperty;
function endExpressionPickerSession() {
  let str2;
  if (null != obj2) {
    const _Date = Date;
    const timestamp = Date.now();
    const obj3 = { location: null.location, close_reason: str2, duration_ms: timestamp - obj2.openedAt, num_selections: obj2.numSelections, tabs_visited: obj2.tabsVisited.size, did_search: null, opened_tab: null, tab: null };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const EXPRESSION_PICKER_CLOSED = hasOwnProperty.EXPRESSION_PICKER_CLOSED;
    AppAnalyticsUtilsDefault;
    if (null != null.closeReason) {
      str2 = tmp6.closeReason;
    } else {
      str2 = "other";
      if (null != obj2.lastSelectionAt) {
        str2 = "other";
        if (timestamp - obj2.lastSelectionAt <= 1000) {
          str2 = "select";
        }
      }
    }
    ({ didSearch: obj2.did_search, openedTab: obj2.opened_tab, tab: obj2.tab } = obj2);
    let tmp = null != tmp6.locationObject;
    if (tmp) {
      tmp = { location_object: obj2.locationObject };
      const obj = { location_object: obj2.locationObject };
    }
    const merged = Object.assign(tmp);
    trackWithMetadata(EXPRESSION_PICKER_CLOSED, obj3);
  }
}
let react = react_mod;
const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
({ AnalyticEvents: hasOwnProperty, AnalyticsSections } = Constants);
let obj = { section: AnalyticsSections.EXPRESSION_PICKER };
let obj2 = { section: AnalyticsSections.EMOJI_PICKER_POPOUT };
obj2 = null;
const result = size.fileFinishedImporting("modules/expression_picker/ExpressionPickerSession.tsx");

export const EXPRESSION_PICKER_SESSION_LOCATION = obj;
export const REACTION_PICKER_SESSION_LOCATION = obj2;
export function beginExpressionPickerSession(EMOJI, arg1) {
  let _location;
  let items;
  let locationObject;
  let obj3;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  obj2 = { id: obj3.v4(), openedAt: Date.now(), openedTab: EMOJI, tab: EMOJI, tabsVisited: new Set(items), didSearch: false, searchOriginTab: null, numSelections: 0, lastSelectionAt: null, closeReason: null, location: _location, locationObject };
  ({ location: _location, locationObject } = obj);
  items = [EMOJI];
  obj3 = v1;
  new Set(items);
  return obj2.id;
}
export function getExpressionPickerSessionId() {
  let id;
  if (obj2 != null) {
    id = obj2.id;
  }
  if (id == null) {
    id = null;
  }
  return id;
}
export function getSearchSessionPayload() {
  let obj;
  if (null == obj2) {
    obj = {};
  } else {
    obj = { search_session_id: obj2.id };
  }
  return obj;
}
export function getSearchResultSelectedPayload() {
  let obj;
  if (null == obj2) {
    obj = {};
  } else {
    obj = { search_session_id: obj2.id };
    let tmp3 = null != obj2.searchOriginTab;
    if (tmp3) {
      obj2 = { search_origin_tab: obj2.searchOriginTab };
      tmp3 = obj2;
    }
    const merged = Object.assign(tmp3);
  }
  return obj;
}
export function recordExpressionPickerTab(tab) {
  if (null != obj2) {
    obj2.tab = tab;
    const tabsVisited = obj2.tabsVisited;
    tabsVisited.add(tab);
  }
}
export function recordExpressionPickerSearch() {
  if (null != obj2) {
    obj2.didSearch = true;
    if (obj2.searchOriginTab == null) {
      tmp2.searchOriginTab = obj2.tab;
    }
  }
}
export function recordExpressionPickerSelection() {
  if (null != obj2) {
    obj2.numSelections = obj2.numSelections + 1;
    const _Date = Date;
    obj2.lastSelectionAt = Date.now();
  }
}
export function setExpressionPickerCloseReason(toggle) {
  const tmp = null != obj2 && null == obj2.closeReason;
  if (tmp) {
    obj2.closeReason = toggle;
  }
}
export { endExpressionPickerSession };
export function useExpressionPickerSession(tab) {
  let ref2;
  tab = tab.tab;
  const hasSearchQuery = tab.hasSearchQuery;
  react = undefined;
  const _location = tab.location;
  const ref = react.useRef(tab);
  react = react.useRef(_location);
  const effect = react.useEffect(() => {
    let _location;
    let items;
    let locationObject;
    let obj3;
    let EMOJI = ref.current;
    if (EMOJI == null) {
      EMOJI = ExpressionPickerViewType.EMOJI;
    }
    ({ id: obj3.v4(), openedAt: Date.now(), openedTab: EMOJI, tab: EMOJI, tabsVisited: new Set(items), didSearch: false, searchOriginTab: null, numSelections: 0, lastSelectionAt: null, closeReason: null, location: _location, locationObject });
    const obj = { location: ref2.current };
    ({ location: _location, locationObject } = obj);
    items = [EMOJI];
    obj3 = v1;
    new Set(items);
    return endExpressionPickerSession;
  }, []);
  let items = [tab];
  const effect1 = react.useEffect(() => {
    if (null != tab) {
      if (null != obj2) {
        obj2.tab = tab;
        const tabsVisited = obj2.tabsVisited;
        tabsVisited.add(tab);
      }
    }
  }, items);
  const ref3 = react.useRef(false);
  const items1 = [hasSearchQuery];
  const effect2 = react.useEffect(() => {
    if (ref3.current) {
      if (hasSearchQuery) {
        if (null != obj2) {
          obj2.didSearch = true;
          if (obj2.searchOriginTab == null) {
            tmp7.searchOriginTab = obj2.tab;
          }
        }
      } else if (null != obj2) {
        obj2.searchOriginTab = null;
      }
    } else {
      tmp.current = true;
    }
  }, items1);
}
