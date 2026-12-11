// Module ID: 18500
// Function ID: 18501
// Name: PremiumRoleUnavailableImage
// Dependencies: [19, 17, 21, 18501, 18502, 5242, 575, 5958, 6956, 2]
// Exports: PremiumRoleUnavailableImage

// Module 18500 (PremiumRoleUnavailableImage)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native2 from "react-native" /* 6956 */;
import _modDef18501 from "module_18501" /* 18501 */;
import _modDef18502 from "module_18502" /* 18502 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let rect;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef18501 };
obj[1] = obj2;
let obj3 = { uri: _modDef18501 };
obj[2] = obj3;
let obj4 = { uri: _modDef18502 };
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
