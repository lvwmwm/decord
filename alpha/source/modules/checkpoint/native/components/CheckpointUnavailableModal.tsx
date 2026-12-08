// Module ID: 12856
// Function ID: 12857
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12565, 12581, 12567, 12569, 12855, 1113, 3560, 2]
// Exports: default

// Module 12856 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3560 from "module_3560" /* 3560 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12565 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12567 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12569 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12581 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12855 */;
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
  return <tmp5 message={intl.string(_modDef3560.IaTl5H)} />;
};
