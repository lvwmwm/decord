// Module ID: 13634
// Function ID: 13635
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13348, 13364, 13350, 13352, 13633, 1114, 3715, 2]
// Exports: default

// Module 13634 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13348 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13350 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13352 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13364 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13633 */;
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
