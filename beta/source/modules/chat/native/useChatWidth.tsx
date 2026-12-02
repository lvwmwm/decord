// Module ID: 12049
// Function ID: 12050
// Name: useChatWidth
// Dependencies: [19, 12050, 5280, 5282, 12051, 2]
// Exports: default

// Module 12049 (useChatWidth)
import useChatLayoutDefault from "useChatLayout" /* 5280 */;
import useBaseAppContainerDimensionsDefault from "useBaseAppContainerDimensions" /* 5282 */;
import reactDefault from "react" /* 12050 */;
import useDrawerWidth from "useDrawerWidth" /* 12051 */;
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
