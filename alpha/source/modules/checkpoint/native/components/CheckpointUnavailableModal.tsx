// Module ID: 12682
// Function ID: 12683
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12391, 12407, 12393, 12395, 12681, 1112, 3576, 2]
// Exports: default

// Module 12682 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3576 from "module_3576" /* 3576 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12391 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12393 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12395 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12407 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12681 */;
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
  return <tmp5 message={intl.string(_modDef3576.IaTl5H)} />;
};
