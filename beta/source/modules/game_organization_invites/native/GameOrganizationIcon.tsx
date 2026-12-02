// Module ID: 12193
// Function ID: 12194
// Name: GameOrganizationIcon
// Dependencies: [32, 19, 17, 21, 12194, 12198, 5101, 575, 5788, 2158, 2]
// Exports: default

// Module 12193 (GameOrganizationIcon)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import ImageProxyUtils from "ImageProxyUtils" /* 2158 */;
import FastImageDefault from "FastImage" /* 5788 */;
import GuildFallbackAbstractUI from "GuildFallbackAbstractUI" /* 12194 */;
import CharacterFallbackAbstractUI from "CharacterFallbackAbstractUI" /* 12198 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5101 */;
import size_mod from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { guild: GuildFallbackAbstractUI.GuildFallbackAbstractUI, character: CharacterFallbackAbstractUI.CharacterFallbackAbstractUI };
let closure_8 = createStyles.createStyles((width, borderRadius) => {
  obj = { icon: size };
  size = { width, height: width, borderRadius, overflow: "hidden" };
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
  iconUrl = iconUrl.iconUrl;
  ({ size, borderRadius } = iconUrl);
  const fallback = iconUrl.fallback;
  if (borderRadius === undefined) {
    borderRadius = nativeDefault.radii.sm;
  }
  closure_1 = undefined;
  const tmp3 = closure_8(size, borderRadius);
  [first, closure_1] = react.useState(null);
  [][0] = iconUrl;
  if (null != iconUrl) {
    if (iconUrl !== first) {
      const obj2 = { uri: obj3.getSizedImageAssetURL(iconUrl, obj4) };
      FastImageDefault;
      obj4 = { size };
      obj3 = ImageProxyUtils;
      return <tmp10 source={obj2} style={tmp3.icon} resizeMode="cover" accessible={false} onError={tmp6} />;
    }
  }
  return <View style={tmp3.icon}>{jsx(obj[fallback], { width: size, height: size, accessible: false })}</View>;
};
