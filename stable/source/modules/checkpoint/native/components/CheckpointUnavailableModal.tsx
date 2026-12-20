// Module ID: 12960
// Function ID: 12961
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12669, 12685, 12671, 12673, 12959, 1113, 3599, 2]
// Exports: default

// Module 12960 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3599 from "module_3599" /* 3599 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12669 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12671 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12673 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12685 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12959 */;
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
