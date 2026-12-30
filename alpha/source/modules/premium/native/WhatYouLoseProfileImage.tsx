// Module ID: 10539
// Function ID: 10540
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10540, 10541, 6122, 7123, 2]
// Exports: WhatYouLoseProfileImage

// Module 10539 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6122 */;
import react_native from "react-native" /* 7123 */;
import _modDef10540 from "module_10540" /* 10540 */;
import _modDef10541 from "module_10541" /* 10541 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10540 };
obj[1] = obj2;
obj[2] = { uri: _modDef10540 };
({ uri: _modDef10540 });
obj[3] = { uri: _modDef10541 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10541 });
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
