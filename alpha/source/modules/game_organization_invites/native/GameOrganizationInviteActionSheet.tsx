// Module ID: 15423
// Function ID: 15424
// Name: GameOrganizationInviteActionSheet
// Dependencies: [19, 17, 5113, 11567, 21, 5242, 575, 10729, 15424, 15425, 504, 5769, 1266, 15419, 15422, 1113, 2685, 7708, 5761, 5762, 7420, 15426, 15427, 2]
// Exports: default

// Module 15423 (GameOrganizationInviteActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef2685 from "module_2685" /* 2685 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5769 */;
import UserPlaceholderRowDefault from "UserPlaceholderRow" /* 10729 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15422 */;
import useGameOrganizationInviteSuggestionsDefault from "useGameOrganizationInviteSuggestions" /* 15424 */;
import useLinkedGameOrganizationInviteSenderDefault from "useLinkedGameOrganizationInviteSender" /* 15425 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5113 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
function Loading() {
  let tmp;
  const children = [];
  let num = 0;
  do {
    tmp = metroRequire;
    let obj = { row: num };
    let arr = children.push(metroRequire(UserPlaceholderRowDefault, obj, num));
    num = num + 1;
  } while (num < 10);
  return tmp(View, { children });
}
const View = react_native.View;
const days = GameOrganizationInviteConstants.GAME_ORGANIZATION_INVITE_EXPIRY_DAYS;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { header: obj2, centeredText: { textAlign: "center" } };
obj2 = { paddingTop: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInviteActionSheet.tsx");

export default function GameOrganizationInviteActionSheet(guildId) {
  let Stack;
  let applicationId;
  let formatToPlainStringResult;
  let gameOrganizationId;
  let getSendState;
  let handleInvite;
  let hasNoFriends;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let isLoading;
  let items1;
  let items2;
  let items3;
  let obj14;
  let obj3;
  let obj7;
  let search;
  let tmp14Result2;
  let users;
  guildId = guildId.guildId;
  const source = guildId.source;
  const tmp = closure_8();
  ({ isLoading, hasNoFriends, users, search } = useGameOrganizationInviteSuggestionsDefault());
  useGameOrganizationInviteSuggestionsDefault();
  ({ getSendState, handleInvite } = useLinkedGameOrganizationInviteSenderDefault(guildId, source));
  useLinkedGameOrganizationInviteSenderDefault(guildId, source);
  const items = [GuildStore];
  const obj = guildId(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(guildId);
    let prop;
    if (guild != null) {
      prop = guild.linkedGameOrganization;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  });
  const obj2 = { name: guildId(1266).ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET, type: guildId(1266).ImpressionTypes.HALFSHEET, properties: obj3 };
  obj3 = { source, application_id: applicationId, game_organization_id: gameOrganizationId, linked_guild_id: guildId };
  applicationId = undefined;
  const tmp8 = useTrackImpressionDefault;
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  gameOrganizationId = undefined;
  if (stateFromStores != null) {
    gameOrganizationId = stateFromStores.gameOrganizationId;
  }
  tmp8(obj2);
  const tmp6Result = guildId(15419);
  const data = tmp6Result.useLinkedGameOrganization(guildId).data;
  const tmp12 = useLinkedGameOrganizationDisplayNounDefault(guildId);
  if (null != data) {
    const intl2 = tmp6(1113).intl;
    const obj4 = { orgName: data.name, displayNoun: tmp12 };
    formatToPlainStringResult = intl2.formatToPlainString(tmp2(2685).VGOQ4v, obj4);
  } else {
    const intl = tmp6(1113).intl;
    const obj5 = { displayNoun: tmp12 };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(2685).BBk7Qw, obj5);
  }
  const obj6 = { scrollable: true, startExpanded: true, dismissAccessibilityLabel: intl3.string(guildId(1113).t.cpT0Cq), header: closure_7(Stack, obj7), children: tmp14Result2 };
  const ActionSheet = tmp6(7708).ActionSheet;
  intl3 = tmp6(1113).intl;
  obj7 = { spacing: nativeDefault.space.PX_16, style: tmp.header, children: items2 };
  Stack = tmp6(5761).Stack;
  const obj8 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp6(5761).Stack;
  const obj9 = { variant: "heading-md/semibold", color: "text-strong", style: tmp.centeredText, children: intl4.formatToPlainString(_modDef2685.EnTIIr, { displayNoun: tmp12 }) };
  const Heading = tmp6(5762).Heading;
  intl4 = tmp6(1113).intl;
  items1 = [closure_6(Heading, obj9), ];
  const obj10 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.centeredText, children: formatToPlainStringResult };
  items1[1] = closure_6(guildId(5762).Text, obj10);
  items2 = [closure_7(Stack2, obj8), ];
  const obj11 = { spacing: nativeDefault.space.PX_8, children: items3 };
  const Stack3 = tmp6(5761).Stack;
  const obj12 = { size: "md", round: true, onChange: search, placeholder: intl5.formatToPlainString(_modDef2685.cRK6SQ, { displayNoun: tmp12 }) };
  const SearchBar = tmp6(7420).SearchBar;
  intl5 = tmp6(1113).intl;
  items3 = [closure_6(SearchBar, obj12), ];
  let tmp14Result = null;
  if (!isLoading) {
    tmp14Result = null;
    if (!hasNoFriends) {
      const obj13 = { variant: "body-sm/normal", color: "text-subtle", children: intl6.formatToPlainString(_modDef2685.yKyx41, obj14) };
      const Text = tmp6(5762).Text;
      intl6 = tmp6(1113).intl;
      obj14 = { days };
      tmp14Result = tmp14(Text, obj13);
    }
  }
  items3[1] = tmp14Result;
  items2[1] = closure_7(Stack3, obj11);
  if (isLoading) {
    tmp14Result2 = tmp14(Loading, {});
  } else if (hasNoFriends) {
    const obj15 = { displayNoun: tmp12 };
    tmp14Result2 = tmp14(tmp2(15426), obj15);
  } else {
    const obj16 = { users, getSendState, onInvite: handleInvite };
    tmp14Result2 = tmp14(tmp2(15427), obj16);
  }
  return closure_6(ActionSheet, obj6);
};
