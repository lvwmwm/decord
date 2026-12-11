// Module ID: 11896
// Function ID: 11897
// Name: useChatWidth
// Dependencies: [19, 11897, 5420, 5422, 11898, 2]
// Exports: default

// Module 11896 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5420 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5422 */;
import reactDefault from "react" /* 11897 */;
import useDrawerWidth from "useDrawerWidth" /* 11898 */;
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
