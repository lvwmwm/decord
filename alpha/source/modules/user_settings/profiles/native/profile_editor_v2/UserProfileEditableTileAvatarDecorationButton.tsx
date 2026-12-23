// Module ID: 17054
// Function ID: 17055
// Name: UserProfileEditableTileAvatarDecorationButton
// Dependencies: [19, 17, 21, 1189, 575, 5398, 7834, 8907, 8905, 12284, 8892, 17048, 1114, 17049, 9760, 9029, 2]
// Exports: default

// Module 17054 (UserProfileEditableTileAvatarDecorationButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import avatar_decorations_AvatarDecorationUtils from "avatar_decorations/AvatarDecorationUtils" /* 8892 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let size;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const XLARGE_72 = native.AvatarSizes.XLARGE_72;
const sum = native.AVATAR_SIZE_MAP[XLARGE_72] + 2 * nativeDefault.space.PX_8;
let obj = { emptyRing: size };
size = { position: "absolute", width: sum, height: sum, borderWidth: 2, borderStyle: "dotted", borderColor: nativeDefault.colors.BORDER_NORMAL, borderRadius: nativeDefault.radii.round };
let closure_8 = createStyles.createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx");

export default function UserProfileEditableTileAvatarDecorationButton(user) {
  let getAvatarDecorationAccessibleValue;
  let intl;
  let items1;
  let obj6;
  let tmp4Result2;
  user = user.user;
  const guildId = user.guildId;
  let analyticsLocations;
  const disabled = user.disabled;
  const tmp = closure_8();
  analyticsLocations = guildId(analyticsLocations[6])().analyticsLocations;
  let obj = user(analyticsLocations[7]);
  const userAvatarDecoration = obj.useUserAvatarDecoration({ user });
  let obj2 = user(analyticsLocations[7]);
  const userAvatarDecoration1 = obj2.useUserAvatarDecoration({ user, guildId });
  const obj3 = user(analyticsLocations[7]);
  const pendingAvatarDecoration = obj3.useAvatarDecorationSettings(guildId).pendingAvatarDecoration;
  let closure_5 = tmp7;
  const tmp8 = guildId(analyticsLocations[8]);
  const obj4 = user(analyticsLocations[7]);
  const tmp8Result = tmp8(obj4.getProfilePreviewValue({ userValue: userAvatarDecoration, guildValue: userAvatarDecoration1, pendingValue: pendingAvatarDecoration, guildId }));
  let skuId;
  const useFetchCollectiblesProduct = user(analyticsLocations[9]).useFetchCollectiblesProduct;
  user(analyticsLocations[9]);
  if (tmp8Result != null) {
    skuId = tmp8Result.skuId;
  }
  const items = [user, guildId, undefined !== pendingAvatarDecoration, pendingAvatarDecoration, userAvatarDecoration1, analyticsLocations];
  const product = useFetchCollectiblesProduct(skuId).product;
  const callback = userAvatarDecoration1.useCallback(() => {
    const obj = avatar_decorations_AvatarDecorationUtils;
    const obj2 = { user, guildId, currentAvatarDecoration: closure_5 ? pendingAvatarDecoration : userAvatarDecoration1, analyticsLocations, isUserProfileEditingRefresh: true };
    const result = obj.openAvatarDecorationActionSheet(obj2);
  }, items);
  const obj5 = { onPress: callback, disabled, accessibilityLabel: intl.string(user(analyticsLocations[12]).t["7v0T9P"]), accessibilityValue: getAvatarDecorationAccessibleValue(obj6), children: items1 };
  const tmp2Result = guildId(analyticsLocations[11]);
  intl = tmp4(tmp3[12]).intl;
  obj6 = { avatarDecorationPreview: tmp8Result, productName: tmp4Result2.getProductName(product), hasPendingSelection: null != pendingAvatarDecoration };
  getAvatarDecorationAccessibleValue = user(analyticsLocations[13]).getAvatarDecorationAccessibleValue;
  user(analyticsLocations[13]);
  let tmp16 = null == tmp8Result;
  const tmp13 = closure_6;
  tmp4Result2 = user(analyticsLocations[14]);
  if (tmp16) {
    const obj7 = { style: tmp.emptyRing };
    tmp16 = closure_5(pendingAvatarDecoration, obj7);
  }
  items1 = [tmp16, ];
  const obj8 = { source: guildId(analyticsLocations[15]), avatarDecoration: tmp8Result, size: XLARGE_72, animate: false };
  const Avatar = tmp4(tmp3[3]).Avatar;
  items1[1] = closure_5(Avatar, obj8);
  return tmp13(tmp2Result, obj5);
};
