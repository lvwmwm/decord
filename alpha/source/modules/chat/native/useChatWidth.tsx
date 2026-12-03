// Module ID: 11640
// Function ID: 11641
// Name: useChatWidth
// Dependencies: [19, 11641, 5333, 5335, 11642, 2]
// Exports: default

// Module 11640 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5333 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5335 */;
import reactDefault from "react" /* 11641 */;
import useDrawerWidth from "useDrawerWidth" /* 11642 */;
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
