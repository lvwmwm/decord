// Module ID: 11806
// Function ID: 11807
// Name: useChatWidth
// Dependencies: [19, 11807, 5368, 5370, 11808, 2]
// Exports: default

// Module 11806 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5368 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5370 */;
import reactDefault from "react" /* 11807 */;
import useDrawerWidth from "useDrawerWidth" /* 11808 */;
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
