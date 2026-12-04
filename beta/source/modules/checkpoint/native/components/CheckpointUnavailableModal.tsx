// Module ID: 13001
// Function ID: 13002
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12714, 12730, 12716, 12718, 13000, 1112, 3515, 2]
// Exports: default

// Module 13001 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import _modDef3515 from "module_3515" /* 3515 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12714 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12716 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12718 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12730 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13000 */;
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
  return <tmp5 message={intl.string(_modDef3515.IaTl5H)} />;
};
