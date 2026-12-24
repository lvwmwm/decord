// Module ID: 7488
// Function ID: 7489
// Name: useWideAuthView
// Dependencies: [7489, 1634, 2]
// Exports: default

// Module 7488 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7489 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
