// Module ID: 10325
// Function ID: 10326
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10326, 10327, 5955, 6951, 2]
// Exports: WhatYouLoseProfileImage

// Module 10325 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5955 */;
import react_native from "react-native" /* 6951 */;
import _modDef10326 from "module_10326" /* 10326 */;
import _modDef10327 from "module_10327" /* 10327 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10326 };
obj[1] = obj2;
obj[2] = { uri: _modDef10326 };
({ uri: _modDef10326 });
obj[3] = { uri: _modDef10327 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10327 });
const result = size.fileFinishedImporting("modules/premium/native/WhatYouLoseProfileImage.tsx");

export function WhatYouLoseProfileImage(style) {
  let items;
  let obj2;
  style = style.style;
  const merged = Object.assign(style, Object.assign({ style: 0 }));
  obj = { fadeDuration: 0, source: obj2.getAssetSource(obj), style: items };
  FastImageDefault;
  const merged1 = Object.assign(merged);
  obj2 = react_native;
  items = [closure_5, style];
  return <tmp2 fadeDuration={0} source={obj2.getAssetSource(obj)} style={items} />;
}
