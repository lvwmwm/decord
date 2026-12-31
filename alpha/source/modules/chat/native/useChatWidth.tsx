// Module ID: 12563
// Function ID: 12564
// Name: useChatWidth
// Dependencies: [19, 12564, 5547, 5549, 12324, 2]
// Exports: default

// Module 12563 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5547 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5549 */;
import useDrawerWidth from "useDrawerWidth" /* 12324 */;
import reactDefault from "react" /* 12564 */;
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
