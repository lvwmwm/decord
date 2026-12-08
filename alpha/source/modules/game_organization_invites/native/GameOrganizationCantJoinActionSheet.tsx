// Module ID: 12244
// Function ID: 12245
// Name: GameOrganizationCantJoinActionSheet
// Dependencies: [19, 5060, 11498, 21, 5620, 12245, 12246, 1266, 504, 8944, 2680, 10742, 7598, 1113, 5725, 2]
// Exports: default

// Module 12244 (GameOrganizationCantJoinActionSheet)
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import transitionToGuild from "transitionToGuild" /* 8944 */;
import useResolvedGameOrganizationInviteDefault from "useResolvedGameOrganizationInvite" /* 12245 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5060 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11498 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp;
const _modDef2680 = tmp(2680);
const useTrackGameOrganizationInviteJoinImpressionDefault = tmp(12246);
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
  const tmp = importDefault;
  let tmp2 = dependencyMap;
  const tmp3 = useResolvedGameOrganizationInviteDefault(reason.code);
  let guildId;
  if (tmp3 != null) {
    guildId = tmp3.guildId;
  }
  let obj = { invite: tmp3, step: ERROR, type: guildId(1266).ImpressionTypes.HALFSHEET };
  const tmp6 = constants;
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
    let str = tmp3.displayNoun;
    if (str == null) {
      str = "other";
    }
    if (reason === tmp6.NO_CHARACTERS) {
      lXyJMS = _modDef2680.lXyJMS;
    } else {
      lXyJMS = _modDef2680["IIR/NZ"];
    }
    const PromoSheet = tmp9(10742).PromoSheet;
    const intl = tmp9(1113).intl;
    const obj4 = { displayNoun: str };
    const intl2 = tmp9(1113).intl;
    const obj5 = { displayNoun: str, guildName: tmp3.linkedGuild.name };
    const Button = tmp9(5725).Button;
    if (stateFromStores) {
      const obj6 = { text: intl4.string(_modDef2680.H1wMHV), size: "lg", onPress: tmp12 };
      intl4 = tmp9(1113).intl;
    } else {
      ({ text: intl3.string(guildId(1113).t.cpT0Cq), variant: "secondary", size: "lg", onPress: hideSheet });
      intl3 = tmp9(1113).intl;
    }
    return <PromoSheet header={null} title={intl.formatToPlainString(_modDef2680.DinVUQ, obj4)} description={intl2.formatToPlainString(lXyJMS, obj5)} actions={null} />;
  }
};
