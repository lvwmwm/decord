// Module ID: 14998
// Function ID: 14999
// Name: react
// Dependencies: [19, 2]
// Exports: default

// Module 14998 (react)
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/hooks/useConstRef.tsx");

export default function useConstRef(current) {
  const ref = react.useRef(current);
  ref.current = current;
  return ref;
};
