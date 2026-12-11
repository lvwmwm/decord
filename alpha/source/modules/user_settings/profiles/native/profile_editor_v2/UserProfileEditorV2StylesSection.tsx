// Module ID: 16579
// Function ID: 16580
// Name: UserProfileEditorV2StylesSection
// Dependencies: [19, 17, 1389, 7718, 21, 5242, 575, 504, 16580, 1113, 16581, 16588, 16591, 16592, 16595, 2]
// Exports: default

// Module 16579 (UserProfileEditorV2StylesSection)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import Constants from "Constants" /* 7718 */;
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton" /* 16581 */;
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton" /* 16588 */;
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton" /* 16591 */;
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton" /* 16592 */;
import UserProfileEditableTileProfileEffectButtonDefault from "UserProfileEditableTileProfileEffectButton" /* 16595 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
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
  let items1;
  let items2;
  let obj11;
  let obj4;
  let obj9;
  ({ guildId, editingDisabled } = arg0);
  const items = [UserStore];
  const tmp = closure_7();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp5 = null;
  if (null != stateFromStores) {
    const obj2 = { style: tmp.container, children: items1 };
    const obj3 = { heading: intl.string(intl5.t.x5CoXR), children: hasOwnProperty(UserProfileEditableTileNameplateButtonDefault, obj4) };
    const EditableTileGroup = tmp2(16580).EditableTileGroup;
    intl = tmp2(1113).intl;
    obj4 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1 = [hasOwnProperty(EditableTileGroup, obj3), , , ];
    const obj5 = { heading: intl2.string(intl5.t["50Nwpc"]), children: items2 };
    const EditableTileGroup2 = tmp2(16580).EditableTileGroup;
    intl2 = tmp2(1113).intl;
    const obj6 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2 = [hasOwnProperty(UserProfileEditableTileAvatarButtonDefault, obj6), ];
    const obj7 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items2[1] = hasOwnProperty(UserProfileEditableTileAvatarDecorationButtonDefault, obj7);
    items1[1] = metroRequire(EditableTileGroup2, obj5);
    const obj8 = { heading: intl3.string(intl5.t.Zenogr), showNitroIcon: true, children: hasOwnProperty(UserProfileEditableTileBannerImageButtonDefault, obj9) };
    const EditableTileGroup3 = tmp2(16580).EditableTileGroup;
    intl3 = tmp2(1113).intl;
    obj9 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1[2] = hasOwnProperty(EditableTileGroup3, obj8);
    const obj10 = { heading: intl4.string(intl5.t["Vfbar/"]), children: hasOwnProperty(UserProfileEditableTileProfileEffectButtonDefault, obj11) };
    const EditableTileGroup4 = tmp2(16580).EditableTileGroup;
    intl4 = tmp2(1113).intl;
    obj11 = { user: stateFromStores, guildId, disabled: editingDisabled };
    items1[3] = hasOwnProperty(EditableTileGroup4, obj10);
    tmp5 = metroRequire(View, obj2);
  }
  return tmp5;
};
