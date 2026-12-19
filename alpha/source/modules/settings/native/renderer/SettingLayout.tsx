// Module ID: 17058
// Function ID: 17059
// Name: SettingLayout
// Dependencies: [19, 12147, 21, 17059, 17073, 2]

// Module 17058 (SettingLayout)
import Fragment from "Fragment" /* 21 */;
import SettingRendererConstants from "SettingRendererConstants" /* 12147 */;
import SettingListRenderer from "SettingListRenderer" /* 17059 */;
import SettingSegmentedControlRendererDefault from "SettingSegmentedControlRenderer" /* 17073 */;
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
