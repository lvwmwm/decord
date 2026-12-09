// Module ID: 13695
// Function ID: 13696
// Name: InviteBackgroundImage
// Dependencies: [19, 21, 13696, 5906, 13697, 2]
// Exports: InviteBackgroundImage

// Module 13695 (InviteBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5906 */;
import _modDef13696 from "module_13696" /* 13696 */;
import AssetRegistryDefault from "AssetRegistry" /* 13697 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let source = { uri: _modDef13696 };
let closure_4 = { width: 192.33333333333334, height: 416 };
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteBackgroundImage.tsx");

export function InviteBackgroundImage(arg0) {
  let items;
  let resizeMode;
  let style;
  ({ resizeMode, style } = arg0);
  source = { source, placeholder: AssetRegistryDefault, style: items, resizeMode };
  FastImageDefault;
  items = [closure_4, style];
  return <tmp source={source} placeholder={AssetRegistryDefault} style={items} resizeMode={resizeMode} />;
}
