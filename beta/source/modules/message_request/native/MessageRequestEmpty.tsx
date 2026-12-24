// Module ID: 20218
// Function ID: 20219
// Name: MessageRequestEmpty
// Dependencies: [19, 21, 1189, 20219, 2]
// Exports: default

// Module 20218 (MessageRequestEmpty)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1189 */;
import PendingIllustration from "PendingIllustration" /* 20219 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/message_request/native/MessageRequestEmpty.tsx");

export default function MessageRequestEmpty(bodyText) {
  bodyText = bodyText.bodyText;
  const EmptyState = native.EmptyState;
  return <EmptyState Illustration={PendingIllustration.PendingIllustration} body={bodyText} />;
};
