// Module ID: 13522
// Function ID: 13523
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13234, 13250, 13236, 13238, 13521, 1114, 3715, 2]
// Exports: default

// Module 13522 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13234 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13236 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13238 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13250 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13521 */;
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
