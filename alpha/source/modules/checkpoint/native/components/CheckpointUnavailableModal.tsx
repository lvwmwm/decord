// Module ID: 12942
// Function ID: 12943
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12656, 12671, 12658, 12660, 12941, 1112, 3495, 2]
// Exports: default

// Module 12942 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3495 from "module_3495" /* 3495 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12656 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12658 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12660 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12671 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12941 */;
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
  return <tmp5 message={intl.string(_modDef3495.IaTl5H)} />;
};
