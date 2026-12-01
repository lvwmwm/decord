// Module ID: 12943
// Function ID: 12944
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12656, 12672, 12658, 12660, 12942, 1112, 3496, 2]
// Exports: default

// Module 12943 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3496 from "module_3496" /* 3496 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12656 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12658 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12660 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12672 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12942 */;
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
  return <tmp5 message={intl.string(_modDef3496.IaTl5H)} />;
};
