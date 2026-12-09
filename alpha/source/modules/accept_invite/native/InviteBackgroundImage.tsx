// Module ID: 13727
// Function ID: 13728
// Name: InviteBackgroundImage
// Dependencies: [19, 21, 13728, 5921, 13729, 2]
// Exports: InviteBackgroundImage

// Module 13727 (InviteBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5921 */;
import _modDef13728 from "module_13728" /* 13728 */;
import AssetRegistryDefault from "AssetRegistry" /* 13729 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let source = { uri: _modDef13728 };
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
