// Module ID: 7227
// Function ID: 7228
// Name: useWideAuthView
// Dependencies: [7228, 1629, 2]
// Exports: default

// Module 7227 (useWideAuthView)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import useIsWindowLargeDefault from "useIsWindowLarge" /* 7228 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/auth/native/useWideAuthView.tsx");

export default function useWideAuthView() {
  const tmp = useIsWindowLargeDefault();
  const obj = MetaQuestUtils;
  const tmp2 = obj.isMetaQuest() || tmp;
  return tmp2;
};
