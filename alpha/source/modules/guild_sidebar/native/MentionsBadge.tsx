// Module ID: 18259
// Function ID: 18260
// Name: MentionsBadge
// Dependencies: [19, 21, 1188, 2]
// Exports: default

// Module 18259 (MentionsBadge)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1188 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/guild_sidebar/native/MentionsBadge.tsx");

export default function MentionsBadge(arg0) {
  let isMentionLowImportance;
  let mentionsCount;
  ({ mentionsCount, isMentionLowImportance } = arg0);
  return jsx(native.Badge, { value, isMentionLowImportance });
};
