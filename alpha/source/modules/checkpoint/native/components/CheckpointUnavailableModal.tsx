// Module ID: 13090
// Function ID: 13091
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12799, 12815, 12801, 12803, 13089, 1114, 3669, 2]
// Exports: default

// Module 13090 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3669 from "module_3669" /* 3669 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12799 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12801 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12803 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12815 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13089 */;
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
