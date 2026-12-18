// Module ID: 12668
// Function ID: 12669
// Name: useCheckpointStartedAnalytics
// Dependencies: [2124, 1071, 5771, 12638, 12637, 2]
// Exports: default

// Module 12668 (useCheckpointStartedAnalytics)
import Constants from "Constants" /* 1071 */;
import useMountEffectDefault from "useMountEffect" /* 5771 */;
import Tracking from "Tracking" /* 12637 */;
import CheckpointSessionAnalyticsManagerDefault from "CheckpointSessionAnalyticsManager" /* 12638 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import size from "module_2" /* 2 */;

const AppStates = Constants.AppStates;
let result = size.fileFinishedImporting("modules/checkpoint/native/useCheckpointStartedAnalytics.tsx");

export default function useCheckpointStartedAnalytics(arg0) {
  let closure_0 = arg0;
  useMountEffectDefault(() => {
    const obj = CheckpointSessionAnalyticsManagerDefault;
    const obj2 = { isForeground: AppStateStore.getState() === AppStates.ACTIVE };
    obj.initialize(obj2);
    const obj3 = Tracking;
    const result = obj3.trackCheckpoint2026Started(closure_0);
  });
};
