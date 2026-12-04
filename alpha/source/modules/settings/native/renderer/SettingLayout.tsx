// Module ID: 16484
// Function ID: 16485
// Name: SettingLayout
// Dependencies: [19, 11687, 21, 16485, 16499, 2]

// Module 16484 (SettingLayout)
import Fragment from "Fragment" /* 21 */;
import SettingRendererConstants from "SettingRendererConstants" /* 11687 */;
import SettingListRenderer from "SettingListRenderer" /* 16485 */;
import SettingSegmentedControlRendererDefault from "SettingSegmentedControlRenderer" /* 16499 */;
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
