// Module ID: 18915
// Function ID: 18916
// Name: trackNavButtonClicked
// Dependencies: [1071, 1259, 2]
// Exports: default

// Module 18915 (trackNavButtonClicked)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/utils/trackNavButtonClicked.tsx");

export default function trackNavButtonClicked(badgeCount) {
  let _location;
  let button;
  let items;
  let num = badgeCount.badgeCount;
  ({ location: _location, button } = badgeCount);
  if (num === undefined) {
    num = 0;
  }
  let flag = badgeCount.hasDotBadge;
  if (flag === undefined) {
    flag = false;
  }
  let str = badgeCount.gesture;
  if (str === undefined) {
    str = "tap";
  }
  let str2 = "count";
  if (num <= 0) {
    let str3 = "none";
    if (flag) {
      str3 = "dot";
    }
    str2 = str3;
  }
  const obj = { location_stack: items, button, badge_type: str2, gesture: str };
  items = [_location];
  let tmp2 = "count" === str2;
  const track = AnalyticsUtilsDefault.track;
  const NAV_BUTTON_CLICKED = AnalyticEvents.NAV_BUTTON_CLICKED;
  AnalyticsUtilsDefault;
  if (tmp2) {
    tmp2 = { badge_count: num };
    const obj2 = { badge_count: num };
  }
  const merged = Object.assign(tmp2);
  track(NAV_BUTTON_CLICKED, obj);
};
