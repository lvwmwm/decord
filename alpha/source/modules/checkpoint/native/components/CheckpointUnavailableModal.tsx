// Module ID: 12925
// Function ID: 12926
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12634, 12650, 12636, 12638, 12924, 1113, 3597, 2]
// Exports: default

// Module 12925 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3597 from "module_3597" /* 3597 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12634 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12636 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12638 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12650 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12924 */;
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
  return <tmp5 message={intl.string(_modDef3597.IaTl5H)} />;
};
