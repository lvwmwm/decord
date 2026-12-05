// Module ID: 12800
// Function ID: 12801
// Name: CheckpointErrorModal
// Dependencies: [21, 12527, 12801, 1113, 2]
// Exports: default

// Module 12800 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12527 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12801 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
