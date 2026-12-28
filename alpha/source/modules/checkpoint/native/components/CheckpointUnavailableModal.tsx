// Module ID: 13434
// Function ID: 13435
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13144, 13160, 13146, 13148, 13433, 1114, 3715, 2]
// Exports: default

// Module 13434 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13144 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13146 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13148 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13160 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13433 */;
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
  return <tmp5 message={intl.string(_modDef3715.IaTl5H)} />;
};
