// Module ID: 12958
// Function ID: 12959
// Name: CheckpointErrorModal
// Dependencies: [21, 12685, 12959, 1113, 2]
// Exports: default

// Module 12958 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12685 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12959 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
