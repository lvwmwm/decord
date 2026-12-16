// Module ID: 10420
// Function ID: 10421
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10421, 10422, 6027, 7027, 2]
// Exports: WhatYouLoseProfileImage

// Module 10420 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 6027 */;
import react_native from "react-native" /* 7027 */;
import _modDef10421 from "module_10421" /* 10421 */;
import _modDef10422 from "module_10422" /* 10422 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10421 };
obj[1] = obj2;
obj[2] = { uri: _modDef10421 };
({ uri: _modDef10421 });
obj[3] = { uri: _modDef10422 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10422 });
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
