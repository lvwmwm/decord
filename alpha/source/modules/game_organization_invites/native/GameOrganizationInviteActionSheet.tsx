// Module ID: 15364
// Function ID: 15365
// Name: GameOrganizationInviteActionSheet
// Dependencies: [19, 17, 5075, 21, 5204, 575, 10684, 15365, 15366, 504, 5732, 1266, 15360, 15363, 1113, 2681, 7669, 5724, 5725, 7381, 15367, 15368, 2]
// Exports: default

// Module 15364 (GameOrganizationInviteActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef2681 from "module_2681" /* 2681 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5732 */;
import UserPlaceholderRowDefault from "UserPlaceholderRow" /* 10684 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15363 */;
import useGameOrganizationInviteSuggestionsDefault from "useGameOrganizationInviteSuggestions" /* 15365 */;
import useLinkedGameOrganizationInviteSenderDefault from "useLinkedGameOrganizationInviteSender" /* 15366 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5075 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
function Loading() {
  let tmp;
  const children = [];
  let num = 0;
  do {
    tmp = hasOwnProperty;
    let obj = { row: num };
    let arr = children.push(hasOwnProperty(UserPlaceholderRowDefault, obj, num));
    num = num + 1;
  } while (num < 10);
  return tmp(View, { children });
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { header: obj2, centeredText: { textAlign: "center" } };
obj2 = { paddingTop: nativeDefault.space.PX_16 };
let closure_7 = createStyles.createStyles(obj);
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
  let isLoading;
  let items1;
  let items2;
  let obj3;
  let obj7;
  let search;
  let tmp14Result;
  let users;
  guildId = guildId.guildId;
  const source = guildId.source;
  const tmp = closure_7();
  ({ users, isLoading, hasNoFriends, search } = useGameOrganizationInviteSuggestionsDefault());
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
  const tmp6Result = guildId(15360);
  const data = tmp6Result.useLinkedGameOrganization(guildId).data;
  const tmp12 = useLinkedGameOrganizationDisplayNounDefault(guildId);
  if (null != data) {
    const intl2 = tmp6(1113).intl;
    const obj4 = { orgName: data.name, displayNoun: tmp12 };
    formatToPlainStringResult = intl2.formatToPlainString(tmp2(2681).VGOQ4v, obj4);
  } else {
    const intl = tmp6(1113).intl;
    const obj5 = { displayNoun: tmp12 };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(2681).BBk7Qw, obj5);
  }
  const obj6 = { scrollable: true, startExpanded: true, dismissAccessibilityLabel: intl3.string(guildId(1113).t.cpT0Cq), header: closure_6(Stack, obj7), children: tmp14Result };
  const ActionSheet = tmp6(7669).ActionSheet;
  intl3 = tmp6(1113).intl;
  obj7 = { spacing: nativeDefault.space.PX_16, style: tmp.header, children: items2 };
  Stack = tmp6(5724).Stack;
  const obj8 = { spacing: nativeDefault.space.PX_4, children: items1 };
  const Stack2 = tmp6(5724).Stack;
  const obj9 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.centeredText, children: intl4.formatToPlainString(_modDef2681.EnTIIr, { displayNoun: tmp12 }) };
  const Heading = tmp6(5725).Heading;
  intl4 = tmp6(1113).intl;
  items1 = [closure_5(Heading, obj9), ];
  const obj10 = { variant: "body-sm/medium", color: "text-muted", style: tmp.centeredText, children: formatToPlainStringResult };
  items1[1] = closure_5(guildId(5725).Text, obj10);
  items2 = [closure_6(Stack2, obj8), ];
  const obj11 = { size: "md", round: true, onChange: search, placeholder: intl5.formatToPlainString(_modDef2681.cRK6SQ, { displayNoun: tmp12 }) };
  const SearchBar = tmp6(7381).SearchBar;
  intl5 = tmp6(1113).intl;
  items2[1] = closure_5(SearchBar, obj11);
  if (isLoading) {
    tmp14Result = tmp14(Loading, {});
  } else if (hasNoFriends) {
    const obj12 = { displayNoun: tmp12 };
    tmp14Result = tmp14(tmp2(15367), obj12);
  } else {
    const obj13 = { users, getSendState, onInvite: handleInvite };
    tmp14Result = tmp14(tmp2(15368), obj13);
  }
  return closure_5(ActionSheet, obj6);
};
