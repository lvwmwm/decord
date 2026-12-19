// Module ID: 12506
// Function ID: 12507
// Name: GameOrganizationInvitePickerActionSheet
// Dependencies: [19, 17, 11852, 21, 5299, 575, 12507, 12508, 5826, 6023, 7748, 5827, 7015, 12509, 12520, 5834, 1267, 1114, 2706, 7776, 5499, 2]
// Exports: default

// Module 12506 (GameOrganizationInvitePickerActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef2706 from "module_2706" /* 2706 */;
import UserUtilsDefault from "UserUtils" /* 5499 */;
import Stack_Stack from "Stack/Stack" /* 5826 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5834 */;
import FastImageDefault from "FastImage" /* 6023 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import useGameOrganizationGameDefault from "useGameOrganizationGame" /* 12507 */;
import getGameOrganizationGameDisplay from "getGameOrganizationGameDisplay" /* 12508 */;
import GameOrganizationInvitePickerRowDefault from "GameOrganizationInvitePickerRow" /* 12509 */;
import useGameOrganizationInvitePickerDefault from "useGameOrganizationInvitePicker" /* 12520 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

let importDefault, organization;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let size;
let tmp2;
const AssetRegistryDefault = tmp2(7748);
function GameSection(arg0) {
  let gameOrganizations;
  let group;
  let items;
  let items1;
  let onInvite;
  let tmp2Result;
  let tmp5Result;
  let userId;
  ({ group, userId: require, onInvite: importDefault } = arg0);
  const application = group.application;
  const tmp = closure_7();
  const tmp4 = useGameOrganizationGameDefault(application.id);
  let obj = getGameOrganizationGameDisplay;
  const gameOrganizationGameIconURL = obj.getGameOrganizationGameIconURL(application, tmp4, nativeDefault.space.PX_16);
  const obj2 = { spacing: nativeDefault.space.PX_8, children: items1 };
  const Stack = Stack_Stack.Stack;
  const obj3 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: items };
  const Stack2 = Stack_Stack.Stack;
  const tmp9 = FastImageDefault;
  if (null != gameOrganizationGameIconURL) {
    tmp2Result = { uri: gameOrganizationGameIconURL };
    const obj4 = { uri: gameOrganizationGameIconURL };
  } else {
    tmp2Result = AssetRegistryDefault;
  }
  items = [, ];
  const obj5 = { source: tmp2Result, style: tmp.gameIcon };
  items[0] = closure_5(tmp9, obj5);
  const obj6 = { accessibilityRole: "header", variant: "body-sm/medium", color: "text-muted", children: tmp5Result.getGameOrganizationGameName(application, tmp4) };
  const Text = tmp5(5827).Text;
  tmp5Result = getGameOrganizationGameDisplay;
  items[1] = closure_5(Text, obj6);
  items1 = [closure_6(Stack2, obj3), ];
  const obj7 = {
    hasIcons: true,
    children: gameOrganizations.map((organization) => {
      organization = organization.organization;
      const obj = { organization, userId: require, onInvite: importDefault };
      return hasOwnProperty(GameOrganizationInvitePickerRowDefault, obj, organization.id);
    })
  };
  gameOrganizations = group.gameOrganizations;
  const TableRowGroup = tmp5(7015).TableRowGroup;
  items1[1] = closure_5(TableRowGroup, obj7);
  return closure_6(Stack, obj2);
}
const ActivityIndicator = react_native.ActivityIndicator;
const days = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_EXPIRY_DAYS;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, centeredText: { textAlign: "center" }, gameIcon: size, sections: obj3, status: obj4 };
obj2 = { paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.xs };
obj3 = { paddingTop: nativeDefault.space.PX_16 };
obj4 = { paddingVertical: nativeDefault.space.PX_24 };
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInvitePickerActionSheet.tsx");

export default function GameOrganizationInvitePickerActionSheet(userId) {
  let Stack2;
  let c1;
  let error;
  let formatToPlainString;
  let groups;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let items1;
  let items2;
  let obj10;
  let obj7;
  let onInvite;
  let tmp15;
  let tmp8;
  let tmp9;
  let txHfjn;
  let user;
  userId = userId.userId;
  const source = userId.source;
  importDefault = undefined;
  const tmp = closure_7();
  ({ groups, handleInvite: c1, user, error } = useGameOrganizationInvitePickerDefault(userId, source));
  let obj = { name: userId(1267).ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET, type: userId(1267).ImpressionTypes.HALFSHEET, properties: { source } };
  useGameOrganizationInvitePickerDefault(userId, source);
  const tmp5 = useTrackImpressionDefault;
  tmp5(obj);
  if (null == groups) {
    let tmp13;
    let tmp11;
    if (null != error) {
      const obj2 = { variant: "body-sm/medium", color: "text-muted", style: items, children: intl2.string(userId(1114).t.fEptJP) };
      items = [, ];
      ({ centeredText: arr2[0], status: arr2[1] } = tmp);
      const Text2 = tmp6(5827).Text;
      intl2 = tmp6(1114).intl;
      tmp13 = closure_5(Text2, obj2);
      tmp11 = closure_5;
    } else {
      tmp11 = closure_5;
      const obj3 = { style: tmp.status };
      tmp13 = closure_5(ActivityIndicator, obj3);
    }
    tmp8 = tmp11;
    tmp9 = tmp13;
  } else if (0 === groups.length) {
    const obj4 = { variant: "body-sm/medium", color: "text-muted", style: items1, children: intl.string(_modDef2706.v7A3HG) };
    items1 = [, ];
    ({ centeredText: arr[0], status: arr[1] } = tmp);
    const Text = tmp6(5827).Text;
    intl = tmp6(1114).intl;
    tmp9 = closure_5(Text, obj4);
    tmp8 = closure_5;
  } else {
    tmp8 = closure_5;
    const obj5 = {
      spacing: nativeDefault.space.PX_24,
      style: tmp.sections,
      children: groups.map((group) => {
          const obj = { group, userId, onInvite };
          return hasOwnProperty(GameSection, obj, group.application.id);
        })
    };
    const Stack = tmp6(5826).Stack;
    tmp9 = closure_5(Stack, obj5);
  }
  const obj6 = { scrollable: true, dismissAccessibilityLabel: intl3.string(userId(1114).t.cpT0Cq), header: tmp15(Stack2, obj7), children: tmp9 };
  const ActionSheet = tmp6(7776).ActionSheet;
  intl3 = tmp6(1114).intl;
  obj7 = { spacing: nativeDefault.space.PX_4, style: tmp.header, children: items2 };
  Stack2 = tmp6(5826).Stack;
  const obj8 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.centeredText, children: intl4.string(_modDef2706["v5/qxX"]) };
  const Heading = tmp6(5827).Heading;
  intl4 = tmp6(1114).intl;
  items2 = [tmp8(Heading, obj8), ];
  const obj9 = { variant: "body-sm/medium", color: "text-muted", style: tmp.centeredText, children: formatToPlainString(txHfjn, obj10) };
  const Text3 = tmp6(5827).Text;
  const intl5 = tmp6(1114).intl;
  formatToPlainString = intl5.formatToPlainString;
  txHfjn = tmp2(2706).txHfjn;
  const tmp2Result = UserUtilsDefault;
  let str = tmp2Result.getName(user);
  tmp15 = closure_6;
  if (str == null) {
    str = "";
  }
  obj10 = { username: str, days };
  items2[1] = tmp8(Text3, obj9);
  return tmp8(ActionSheet, obj6);
};
