// Module ID: 17501
// Function ID: 17502
// Name: useTrackOrbsArcadeGameTileViewed
// Dependencies: [2126, 1071, 14842, 504, 14250, 17502, 2]
// Exports: default

// Module 17501 (useTrackOrbsArcadeGameTileViewed)
import Constants from "Constants" /* 1071 */;
import reactDefault from "react" /* 14250 */;
import ContentImpressionTrackerConstants from "ContentImpressionTrackerConstants" /* 14842 */;
import OrbsArcadeAnalytics from "OrbsArcadeAnalytics" /* 17502 */;
import AppStateStore from "AppStateStore" /* 2126 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const AppStates = Constants.AppStates;
let closure_5 = ContentImpressionTrackerConstants.MIN_QUEST_VIEW_TIME_SECONDS;
let result = size.fileFinishedImporting("modules/orbs_arcade/native/useTrackOrbsArcadeGameTileViewed.tsx");

export default function useTrackOrbsArcadeGameTileViewed(arg0, arg1, arg2) {
  let closure_0;
  let closure_1;
  let constants;
  let state;
  _require = arg0;
  importDefault = arg1;
  let obj = require("get initialized");
  const items = [AppStateStore];
  const stateFromStores = obj.useStateFromStores(items, () => state.getState() === constants.ACTIVE);
  let result = null;
  const tmp2 = reactDefault;
  if (arg2) {
    result = null;
    if (stateFromStores) {
      result = 1000 * closure_5;
    }
  }
  tmp2(() => {
    const obj = OrbsArcadeAnalytics;
    return obj.trackOrbsArcadeGameTileViewed(closure_0, closure_1);
  }, result);
};
