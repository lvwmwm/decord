// Module ID: 13305
// Function ID: 13306
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13015, 13031, 13017, 13019, 13304, 1114, 3650, 2]
// Exports: default

// Module 13305 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3650 from "module_3650" /* 3650 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13015 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13017 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13019 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13031 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13304 */;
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
