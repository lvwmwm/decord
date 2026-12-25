// Module ID: 19606
// Function ID: 19607
// Name: ConjureInviteSheet
// Dependencies: [19, 17, 1392, 21, 5398, 575, 19607, 11139, 7876, 7817, 1114, 4499, 7113, 7879, 5925, 7022, 7034, 9767, 8275, 7106, 504, 6021, 5598, 1189, 10854, 5916, 19608, 9431, 2]
// Exports: default

// Module 19606 (ConjureInviteSheet)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import _modDef4499 from "module_4499" /* 4499 */;
import UserUtils from "UserUtils" /* 5598 */;
import useToken from "useToken" /* 5916 */;
import Text_Text from "Text/Text" /* 5925 */;
import NicknameUtils from "NicknameUtils" /* 6021 */;
import ConjureCollaboratorRolesSheetDefault from "ConjureCollaboratorRolesSheet" /* 11139 */;
import useConjureRoleIconColorsDefault from "useConjureRoleIconColors" /* 19608 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
let tmp2;
const ShieldUserIcon2 = tmp2(9431);
function OwnerRow(guildId) {
  let currentUser;
  let items1;
  let items2;
  let items3;
  let items4;
  guildId = guildId.guildId;
  const tmp = closure_9();
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  const obj2 = NicknameUtils;
  const name = obj2.useName(guildId, null, stateFromStores);
  const obj3 = UserUtils;
  const userTag = obj3.useUserTag(stateFromStores, { decoration: "auto" });
  if (null == stateFromStores) {
    return null;
  } else {
    const intl = tmp2(1114).intl;
    const obj4 = { name };
    const formatToPlainStringResult = intl.formatToPlainString(_modDef4499.yKH2Ha, obj4);
    const obj5 = { style: tmp.row, accessible: true, accessibilityLabel: items1.join(", "), children: items2 };
    items1 = [formatToPlainStringResult, , ];
    const intl2 = tmp2(1114).intl;
    items1[1] = intl2.string(_modDef4499.pOV8et);
    items1[2] = userTag;
    const obj6 = { size: native.AvatarSizes.REFRESH_MEDIUM_32, user: stateFromStores, guildId, animate: false };
    const Avatar = tmp2(1189).Avatar;
    items2 = [metroRequire(Avatar, obj6), ];
    const obj7 = { style: tmp.rowText, children: items4 };
    const obj8 = { style: tmp.ownerName, children: items3 };
    const obj9 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: formatToPlainStringResult };
    items3 = [metroRequire(Text_Text.Text, obj9), ];
    const obj10 = { size: "xxs", color: nativeDefault.colors.ICON_FEEDBACK_WARNING };
    const CrownIcon = tmp2(10854).CrownIcon;
    items3[1] = metroRequire(CrownIcon, obj10);
    items4 = [metroImportDefault(View, obj8), ];
    const obj11 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: userTag };
    items4[1] = metroRequire(Text_Text.Text, obj11);
    items2[1] = metroImportDefault(View, obj7);
    return metroImportDefault(View, obj5);
  }
}
function RoleIcon(color) {
  let ShieldUserIcon;
  let icon;
  color = color.color;
  const tmp = closure_9();
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND);
  const tmp6 = useConjureRoleIconColorsDefault(color, token);
  const items = [tmp.roleIcon, ];
  let tmp9 = null != tmp6;
  const tmp8 = View;
  if (tmp9) {
    tmp9 = { backgroundColor: tmp6.circle };
    const obj2 = { backgroundColor: tmp6.circle };
  }
  items[1] = tmp9;
  const obj3 = { style: items, children: metroRequire(ShieldUserIcon, { size: "xs", color: icon }) };
  icon = undefined;
  ShieldUserIcon = ShieldUserIcon2.ShieldUserIcon;
  if (tmp6 != null) {
    icon = tmp6.icon;
  }
  if (icon == null) {
    icon = nativeDefault.colors.ICON_SUBTLE;
  }
  return metroRequire(tmp8, obj3);
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault, Fragment: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { body: obj2, row: obj3, rowText: { flex: 1 }, ownerName: obj4, roleIcon: size };
obj2 = { gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, minHeight: nativeDefault.space.PX_48 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
let closure_9 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureInviteSheet.tsx");

export default function ConjureInviteSheet(guildId) {
  let BottomSheetTitleHeader;
  let TableRow;
  let TableRowIcon;
  let TableSwitchRow;
  let closure_1;
  let collaborationEnabled;
  let error;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let items1;
  let items4;
  let obj10;
  let obj2;
  let obj3;
  let obj5;
  let obj7;
  let obj9;
  let roleIds;
  let roles;
  let saving;
  let setCollaborationEnabled;
  let setRoleIds;
  let showsManageServerDefault;
  guildId = guildId.guildId;
  roleIds = undefined;
  saving = undefined;
  setRoleIds = undefined;
  const projectId = guildId.projectId;
  const tmp = closure_9();
  importDefault = tmp;
  const tmp4 = require("useConjureCollaboratorSettings")(projectId, guildId);
  ({ collaborationEnabled, roleIds } = tmp4);
  ({ roles, saving } = tmp4);
  ({ error, setRoleIds } = tmp4);
  let items = [guildId, roleIds, setRoleIds];
  ({ showsManageServerDefault, setCollaborationEnabled } = tmp4);
  const callback = saving.useCallback(() => {
    const obj = { guildId, initialSelectedRoleIds: roleIds, onSave: setRoleIds };
    return ConjureCollaboratorRolesSheetDefault(obj);
  }, items);
  let obj = { header: closure_6(BottomSheetTitleHeader, obj2), children: closure_7(setRoleIds, obj3) };
  const ActionSheet = guildId(roleIds[8]).ActionSheet;
  obj2 = { title: intl.string(require("module_4499").zUcO9c), subtitle: intl2.string(require("module_4499").OFOZdo) };
  BottomSheetTitleHeader = guildId(roleIds[9]).BottomSheetTitleHeader;
  intl = guildId(roleIds[10]).intl;
  intl2 = guildId(roleIds[10]).intl;
  obj3 = { style: tmp.body, children: items1 };
  let obj4 = { hasIcons: false, children: closure_6(TableSwitchRow, obj5) };
  const TableRowGroup = guildId(roleIds[12]).TableRowGroup;
  obj5 = { label: intl3.string(require("module_4499").hu9tJJ), value: collaborationEnabled, onValueChange: setCollaborationEnabled };
  TableSwitchRow = guildId(roleIds[13]).TableSwitchRow;
  intl3 = guildId(roleIds[10]).intl;
  items1 = [closure_6(TableRowGroup, obj4), , ];
  let tmp6Result = null;
  if (null != error) {
    let obj6 = { accessibilityRole: "alert", children: closure_6(guildId(roleIds[14]).Text, obj7) };
    obj7 = { variant: "body-xs/normal", color: "text-feedback-critical", children: error };
    tmp6Result = tmp6(tmp9, obj6);
  }
  items1[1] = tmp6Result;
  let tmp8Result2 = null;
  if (collaborationEnabled) {
    let mapped;
    const obj8 = { hasIcons: true, children: closure_6(TableRow, obj9) };
    const TableRowGroup2 = tmp7(tmp3[12]).TableRowGroup;
    obj9 = { icon: closure_6(TableRowIcon, obj10), label: intl4.string(require("module_4499").hNgDMY), arrow: true, disabled: saving, onPress: callback };
    TableRow = tmp7(tmp3[15]).TableRow;
    obj10 = { IconComponent: guildId(roleIds[17]).PlusSmallIcon };
    TableRowIcon = tmp7(tmp3[16]).TableRowIcon;
    intl4 = tmp7(tmp3[10]).intl;
    const items2 = [closure_6(TableRowGroup2, obj8), ];
    const obj11 = { title: intl5.string(require("module_4499").TWZLHf) };
    const TableRowGroupTitle = tmp7(tmp3[12]).TableRowGroupTitle;
    intl5 = tmp7(tmp3[10]).intl;
    const items3 = [closure_6(TableRowGroupTitle, obj11), , ];
    const obj12 = { guildId };
    items3[1] = closure_6(OwnerRow, obj12);
    const tmp12 = closure_8;
    if (showsManageServerDefault) {
      const obj13 = { style: tmp.row, children: items4 };
      items4 = [closure_6(RoleIcon, { color: null }), ];
      const obj14 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, style: tmp.rowText, children: intl6.string(require("module_4499").Ukbq9W) };
      const Text = tmp7(tmp3[14]).Text;
      intl6 = tmp7(tmp3[10]).intl;
      items4[1] = closure_6(Text, obj14);
      mapped = tmp8(tmp9, obj13);
    } else {
      mapped = roles.map((children) => {
        let XSmallIcon;
        let intl;
        let items;
        let obj5;
        let obj6;
        let closure_0 = children;
        const obj = { style: closure_1.row, children: items };
        items = [, , ];
        const obj2 = { color: children.colorString };
        items[0] = closure_1_6(RoleIcon, obj2);
        const obj3 = { variant: "body-md/medium", color: "text-strong", lineClamp: 1, style: closure_1.rowText, children: children.name };
        items[1] = closure_1_6(guildId(roleIds[14]).Text, obj3);
        const obj4 = {
          variant: "icon-only",
          size: "sm",
          icon: closure_1_6(XSmallIcon, obj5),
          accessibilityLabel: intl.formatToPlainString(closure_1(roleIds[11]).jzv67E, obj6),
          disabled: saving,
          onPress() {
            let id;
            return setRoleIds(roleIds.filter((item) => item !== id.id));
          }
        };
        const IconButton = guildId(roleIds[18]).IconButton;
        obj5 = { color: closure_1(roleIds[5]).colors.CONTROL_ICON_ONLY_ICON_DEFAULT };
        XSmallIcon = guildId(roleIds[19]).XSmallIcon;
        intl = guildId(roleIds[10]).intl;
        obj6 = { role: children.name };
        items[2] = closure_1_6(IconButton, obj4);
        return closure_1_7(setRoleIds, obj, children.id);
      });
    }
    const obj15 = { children: items2 };
    const obj16 = { children: items3 };
    items3[2] = mapped;
    items2[1] = closure_7(setRoleIds, obj16);
    tmp8Result2 = tmp8(tmp12, obj15);
  }
  items1[2] = tmp8Result2;
  return closure_6(ActionSheet, obj);
};
