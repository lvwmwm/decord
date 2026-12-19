// Module ID: 12613
// Function ID: 12614
// Name: GameOrganizationCantJoinActionSheet
// Dependencies: [19, 5163, 11852, 21, 5736, 12614, 12615, 12616, 1267, 504, 9088, 2706, 10889, 7719, 1114, 5841, 2]
// Exports: default

// Module 12613 (GameOrganizationCantJoinActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import transitionToGuild from "transitionToGuild" /* 9088 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12614 */;
import useGameOrganizationApplicationConfigDefault from "useGameOrganizationApplicationConfig" /* 12615 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5163 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp;
const _modDef2706 = tmp(2706);
const useTrackGameOrganizationInviteJoinImpressionDefault = tmp(12616);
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
      lXyJMS = _modDef2706.lXyJMS;
    } else {
      lXyJMS = _modDef2706["IIR/NZ"];
    }
    const PromoSheet = tmp12(10889).PromoSheet;
    const intl = tmp12(1114).intl;
    const obj4 = { displayNoun };
    const intl2 = tmp12(1114).intl;
    const obj5 = { displayNoun, guildName: tmp3.linkedGuild.name };
    const Button = tmp12(5841).Button;
    if (stateFromStores) {
      const obj6 = { text: intl4.string(_modDef2706.H1wMHV), size: "lg", onPress: tmp15 };
      intl4 = tmp12(1114).intl;
    } else {
      ({ text: intl3.string(guildId(1114).t.cpT0Cq), variant: "secondary", size: "lg", onPress: hideSheet });
      intl3 = tmp12(1114).intl;
    }
    return <PromoSheet header={null} title={intl.formatToPlainString(_modDef2706.DinVUQ, obj4)} description={intl2.formatToPlainString(lXyJMS, obj5)} actions={null} />;
  }
};
