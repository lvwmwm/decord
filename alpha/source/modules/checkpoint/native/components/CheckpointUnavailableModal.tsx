// Module ID: 13623
// Function ID: 13624
// Name: CheckpointUnavailableModal
// Dependencies: [21, 13337, 13353, 13339, 13341, 13622, 1114, 3715, 2]
// Exports: default

// Module 13623 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import _modDef3715 from "module_3715" /* 3715 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 13337 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 13339 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 13341 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13353 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13622 */;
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
