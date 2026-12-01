// Module ID: 12941
// Function ID: 12942
// Name: CheckpointErrorModal
// Dependencies: [21, 12672, 12942, 1112, 2]
// Exports: default

// Module 12941 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 12672 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 12942 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
