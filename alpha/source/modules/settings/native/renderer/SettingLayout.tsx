// Module ID: 16717
// Function ID: 16718
// Name: SettingLayout
// Dependencies: [19, 11870, 21, 16718, 16732, 2]

// Module 16717 (SettingLayout)
import Fragment from "Fragment" /* 21 */;
import SettingRendererConstants from "SettingRendererConstants" /* 11870 */;
import SettingListRenderer from "SettingListRenderer" /* 16718 */;
import SettingSegmentedControlRendererDefault from "SettingSegmentedControlRenderer" /* 16732 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const NodeType = SettingRendererConstants.NodeType;
const jsx = Fragment.jsx;
const memoResult = react.memo(function SettingLayout(node) {
  node = node.node;
  const type = node.type;
  if (NodeType.LIST === type) {
    return jsx(SettingListRenderer.SettingsList, { node });
  } else if (tmp.SEGMENTED_CONTROL === type) {
    return jsx(SettingSegmentedControlRendererDefault, { node });
  }
});
const result = size.fileFinishedImporting("modules/settings/native/renderer/SettingLayout.tsx");

export default memoResult;
