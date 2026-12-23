// Module ID: 7490
// Function ID: 7491
// Name: useWideAuthView
// Dependencies: [7491, 1634, 2]
// Exports: default

// Module 7490 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7491 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
