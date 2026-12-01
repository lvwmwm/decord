// Module ID: 11290
// Function ID: 11291
// Name: AvatarDecorationProductPreview
// Dependencies: [19, 17, 21, 5044, 9416, 9432, 1112, 1187, 2]
// Exports: default

// Module 11290 (AvatarDecorationProductPreview)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1112 */;
import native from "native" /* 1187 */;
import useCurrentUser from "useCurrentUser" /* 9416 */;
import useShopProductItems from "useShopProductItems" /* 9432 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5044 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_4 = createStyles.createStyles({ fullSizePreview: { flex: 1, alignItems: "center", justifyContent: "center" } });
const result = size.fileFinishedImporting("modules/collectibles/native/AvatarDecorationProductPreview.tsx");

export default function AvatarDecorationProductPreview(product) {
  product = product.product;
  const tmp = closure_4();
  const obj = useCurrentUser;
  const currentUser = obj.useCurrentUser();
  const obj2 = useShopProductItems;
  const firstAvatarDecoration = obj2.useShopProductItems(product).firstAvatarDecoration;
  let tmp5 = null;
  if (null != firstAvatarDecoration) {
    const intl = tmp2(1112).intl;
    const obj4 = { a11y_text: firstAvatarDecoration.label };
    ({ user: currentUser, guildId: "isArray", size: native.AvatarSizes.GIFT_START, avatarDecoration: firstAvatarDecoration, animate: false });
    const Avatar = tmp2(1187).Avatar;
    tmp5 = <View style={tmp.fullSizePreview} pointerEvents="box-none" accessibilityLabel={intl.formatToPlainString(intl2.t.Do2lxE, obj4)} accessibilityRole="image" accessible>{null}</View>;
  }
  return tmp5;
};
