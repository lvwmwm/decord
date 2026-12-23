// Module ID: 18967
// Function ID: 18968
// Name: MentionsBadge
// Dependencies: [19, 21, 1189, 2]
// Exports: default

// Module 18967 (MentionsBadge)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1189 */;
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
