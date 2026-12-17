// Module ID: 7410
// Function ID: 7411
// Name: useWideAuthView
// Dependencies: [7411, 1633, 2]
// Exports: default

// Module 7410 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7411 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
