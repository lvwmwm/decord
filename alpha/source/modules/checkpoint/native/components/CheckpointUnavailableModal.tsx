// Module ID: 12750
// Function ID: 12751
// Name: CheckpointUnavailableModal
// Dependencies: [21, 12459, 12475, 12461, 12463, 12749, 1113, 3590, 2]
// Exports: default

// Module 12750 (CheckpointUnavailableModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import _modDef3590 from "module_3590" /* 3590 */;
import useCheckpointStartedAnalyticsDefault from "useCheckpointStartedAnalytics" /* 12459 */;
import useCheckpointStepAnalytics from "useCheckpointStepAnalytics" /* 12461 */;
import useCheckpointForegroundTrackingDefault from "useCheckpointForegroundTracking" /* 12463 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12475 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12749 */;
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
  return <tmp5 message={intl.string(_modDef3590.IaTl5H)} />;
};
