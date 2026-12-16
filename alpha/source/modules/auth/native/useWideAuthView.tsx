// Module ID: 7395
// Function ID: 7396
// Name: useWideAuthView
// Dependencies: [7396, 1632, 2]
// Exports: default

// Module 7395 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7396 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
