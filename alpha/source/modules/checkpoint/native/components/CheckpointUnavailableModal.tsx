// Module ID: 12749
// Function ID: 12750
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12458, 12474, 12460, 12462, 12748, 1113, 3590, 2]
// Exports: default

// Module 12749 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3590 from "module_3590" /* 3590 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12458 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12460 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12462 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12474 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12748 */;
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
  return <tmp5 message={intl.string(_modDef3590.IaTl5H)} />;
};
