// Module ID: 10146
// Function ID: 10147
// Name: WhatYouLoseProfileImage
// Dependencies: [19, 21, 10147, 10148, 5866, 6859, 2]
// Exports: WhatYouLoseProfileImage

// Module 10146 (WhatYouLoseProfileImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5866 */;
import react_native from "react-native" /* 6859 */;
import _modDef10147 from "module_10147" /* 10147 */;
import _modDef10148 from "module_10148" /* 10148 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let obj = { 1: null, 2: null, 3: null };
let obj2 = { uri: _modDef10147 };
obj[1] = obj2;
obj[2] = { uri: _modDef10147 };
({ uri: _modDef10147 });
obj[3] = { uri: _modDef10148 };
let closure_5 = { width: 180, height: 108 };
({ uri: _modDef10148 });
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
