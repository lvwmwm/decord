// Module ID: 18647
// Function ID: 18648
// Name: PremiumRoleUnavailableImage
// Dependencies: [19, 17, 21, 18648, 18649, 5310, 575, 6027, 7027, 2]
// Exports: PremiumRoleUnavailableImage

// Module 18647 (PremiumRoleUnavailableImage)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native2 from "react-native" /* 7027 */;
import _modDef18648 from "module_18648" /* 18648 */;
import _modDef18649 from "module_18649" /* 18649 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let rect;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18648 };
obj[1] = obj2;
let obj3 = { uri: _modDef18648 };
obj[2] = obj3;
let obj4 = { uri: _modDef18649 };
obj[3] = obj4;
const obj5 = { image: { width: 311, height: 205.5 }, box: rect };
rect = { position: "absolute", top: 0, left: 0, right: 0, height: 180, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_7 = createStyles.createStyles(obj5);
const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/components/PremiumRoleUnavailableImage.tsx");

export function PremiumRoleUnavailableImage() {
  let items;
  let obj4;
  const tmp = closure_7();
  obj = { style: tmp.image, children: items };
  items = [, ];
  const obj2 = { style: tmp.box };
  items[0] = React3(View, obj2);
  const obj3 = { source: obj4.getAssetSource(obj), style: tmp.image };
  const tmp2 = FastImageDefault;
  obj4 = react_native2;
  items[1] = React3(tmp2, obj3);
  return hasOwnProperty(View, obj);
}
