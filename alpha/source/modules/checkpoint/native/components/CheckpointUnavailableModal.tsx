// Module ID: 12882
// Function ID: 12883
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12591, 12607, 12593, 12595, 12881, 1113, 3563, 2]
// Exports: default

// Module 12882 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3563 from "module_3563" /* 3563 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12591 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12593 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12595 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12607 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12881 */;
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
  return <tmp5 message={intl.string(_modDef3563.IaTl5H)} />;
};
