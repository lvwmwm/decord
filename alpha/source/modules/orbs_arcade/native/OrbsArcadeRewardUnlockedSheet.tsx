// Module ID: 17531
// Function ID: 17532
// Name: OrbsArcadeRewardUnlockedSheet
// Dependencies: [19, 17, 17501, 21, 5299, 575, 504, 17502, 17503, 10889, 17532, 1114, 17520, 17510, 17513, 2]
// Exports: default

// Module 17531 (OrbsArcadeRewardUnlockedSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import OrbsArcadeStore from "OrbsArcadeStore" /* 17501 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { chain: obj2 };
obj2 = { marginHorizontal: nativeDefault.space.PX_8 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadeRewardUnlockedSheet.tsx");

export default function OrbsArcadeRewardUnlockedSheet(gameId) {
  let CLAIM;
  let ownedRewardSkuIds;
  let surface;
  let unlockedRewardIds;
  gameId = gameId.gameId;
  let stateFromStores1;
  ({ surface, unlockedRewardIds } = gameId);
  const tmp = closure_7();
  let obj = gameId(stateFromStores1[6]);
  const items = [OrbsArcadeStore];
  const items1 = [gameId];
  const stateFromStores = obj.useStateFromStores(items, () => OrbsArcadeStore.getGame(gameId), items1);
  const items2 = [OrbsArcadeStore];
  const items3 = [gameId];
  const obj2 = gameId(stateFromStores1[6]);
  stateFromStores1 = obj2.useStateFromStores(items2, () => OrbsArcadeStore.getGameStateForGame(gameId), items3);
  const items4 = [OrbsArcadeStore];
  const obj3 = gameId(stateFromStores1[6]);
  const stateFromStores2 = obj3.useStateFromStores(items4, () => ownedRewardSkuIds.ownedRewardSkuIds);
  let rewards;
  const useMemo = stateFromStores2.useMemo;
  if (stateFromStores != null) {
    rewards = stateFromStores.rewards;
  }
  const items5 = [rewards, stateFromStores1, stateFromStores2];
  const memo = useMemo(() => {
    let flag;
    if (stateFromStores != null) {
      const rewards = stateFromStores.rewards;
      flag = rewards.every((item) => {
        const obj = gameId(stateFromStores1[7]);
        const orbsArcadeRewardStatus = obj.getOrbsArcadeRewardStatus(item, closure_1_2, stateFromStores2);
        return orbsArcadeRewardStatus !== gameId(stateFromStores1[8]).OrbsArcadeRewardStatus.LOCKED;
      });
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }, items5);
  if (null == stateFromStores) {
    return null;
  } else {
    let v2ld2SU;
    const tmp2Result = gameId(stateFromStores1[7]);
    const length = tmp2Result.getOrbsArcadeClaimableRewards(stateFromStores.rewards, stateFromStores1).length;
    let str = stateFromStores.name;
    if (str == null) {
      str = "";
    }
    const PromoSheet = tmp2(tmp3[9]).PromoSheet;
    const intl = tmp2(tmp3[11]).intl;
    const string = intl.string;
    if (memo) {
      v2ld2SU = tmp2(tmp3[11]).t["2ld2SU"];
    } else if (length > 1) {
      v2ld2SU = tmp2(tmp3[11]).t.NmSe9v;
    } else {
      v2ld2SU = tmp2(tmp3[11]).t["/xryus"];
    }
    const intl2 = tmp2(tmp3[11]).intl;
    const formatToPlainString = intl2.formatToPlainString;
    const t = tmp2(tmp3[11]).t;
    const obj5 = { gameName: str };
    ({ game: stateFromStores, sheetKey: "OrbsArcadeRewardUnlockedSheet", location: gameId(stateFromStores1[13]).OrbsArcadeCtaLocation.REWARD_UNLOCKED_SHEET, surface, primaryAction: CLAIM, secondaryAction: gameId(stateFromStores1[12]).OrbsArcadeSheetSecondaryAction.CLOSE });
    stateFromStores(stateFromStores1[12]);
    CLAIM = null;
    if (length > 0) {
      CLAIM = tmp2(tmp3[12]).OrbsArcadeSheetPrimaryAction.CLAIM;
    }
    return <PromoSheet gradientColor="blue" illustration={null} title={string(v2ld2SU)} description={formatToPlainString(memo ? t["x+5mCs"] : t.xUeO0j, obj5)} actions={null}>{null}</PromoSheet>;
  }
};
