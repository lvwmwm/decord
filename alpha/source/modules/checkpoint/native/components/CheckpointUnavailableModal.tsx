// Module ID: 13092
// Function ID: 13093
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12801, 12817, 12803, 12805, 13091, 1114, 3669, 2]
// Exports: default

// Module 13092 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3669 from "module_3669" /* 3669 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12801 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12803 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12805 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12817 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13091 */;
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
  return <tmp5 message={intl.string(_modDef3669.IaTl5H)} />;
};
