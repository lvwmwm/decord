// Module ID: 14401
// Function ID: 14402
// Name: InviteBackgroundImage
// Dependencies: [19, 21, 14402, 6122, 14403, 2]
// Exports: InviteBackgroundImage

// Module 14401 (InviteBackgroundImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import _modDef14402 from "module_14402" /* 14402 */;
import AssetRegistryDefault from "AssetRegistry" /* 14403 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let source = { uri: _modDef14402 };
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
