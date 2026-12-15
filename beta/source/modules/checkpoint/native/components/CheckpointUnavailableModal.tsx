// Module ID: 12959
// Function ID: 12960
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12668, 12684, 12670, 12672, 12958, 1113, 3599, 2]
// Exports: default

// Module 12959 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3599 from "module_3599" /* 3599 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12668 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12670 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12672 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12684 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12958 */;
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
  return <tmp5 message={intl.string(_modDef3599.IaTl5H)} />;
};
