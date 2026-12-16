// Module ID: 13090
// Function ID: 13091
// Name: CheckpointErrorModal
// Dependencies: [21, 12817, 13091, 1114, 2]
// Exports: default

// Module 13090 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12817 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13091 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
