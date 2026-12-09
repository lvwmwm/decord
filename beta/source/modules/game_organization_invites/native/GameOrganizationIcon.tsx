// Module ID: 12089
// Function ID: 12090
// Name: GameOrganizationIcon
// Dependencies: [32, 19, 17, 21, 12090, 12094, 5186, 575, 5904, 2162, 2]
// Exports: default

// Module 12089 (GameOrganizationIcon)
import nativeDefault from "native" /* 575 */;
import ImageProxyUtils from "ImageProxyUtils" /* 2162 */;
import FastImageDefault from "FastImage" /* 5904 */;
import GuildFallbackAbstractUI from "GuildFallbackAbstractUI" /* 12090 */;
import CharacterFallbackAbstractUI from "CharacterFallbackAbstractUI" /* 12094 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { guild: GuildFallbackAbstractUI.GuildFallbackAbstractUI, character: CharacterFallbackAbstractUI.CharacterFallbackAbstractUI };
let closure_10 = createStyles.createStyles((width, borderRadius) => {
  let obj2;
  obj = { icon: size, dimmedOverlay: obj2 };
  size = { width, height: width, borderRadius, overflow: "hidden" };
  obj2 = { backgroundColor: nativeDefault.unsafe_rawColors.OPACITY_BLACK_20 };
  const merged = Object.assign(hasOwnProperty.absoluteFillObject);
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationIcon.tsx");

export default function GameOrganizationIcon(iconUrl) {
  let borderRadius;
  let closure_1;
  let first;
  let obj3;
  let obj4;
  let obj5;
  iconUrl = iconUrl.iconUrl;
  ({ size, borderRadius } = iconUrl);
  const fallback = iconUrl.fallback;
  if (borderRadius === undefined) {
    borderRadius = nativeDefault.radii.sm;
  }
  let flag = iconUrl.dimmed;
  if (flag === undefined) {
    flag = false;
  }
  closure_1 = undefined;
  const tmp3 = closure_10(size, borderRadius);
  [first, closure_1] = react.useState(null);
  [][0] = iconUrl;
  obj = { style: tmp3.icon, children: null };
  const tmp7 = obj[fallback];
  if (null != iconUrl) {
    let tmp10;
    let tmp16;
    if (iconUrl !== first) {
      tmp10 = metroImportDefault;
      const obj2 = { source: obj3, style: hasOwnProperty.absoluteFill, resizeMode: "cover", accessible: false, onError: tmp6 };
      obj3 = { uri: obj4.getSizedImageAssetURL(iconUrl, obj5) };
      obj5 = { size };
      const tmp13 = FastImageDefault;
      obj4 = ImageProxyUtils;
      tmp16 = metroImportDefault(tmp13, obj2);
    }
    const items = [tmp16, ];
    if (flag) {
      const obj6 = { pointerEvents: "none", accessible: false, style: tmp3.dimmedOverlay };
      flag = tmp10(tmp9, obj6);
    }
    items[1] = flag;
    obj.children = items;
    return tmp8(metroRequire, obj);
  }
  tmp16 = metroImportDefault(tmp7, { width: size, height: size, accessible: false });
  tmp10 = metroImportDefault;
};
