// Module ID: 15325
// Function ID: 15326
// Name: GameOrganizationInviteActionSheet
// Dependencies: [19, 17, 15267, 5057, 21, 5186, 575, 10661, 15326, 15327, 504, 5715, 1266, 15323, 1113, 2678, 7651, 5707, 5708, 7364, 15328, 15329, 2]
// Exports: default

// Module 15325 (GameOrganizationInviteActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import useTrackImpressionDefault from "useTrackImpression" /* 5715 */;
import UserPlaceholderRowDefault from "UserPlaceholderRow" /* 10661 */;
import useGameOrganizationInviteSuggestionsDefault from "useGameOrganizationInviteSuggestions" /* 15326 */;
import useLinkedGameOrganizationInviteSenderDefault from "useLinkedGameOrganizationInviteSender" /* 15327 */;
import react from "react" /* 19 */;
import GameOrganizationStore from "GameOrganizationStore" /* 15267 */;
import GuildStore from "GuildStore" /* 5057 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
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
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { header: obj2, centeredText: { textAlign: "center" } };
obj2 = { paddingTop: nativeDefault.space.PX_16 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInviteActionSheet.tsx");

export default function GameOrganizationInviteActionSheet(guildId) {
  let EnTIIr;
  let Stack;
  let applicationId;
  let cRK6SQ;
  let formatToPlainString2Result;
  let formatToPlainString3;
  let formatToPlainString4;
  let gameOrganizationId;
  let getSendState;
  let handleInvite;
  let hasNoFriends;
  let intl3;
  let isLoading;
  let items3;
  let items4;
  let obj3;
  let obj7;
  let search;
  let str2;
  let str3;
  let str4;
  let tmp14Result;
  let users;
  guildId = guildId.guildId;
  const source = guildId.source;
  const tmp = closure_8();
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
  const tmp6Result = guildId(15323);
  const data = tmp6Result.useLinkedGameOrganization(guildId).data;
  const items1 = [GameOrganizationStore];
  const items2 = [guildId];
  const tmp6Result2 = guildId(504);
  const stateFromStores1 = tmp6Result2.useStateFromStores(items1, () => GameOrganizationStore.getDisplayNounByGuildId(guildId), items2);
  if (null != data) {
    const intl2 = tmp6(1113).intl;
    const formatToPlainString2 = intl2.formatToPlainString;
    const obj4 = { orgName: data.name, displayNoun: str2 };
    str2 = stateFromStores1;
    const VGOQ4v = tmp2(2678).VGOQ4v;
    if (stateFromStores1 == null) {
      str2 = "other";
    }
    formatToPlainString2Result = formatToPlainString2(VGOQ4v, obj4);
  } else {
    const intl = tmp6(1113).intl;
    const formatToPlainString = intl.formatToPlainString;
    let str = stateFromStores1;
    const BBk7Qw = tmp2(2678).BBk7Qw;
    if (stateFromStores1 == null) {
      str = "other";
    }
    const obj5 = { displayNoun: str };
    formatToPlainString2Result = formatToPlainString(BBk7Qw, obj5);
  }
  const obj6 = { scrollable: true, startExpanded: true, dismissAccessibilityLabel: intl3.string(guildId(1113).t.cpT0Cq), header: closure_7(Stack, obj7), children: tmp14Result };
  const ActionSheet = tmp6(7651).ActionSheet;
  intl3 = tmp6(1113).intl;
  obj7 = { spacing: nativeDefault.space.PX_16, style: tmp.header, children: items4 };
  Stack = tmp6(5707).Stack;
  const obj8 = { spacing: nativeDefault.space.PX_4, children: items3 };
  const Stack2 = tmp6(5707).Stack;
  const obj9 = { variant: "heading-lg/semibold", color: "mobile-text-heading-primary", style: tmp.centeredText, children: formatToPlainString3(EnTIIr, { displayNoun: str3 }) };
  const Heading = tmp6(5708).Heading;
  const intl4 = tmp6(1113).intl;
  formatToPlainString3 = intl4.formatToPlainString;
  str3 = stateFromStores1;
  EnTIIr = tmp2(2678).EnTIIr;
  if (stateFromStores1 == null) {
    str3 = "other";
  }
  items3 = [closure_6(Heading, obj9), ];
  const obj10 = { variant: "body-sm/medium", color: "text-muted", style: tmp.centeredText, children: formatToPlainString2Result };
  items3[1] = closure_6(guildId(5708).Text, obj10);
  items4 = [closure_7(Stack2, obj8), ];
  const obj11 = { size: "md", round: true, onChange: search, placeholder: formatToPlainString4(cRK6SQ, { displayNoun: str4 }) };
  const SearchBar = tmp6(7364).SearchBar;
  const intl5 = tmp6(1113).intl;
  formatToPlainString4 = intl5.formatToPlainString;
  str4 = stateFromStores1;
  cRK6SQ = tmp2(2678).cRK6SQ;
  if (stateFromStores1 == null) {
    str4 = "other";
  }
  items4[1] = closure_6(SearchBar, obj11);
  if (isLoading) {
    tmp14Result = tmp14(Loading, {});
  } else if (hasNoFriends) {
    const obj12 = { displayNoun: stateFromStores1 };
    tmp14Result = tmp14(tmp2(15328), obj12);
  } else {
    const obj13 = { users, getSendState, onInvite: handleInvite };
    tmp14Result = tmp14(tmp2(15329), obj13);
  }
  return closure_6(ActionSheet, obj6);
};
