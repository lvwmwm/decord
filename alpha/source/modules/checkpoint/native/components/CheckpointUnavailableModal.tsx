// Module ID: 13157
// Function ID: 13158
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12867, 12883, 12869, 12871, 13156, 1114, 3672, 2]
// Exports: default

// Module 13157 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3672 from "module_3672" /* 3672 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12867 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12869 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12871 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12883 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13156 */;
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
  return <tmp5 message={intl.string(_modDef3672.IaTl5H)} />;
};
