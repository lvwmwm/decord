// Module ID: 12802
// Function ID: 12803
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12511, 12527, 12513, 12515, 12801, 1113, 3558, 2]
// Exports: default

// Module 12802 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3558 from "module_3558" /* 3558 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12511 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12513 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12515 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12527 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12801 */;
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
  return <tmp5 message={intl.string(_modDef3558.IaTl5H)} />;
};
