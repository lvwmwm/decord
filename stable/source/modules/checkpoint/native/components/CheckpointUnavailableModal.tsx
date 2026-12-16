// Module ID: 12848
// Function ID: 12849
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12557, 12573, 12559, 12561, 12847, 1113, 3560, 2]
// Exports: default

// Module 12848 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3560 from "module_3560" /* 3560 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12557 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12559 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12561 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12573 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12847 */;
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
