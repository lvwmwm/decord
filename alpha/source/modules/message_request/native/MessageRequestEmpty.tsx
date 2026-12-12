// Module ID: 19867
// Function ID: 19868
// Name: MessageRequestEmpty
// Dependencies: [19, 21, 1188, 19868, 2]
// Exports: default

// Module 19867 (MessageRequestEmpty)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1188 */;
import PendingIllustration from "PendingIllustration" /* 19868 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/message_request/native/MessageRequestEmpty.tsx");

export default function MessageRequestEmpty(bodyText) {
  bodyText = bodyText.bodyText;
  const EmptyState = native.EmptyState;
  return <EmptyState Illustration={PendingIllustration.PendingIllustration} body={bodyText} />;
};
