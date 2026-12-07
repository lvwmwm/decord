// Module ID: 12846
// Function ID: 12847
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12555, 12571, 12557, 12559, 12845, 1113, 3558, 2]
// Exports: default

// Module 12846 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3558 from "module_3558" /* 3558 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12555 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12557 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12559 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12571 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12845 */;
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
  return <tmp5 message={intl.string(_modDef3558.IaTl5H)} />;
};
