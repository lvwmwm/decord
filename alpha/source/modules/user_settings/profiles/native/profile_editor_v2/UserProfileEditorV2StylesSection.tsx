// Module ID: 17055
// Function ID: 17056
// Name: UserProfileEditorV2StylesSection
// Dependencies: [19, 17, 1392, 7887, 21, 5398, 575, 504, 2183, 17056, 1114, 17057, 17064, 17067, 17068, 17070, 17073, 17074, 2]
// Exports: default

// Module 17055 (UserProfileEditorV2StylesSection)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl7 from "intl" /* 1114 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2183 */;
import Constants from "Constants" /* 7887 */;
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton" /* 17057 */;
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton" /* 17064 */;
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton" /* 17067 */;
import UserProfileEditableTileDisplayNameStyleButtonDefault from "UserProfileEditableTileDisplayNameStyleButton" /* 17068 */;
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton" /* 17070 */;
import UserProfileEditableTileBannerColorButtonDefault from "UserProfileEditableTileBannerColorButton" /* 17073 */;
import UserProfileEditableTileProfileEffectButtonDefault from "UserProfileEditableTileProfileEffectButton" /* 17074 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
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
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx");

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
  let obj10;
  let obj12;
  let obj14;
  let obj16;
  let obj5;
  ({ guildId, editingDisabled } = arg0);
  const items = [UserStore];
  const tmp = closure_7();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = PremiumUtilsDefault;
  const result = obj2.canUsePremiumProfileCustomization(stateFromStores);
  let tmp8Result = null;
  if (null != stateFromStores) {
    let obj13;
    const obj3 = { style: tmp.container, children: items1 };
    const obj4 = { heading: intl.string(intl7.t.x5CoXR), children: hasOwnProperty(UserProfileEditableTileNameplateButtonDefault, obj5) };
    const EditableTileGroup = tmp2(17056).EditableTileGroup;
    intl = tmp2(1114).intl;
    obj5 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1 = [hasOwnProperty(EditableTileGroup, obj4), , , , ];
    const obj6 = { heading: intl2.string(intl7.t["50Nwpc"]), children: items2 };
    const EditableTileGroup2 = tmp2(17056).EditableTileGroup;
    intl2 = tmp2(1114).intl;
    const obj7 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2 = [hasOwnProperty(UserProfileEditableTileAvatarButtonDefault, obj7), ];
    const obj8 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2[1] = hasOwnProperty(UserProfileEditableTileAvatarDecorationButtonDefault, obj8);
    items1[1] = metroRequire(EditableTileGroup2, obj6);
    let tmp10Result = result;
    const tmp8 = metroRequire;
    const tmp9 = View;
    if (tmp10Result) {
      const obj9 = { heading: intl3.string(intl7.t.NEzEws), showNitroIcon: true, children: hasOwnProperty(UserProfileEditableTileDisplayNameStyleButtonDefault, obj10) };
      const EditableTileGroup3 = tmp2(17056).EditableTileGroup;
      intl3 = tmp2(1114).intl;
      obj10 = { user: stateFromStores, guildId, disabled: editingDisabled };
      tmp10Result = tmp10(EditableTileGroup3, obj9);
    }
    items1[2] = tmp10Result;
    const EditableTileGroup4 = tmp2(17056).EditableTileGroup;
    if (result) {
      const obj11 = { heading: intl5.string(intl7.t.Zenogr), showNitroIcon: true, children: hasOwnProperty(UserProfileEditableTileBannerImageButtonDefault, obj12) };
      intl5 = tmp2(1114).intl;
      obj13 = obj11;
      obj12 = { user: stateFromStores, guildId, disabled: editingDisabled };
    } else {
      obj13 = { heading: intl4.string(intl7.t["/X3fkf"]), children: hasOwnProperty(UserProfileEditableTileBannerColorButtonDefault, obj14) };
      intl4 = tmp2(1114).intl;
      obj14 = { user: stateFromStores, disabled: editingDisabled };
    }
    items1[3] = hasOwnProperty(EditableTileGroup4, obj13);
    const obj15 = { heading: intl6.string(intl7.t["Vfbar/"]), children: hasOwnProperty(UserProfileEditableTileProfileEffectButtonDefault, obj16) };
    const EditableTileGroup5 = tmp2(17056).EditableTileGroup;
    intl6 = tmp2(1114).intl;
    obj16 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1[4] = hasOwnProperty(EditableTileGroup5, obj15);
    tmp8Result = tmp8(tmp9, obj3);
  }
  return tmp8Result;
};
