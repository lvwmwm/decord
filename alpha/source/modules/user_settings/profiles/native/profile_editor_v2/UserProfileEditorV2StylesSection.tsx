// Module ID: 16519
// Function ID: 16520
// Name: UserProfileEditorV2StylesSection
// Dependencies: [19, 17, 10393, 1389, 1081, 7679, 21, 5204, 575, 504, 16520, 1113, 16521, 16527, 16528, 2]
// Exports: default

// Module 16519 (UserProfileEditorV2StylesSection)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import intl3 from "intl" /* 1113 */;
import Constants from "Constants" /* 7679 */;
import UserProfileEditableTileAvatarButtonDefault from "UserProfileEditableTileAvatarButton" /* 16521 */;
import UserProfileEditableTileAvatarDecorationButtonDefault from "UserProfileEditableTileAvatarDecorationButton" /* 16527 */;
import UserProfileEditableTileBannerImageButtonDefault from "UserProfileEditableTileBannerImageButton" /* 16528 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10393 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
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
  let items1;
  let items2;
  let obj7;
  editingDisabled = editingDisabled.editingDisabled;
  const items = [UserStore];
  const tmp = closure_9();
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp6 = null;
  if (null != stateFromStores) {
    tmp6 = null;
    if (tmp5 !== constants.GUILD) {
      const obj2 = { style: tmp.container, children: items2 };
      const obj3 = { heading: intl.string(intl3.t["50Nwpc"]), children: items1 };
      const EditableTileGroup = tmp2(16520).EditableTileGroup;
      intl = tmp2(1113).intl;
      const obj4 = { user: stateFromStores, disabled: editingDisabled };
      items1 = [metroImportDefault(UserProfileEditableTileAvatarButtonDefault, obj4), ];
      const obj5 = { user: stateFromStores, disabled: editingDisabled };
      items1[1] = metroImportDefault(UserProfileEditableTileAvatarDecorationButtonDefault, obj5);
      items2 = [metroImportAll(EditableTileGroup, obj3), ];
      const obj6 = { heading: intl2.string(intl3.t.Zenogr), showNitroIcon: true, children: metroImportDefault(UserProfileEditableTileBannerImageButtonDefault, obj7) };
      const EditableTileGroup2 = tmp2(16520).EditableTileGroup;
      intl2 = tmp2(1113).intl;
      obj7 = { user: stateFromStores, disabled: editingDisabled };
      items2[1] = metroImportDefault(EditableTileGroup2, obj6);
      tmp6 = metroImportAll(View, obj2);
    }
  }
  return tmp6;
};
