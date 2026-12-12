// Module ID: 7325
// Function ID: 7326
// Name: useWideAuthView
// Dependencies: [7326, 1631, 2]
// Exports: default

// Module 7325 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7326 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
