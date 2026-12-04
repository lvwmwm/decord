// Module ID: 12747
// Function ID: 12748
// Name: CheckpointErrorModal
// Dependencies: [21, 12474, 12748, 1113, 2]
// Exports: default

// Module 12747 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12474 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12748 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
