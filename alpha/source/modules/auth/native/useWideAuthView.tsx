// Module ID: 7392
// Function ID: 7393
// Name: useWideAuthView
// Dependencies: [7393, 1633, 2]
// Exports: default

// Module 7392 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7393 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
