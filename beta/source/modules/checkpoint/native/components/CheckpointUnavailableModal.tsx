// Module ID: 13422
// Function ID: 13423
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13132, 13148, 13134, 13136, 13421, 1114, 3713, 2]
// Exports: default

// Module 13422 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3713 from "module_3713" /* 3713 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13132 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13134 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13136 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13148 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13421 */;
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
  return <tmp5 message={intl.string(_modDef3713.IaTl5H)} />;
};
