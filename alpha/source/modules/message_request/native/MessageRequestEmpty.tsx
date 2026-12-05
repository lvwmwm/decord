// Module ID: 19631
// Function ID: 19632
// Name: MessageRequestEmpty
// Dependencies: [19, 21, 1188, 19632, 2]
// Exports: default

// Module 19631 (MessageRequestEmpty)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1188 */;
import Pending from "Pending" /* 19632 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/message_request/native/MessageRequestEmpty.tsx");

export default function MessageRequestEmpty(bodyText) {
  bodyText = bodyText.bodyText;
  const EmptyState = native.EmptyState;
  return <EmptyState Illustration={Pending.Pending} body={bodyText} />;
};
