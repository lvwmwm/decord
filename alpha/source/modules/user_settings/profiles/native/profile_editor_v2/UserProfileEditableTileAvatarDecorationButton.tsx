// Module ID: 16527
// Function ID: 16528
// Name: UserProfileEditableTileAvatarDecorationButton
// Dependencies: [19, 17, 8664, 21, 1188, 575, 5204, 7627, 504, 8670, 8850, 11795, 8661, 16524, 1113, 16525, 9516, 8788, 2]
// Exports: default

// Module 16527 (UserProfileEditableTileAvatarDecorationButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1188 */;
import avatar_decorations_AvatarDecorationUtils from "avatar_decorations/AvatarDecorationUtils" /* 8661 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let size;
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const XLARGE_72 = native.AvatarSizes.XLARGE_72;
const sum = native.AVATAR_SIZE_MAP[XLARGE_72] + 2 * nativeDefault.space.PX_8;
let obj = { emptyRing: size };
size = { position: "absolute", width: sum, height: sum, borderWidth: 2, borderStyle: "dotted", borderColor: nativeDefault.colors.BORDER_NORMAL, borderRadius: nativeDefault.radii.round };
let closure_9 = createStyles.createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarDecorationButton.tsx");

export default function UserProfileEditableTileAvatarDecorationButton(user) {
  let getAvatarDecorationAccessibleValue;
  let intl;
  let items2;
  let obj4;
  let pendingChanges;
  let tmp4Result6;
  user = user.user;
  let analyticsLocations;
  let stateFromStores;
  const disabled = user.disabled;
  const tmp = closure_9();
  analyticsLocations = analyticsLocations(stateFromStores[7])().analyticsLocations;
  let obj = user(stateFromStores[8]);
  const items = [UserProfileSettingsStore];
  stateFromStores = obj.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingAvatarDecoration);
  let obj2 = user(stateFromStores[9]);
  const userAvatarDecoration = obj2.useUserAvatarDecoration({ user });
  let tmp7 = userAvatarDecoration;
  if (undefined !== stateFromStores) {
    tmp7 = stateFromStores;
  }
  stateFromStores = tmp7;
  const tmp2Result = analyticsLocations(stateFromStores[10]);
  const tmp4Result = user(stateFromStores[9]);
  const tmp2ResultResult = tmp2Result(tmp4Result.getProfilePreviewValue({ userValue: userAvatarDecoration, pendingValue: stateFromStores }));
  let skuId;
  const useFetchCollectiblesProduct = user(stateFromStores[11]).useFetchCollectiblesProduct;
  user(stateFromStores[11]);
  if (tmp2ResultResult != null) {
    skuId = tmp2ResultResult.skuId;
  }
  const items1 = [user, tmp7, analyticsLocations];
  const product = useFetchCollectiblesProduct(skuId).product;
  const callback = react.useCallback(() => {
    const obj = avatar_decorations_AvatarDecorationUtils;
    const obj2 = { user, currentAvatarDecoration: stateFromStores, analyticsLocations };
    const result = obj.openAvatarDecorationActionSheet(obj2);
  }, items1);
  const obj3 = { onPress: callback, disabled, accessibilityLabel: intl.string(user(stateFromStores[14]).t["7v0T9P"]), accessibilityValue: getAvatarDecorationAccessibleValue(obj4), children: items2 };
  const tmp2Result2 = analyticsLocations(stateFromStores[13]);
  intl = tmp4(tmp3[14]).intl;
  obj4 = { avatarDecorationPreview: tmp2ResultResult, productName: tmp4Result6.getProductName(product), hasPendingSelection: null != stateFromStores };
  getAvatarDecorationAccessibleValue = user(stateFromStores[15]).getAvatarDecorationAccessibleValue;
  user(stateFromStores[15]);
  let tmp16 = null == tmp2ResultResult;
  const tmp13 = closure_7;
  tmp4Result6 = user(stateFromStores[16]);
  if (tmp16) {
    const obj5 = { style: tmp.emptyRing };
    tmp16 = closure_6(View, obj5);
  }
  items2 = [tmp16, ];
  const obj6 = { source: analyticsLocations(stateFromStores[17]), avatarDecoration: tmp2ResultResult, size: XLARGE_72, animate: false };
  const Avatar = tmp4(tmp3[4]).Avatar;
  items2[1] = closure_6(Avatar, obj6);
  return tmp13(tmp2Result2, obj3);
};
