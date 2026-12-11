// Module ID: 16561
// Function ID: 16562
// Name: UserProfileEditorV2StylesSection
// Dependencies: [19, 17, 10429, 1389, 1081, 7713, 21, 5238, 575, 504, 16562, 1113, 16563, 16570, 16573, 16574, 2]
// Exports: default

// Module 16561 (UserProfileEditorV2StylesSection)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import intl4 from "intl" /* 1113 */;
import Constants from "Constants" /* 7713 */;
import UserProfileEditableTileNameplateButtonDefault from "UserProfileEditableTileNameplateButton" /* 16563 */;
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton" /* 16570 */;
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton" /* 16573 */;
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton" /* 16574 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10429 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
const View = react_native.View;
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
const PROFILE_SIDE_PADDING = Constants.PROFILE_SIDE_PADDING;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { container: obj2 };
obj2 = { paddingHorizontal: PROFILE_SIDE_PADDING, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 };
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2StylesSection.tsx");

export default function UserProfileEditorV2StylesSection(editingDisabled) {
  let currentUser;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let obj4;
  let obj9;
  editingDisabled = editingDisabled.editingDisabled;
  const items = [UserStore];
  const tmp = closure_9();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp6 = null;
  if (null != stateFromStores) {
    tmp6 = null;
    if (tmp5 !== constants.GUILD) {
      const obj2 = { style: tmp.container, children: items1 };
      const obj3 = { heading: intl.string(intl4.t.x5CoXR), children: metroImportDefault(UserProfileEditableTileNameplateButtonDefault, obj4) };
      const EditableTileGroup = tmp2(16562).EditableTileGroup;
      intl = tmp2(1113).intl;
      obj4 = { user: stateFromStores, disabled: editingDisabled };
      items1 = [metroImportDefault(EditableTileGroup, obj3), , ];
      const obj5 = { heading: intl2.string(intl4.t["50Nwpc"]), children: items2 };
      const EditableTileGroup2 = tmp2(16562).EditableTileGroup;
      intl2 = tmp2(1113).intl;
      const obj6 = { user: stateFromStores, disabled: editingDisabled };
      items2 = [metroImportDefault(UserProfileEditableTileAvatarButtonDefault, obj6), ];
      const obj7 = { user: stateFromStores, disabled: editingDisabled };
      items2[1] = metroImportDefault(UserProfileEditableTileAvatarDecorationButtonDefault, obj7);
      items1[1] = metroImportAll(EditableTileGroup2, obj5);
      const obj8 = { heading: intl3.string(intl4.t.Zenogr), showNitroIcon: true, children: metroImportDefault(UserProfileEditableTileBannerImageButtonDefault, obj9) };
      const EditableTileGroup3 = tmp2(16562).EditableTileGroup;
      intl3 = tmp2(1113).intl;
      obj9 = { user: stateFromStores, disabled: editingDisabled };
      items1[2] = metroImportDefault(EditableTileGroup3, obj8);
      tmp6 = metroImportAll(View, obj2);
    }
  }
  return tmp6;
};
