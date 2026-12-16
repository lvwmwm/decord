// Module ID: 11989
// Function ID: 11990
// Name: useChatWidth
// Dependencies: [19, 11990, 5484, 5486, 11991, 2]
// Exports: default

// Module 11989 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5484 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5486 */;
import reactDefault from "react" /* 11990 */;
import useDrawerWidth from "useDrawerWidth" /* 11991 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/chat/native/useChatWidth.tsx");

export default function useChatWidth(arg0) {
  let context = react.useContext(reactDefault);
  const isChatLockedOpen = useChatLayoutDefault().isChatLockedOpen;
  const width = useBaseAppContainerDimensionsDefault().width;
  useDrawerWidth;
  if (null == context) {
    let tmp5;
    if (null == arg0) {
      let diff = width;
      if (isChatLockedOpen) {
        diff = width - tmp3;
      }
      tmp5 = diff;
    } else {
      tmp5 = width;
    }
    context = tmp5;
  }
  return context;
};
