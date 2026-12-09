// Module ID: 7285
// Function ID: 7286
// Name: useWideAuthView
// Dependencies: [7286, 1631, 2]
// Exports: default

// Module 7285 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7286 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
