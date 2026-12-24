// Module ID: 13432
// Function ID: 13433
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13142, 13158, 13144, 13146, 13431, 1114, 3715, 2]
// Exports: default

// Module 13432 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13142 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13144 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13146 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13158 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13431 */;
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
