// Module ID: 13187
// Function ID: 13188
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12897, 12913, 12899, 12901, 13186, 1114, 3680, 2]
// Exports: default

// Module 13187 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3680 from "module_3680" /* 3680 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12897 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12899 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12901 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12913 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13186 */;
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
  return <tmp5 message={intl.string(_modDef3680.IaTl5H)} />;
};
