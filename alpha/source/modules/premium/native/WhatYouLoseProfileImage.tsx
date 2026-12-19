// Module ID: 10421
// Function ID: 10422
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10422, 10423, 6023, 7024, 2]
// Exports: WhatYouLoseProfileImage

// Module 10421 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6023 */;
import react_native from "react-native" /* 7024 */;
import _modDef10422 from "module_10422" /* 10422 */;
import _modDef10423 from "module_10423" /* 10423 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10422 };
obj[1] = obj2;
obj[2] = { uri: _modDef10422 };
({ uri: _modDef10422 });
obj[3] = { uri: _modDef10423 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10423 });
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
