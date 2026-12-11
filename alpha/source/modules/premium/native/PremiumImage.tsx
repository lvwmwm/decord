// Module ID: 10150
// Function ID: 10151
// Name: PremiumImage
// Dependencies: [19, 21, 5958, 6956, 2]
// Exports: PremiumImage, remoteImage

// Module 10150 (PremiumImage)
import Fragment from "Fragment" /* 21 */;
import FastImageDefault from "FastImage" /* 5958 */;
import react_native from "react-native" /* 6956 */;
import react from "react" /* 19 */;
import size_mod from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let size = size_mod;
const result = size.fileFinishedImporting("modules/premium/native/PremiumImage.tsx");

export function remoteImage(AssetRegistry, metadata, uri2, width, height) {
  let obj2;
  const obj = { sources: obj2, size, placeholder: AssetRegistry };
  obj2 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
  const obj3 = { uri: uri2 };
  obj2[3] = obj3;
  size = { width, height };
  return obj;
}
export function PremiumImage(arg0) {
  let image;
  let items;
  let obj2;
  let obj3;
  let style;
  ({ image, style } = arg0);
  const merged = Object.assign(arg0, Object.assign({ image: 0, style: 0 }));
  const tmp2 = jsx;
  const tmp4 = FastImageDefault;
  if (typeof image === "number") {
    const obj = { source: image, style };
    const merged1 = Object.assign(merged);
    obj2 = obj;
  } else {
    obj2 = { source: obj3.getAssetSource(image.sources), placeholder: image.placeholder, style: items };
    const merged2 = Object.assign(merged);
    items = [image.size, style];
    obj3 = react_native;
  }
  return tmp2(tmp4, obj2);
}
