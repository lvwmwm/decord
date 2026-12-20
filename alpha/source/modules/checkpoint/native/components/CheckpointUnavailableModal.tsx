// Module ID: 13260
// Function ID: 13261
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12970, 12986, 12972, 12974, 13259, 1114, 3650, 2]
// Exports: default

// Module 13260 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3650 from "module_3650" /* 3650 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12970 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12972 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12974 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12986 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13259 */;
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
  return <tmp5 message={intl.string(_modDef3650.IaTl5H)} />;
};
