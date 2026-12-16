// Module ID: 16703
// Function ID: 16704
// Name: UserProfileEditorV2StylesSection
// Dependencies: [19, 17, 1390, 7789, 21, 5310, 575, 504, 2181, 16704, 1114, 16705, 16712, 16715, 16716, 16718, 16721, 16722, 2]
// Exports: default

// Module 16703 (UserProfileEditorV2StylesSection)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2181 */;
import Constants from "Constants" /* 7789 */;
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton" /* 16705 */;
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton" /* 16712 */;
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton" /* 16715 */;
import UserProfileEditableTileDisplayNameStyleButtonDefault from "UserProfileEditableTileDisplayNameStyleButton" /* 16716 */;
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton" /* 16718 */;
import UserProfileEditableTileBannerColorButtonDefault from "UserProfileEditableTileBannerColorButton" /* 16721 */;
import UserProfileEditableTileProfileEffectButtonDefault from "UserProfileEditableTileProfileEffectButton" /* 16722 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
const PROFILE_SIDE_PADDING = Constants.PROFILE_SIDE_PADDING;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { container: obj2 };
obj2 = { paddingHorizontal: PROFILE_SIDE_PADDING, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx");

export default function UserProfileEditorV2StylesSection(arg0) {
  let currentUser;
  let editingDisabled;
  let guildId;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items1;
  let items2;
  let obj11;
  let obj13;
  let obj15;
  let obj4;
  let obj9;
  ({ guildId, editingDisabled } = arg0);
  const items = [UserStore];
  const tmp = closure_7();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  PremiumUtilsDefault;
  let tmp9Result = null;
  if (null != stateFromStores) {
    let obj12;
    const obj2 = { style: tmp.container, children: items1 };
    const obj3 = { heading: intl.string(intl7.t.x5CoXR), children: hasOwnProperty(UserProfileEditableTileNameplateButtonDefault, obj4) };
    const EditableTileGroup = tmp2(16704).EditableTileGroup;
    intl = tmp2(1114).intl;
    obj4 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1 = [hasOwnProperty(EditableTileGroup, obj3), , , , ];
    const obj5 = { heading: intl2.string(intl7.t["50Nwpc"]), children: items2 };
    const EditableTileGroup2 = tmp2(16704).EditableTileGroup;
    intl2 = tmp2(1114).intl;
    const obj6 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2 = [hasOwnProperty(UserProfileEditableTileAvatarButtonDefault, obj6), ];
    const obj7 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2[1] = hasOwnProperty(UserProfileEditableTileAvatarDecorationButtonDefault, obj7);
    items1[1] = metroRequire(EditableTileGroup2, obj5);
    const obj8 = { heading: intl3.string(intl7.t.NEzEws), showNitroIcon: true, children: hasOwnProperty(UserProfileEditableTileDisplayNameStyleButtonDefault, obj9) };
    const EditableTileGroup3 = tmp2(16704).EditableTileGroup;
    intl3 = tmp2(1114).intl;
    obj9 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1[2] = hasOwnProperty(EditableTileGroup3, obj8);
    const EditableTileGroup4 = tmp2(16704).EditableTileGroup;
    const tmp10 = View;
    const tmp9 = metroRequire;
    if (tmp7) {
      const obj10 = { heading: intl5.string(intl7.t.Zenogr), showNitroIcon: true, children: hasOwnProperty(UserProfileEditableTileBannerImageButtonDefault, obj11) };
      intl5 = tmp2(1114).intl;
      obj12 = obj10;
      obj11 = { user: stateFromStores, guildId, disabled: editingDisabled };
    } else {
      obj12 = { heading: intl4.string(intl7.t["/X3fkf"]), children: hasOwnProperty(UserProfileEditableTileBannerColorButtonDefault, obj13) };
      intl4 = tmp2(1114).intl;
      obj13 = { user: stateFromStores, disabled: editingDisabled };
    }
    items1[3] = hasOwnProperty(EditableTileGroup4, obj12);
    const obj14 = { heading: intl6.string(intl7.t["Vfbar/"]), children: hasOwnProperty(UserProfileEditableTileProfileEffectButtonDefault, obj15) };
    const EditableTileGroup5 = tmp2(16704).EditableTileGroup;
    intl6 = tmp2(1114).intl;
    obj15 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1[4] = hasOwnProperty(EditableTileGroup5, obj14);
    tmp9Result = tmp9(tmp10, obj2);
  }
  return tmp9Result;
};
