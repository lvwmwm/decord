// Module ID: 7319
// Function ID: 7320
// Name: useWideAuthView
// Dependencies: [7320, 1631, 2]
// Exports: default

// Module 7319 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7320 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
