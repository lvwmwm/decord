// Module ID: 13420
// Function ID: 13421
// Name: CheckpointErrorModal
// Dependencies: [21, 13148, 13421, 1114, 2]
// Exports: default

// Module 13420 (CheckpointErrorModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import useCheckpointMusicDefault from "useCheckpointMusic" /* 13148 */;
import CheckpointMessageModalDefault from "CheckpointMessageModal" /* 13421 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointErrorModal.tsx");

export default function CheckpointErrorModal() {
  useCheckpointMusicDefault();
  CheckpointMessageModalDefault;
  const intl = intl2.intl;
  return <tmp2 message={intl.string(intl2.t.fEptJP)} />;
};
