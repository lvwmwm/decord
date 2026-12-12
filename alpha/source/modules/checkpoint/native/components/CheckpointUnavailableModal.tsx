// Module ID: 12957
// Function ID: 12958
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12666, 12682, 12668, 12670, 12956, 1113, 3599, 2]
// Exports: default

// Module 12957 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3599 from "module_3599" /* 3599 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12666 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12668 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12670 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12682 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12956 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointUnavailableModal.tsx");

export default function CheckpointUnavailableModal(source) {
  useCheckpointStartedAnalyticsDefault(source.source);
  useCheckpointMusicDefault();
  const obj = useCheckpointStepAnalytics;
  const checkpointCloseAnalytics = obj.useCheckpointCloseAnalytics();
  useCheckpointForegroundTrackingDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp5 message={intl.string(_modDef3599.IaTl5H)} />;
};
