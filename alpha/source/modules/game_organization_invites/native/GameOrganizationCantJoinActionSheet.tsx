// Module ID: 12485
// Function ID: 12486
// Name: GameOrganizationCantJoinActionSheet
// Dependencies: [19, 5174, 11665, 21, 5740, 12486, 12487, 12488, 1267, 504, 9088, 2693, 10885, 7722, 1114, 5845, 2]
// Exports: default

// Module 12485 (GameOrganizationCantJoinActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import transitionToGuild from "transitionToGuild" /* 9088 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12486 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12487 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5174 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11665 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp;
const _modDef2693 = tmp(2693);
const useTrackGameOrganizationInviteJoinImpressionDefault = tmp(12488);
function hideSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(hasOwnProperty);
}
({ GAME_ORGANIZATION_CANT_JOIN_ACTION_SHEET_KEY: hasOwnProperty, GameOrganizationCantJoinReasons: metroRequire, GameOrganizationInviteJoinImpressionSteps: metroImportDefault } = GameOrganizationInviteConstants);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationCantJoinActionSheet.tsx");

export default function GameOrganizationCantJoinActionSheet(reason) {
  let ERROR;
  let intl3;
  let intl4;
  reason = reason.reason;
  let guildId;
  const tmp = importDefault;
  let tmp2 = dependencyMap;
  const tmp3 = useResolvedGameOrganizationInviteDefault(reason.code);
  let id;
  const tmp4 = useGameOrganizationApplicationConfigDefault;
  if (tmp3 != null) {
    id = tmp3.application.id;
  }
  guildId = undefined;
  const tmp4Result = tmp4(id);
  if (tmp3 != null) {
    guildId = tmp3.guildId;
  }
  let obj = { invite: tmp3, step: ERROR, type: guildId(1267).ImpressionTypes.HALFSHEET };
  const tmp9 = constants;
  const tmpResult = useTrackGameOrganizationInviteJoinImpressionDefault;
  if (reason === constants.NO_CHARACTERS) {
    ERROR = constants2.NO_CHARACTERS_AVAILABLE;
  } else {
    ERROR = constants2.ERROR;
  }
  tmpResult(obj);
  let obj2 = guildId(504);
  const items = [GuildStore];
  [][0] = guildId;
  const stateFromStores = obj2.useStateFromStores(items, () => {
    const tmp2 = null != guildId && null != GuildStore.getGuild(tmp);
    return tmp2;
  });
  if (null == tmp3) {
    return null;
  } else {
    let lXyJMS;
    const displayNoun = tmp4Result.displayNoun;
    if (reason === tmp9.NO_CHARACTERS) {
      lXyJMS = _modDef2693.lXyJMS;
    } else {
      lXyJMS = _modDef2693["IIR/NZ"];
    }
    const PromoSheet = tmp12(10885).PromoSheet;
    const intl = tmp12(1114).intl;
    const obj4 = { displayNoun };
    const intl2 = tmp12(1114).intl;
    const obj5 = { displayNoun, guildName: tmp3.linkedGuild.name };
    const Button = tmp12(5845).Button;
    if (stateFromStores) {
      const obj6 = { text: intl4.string(_modDef2693.H1wMHV), size: "lg", onPress: tmp15 };
      intl4 = tmp12(1114).intl;
    } else {
      ({ text: intl3.string(guildId(1114).t.cpT0Cq), variant: "secondary", size: "lg", onPress: hideSheet });
      intl3 = tmp12(1114).intl;
    }
    return <PromoSheet header={null} title={intl.formatToPlainString(_modDef2693.DinVUQ, obj4)} description={intl2.formatToPlainString(lXyJMS, obj5)} actions={null} />;
  }
};
