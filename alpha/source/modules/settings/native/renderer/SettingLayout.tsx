// Module ID: 17196
// Function ID: 17197
// Name: SettingLayout
// Dependencies: [19, 12314, 21, 17197, 17211, 2]

// Module 17196 (SettingLayout)
import Fragment from "Fragment" /* 21 */;
import SettingRendererConstants from "SettingRendererConstants" /* 12314 */;
import SettingListRenderer from "SettingListRenderer" /* 17197 */;
import SettingSegmentedControlRendererDefault from "SettingSegmentedControlRenderer" /* 17211 */;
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
