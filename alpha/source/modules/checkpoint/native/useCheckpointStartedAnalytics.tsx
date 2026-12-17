// Module ID: 12867
// Function ID: 12868
// Name: useCheckpointStartedAnalytics
// Dependencies: [2126, 1071, 5855, 12837, 12836, 2]
// Exports: default

// Module 12867 (useCheckpointStartedAnalytics)
import Constants from "Constants" /* 1071 */;
import useMountEffectDefault from "useMountEffect" /* 5855 */;
import Tracking from "Tracking" /* 12836 */;
import CheckpointSessionAnalyticsManagerDefault from "CheckpointSessionAnalyticsManager" /* 12837 */;
import AppStateStore from "AppStateStore" /* 2126 */;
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
