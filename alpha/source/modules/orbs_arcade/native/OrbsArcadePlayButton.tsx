// Module ID: 17177
// Function ID: 17178
// Name: OrbsArcadePlayButton
// Dependencies: [19, 17, 9727, 17154, 21, 5242, 1113, 8763, 575, 5762, 5781, 17178, 7666, 17179, 504, 17180, 17163, 5671, 17181, 17155, 5776, 5777, 2]
// Exports: default

// Module 17177 (OrbsArcadePlayButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Text_Text from "Text/Text" /* 5762 */;
import ButtonConstants from "ButtonConstants" /* 5781 */;
import QuestHomeNavigationStore2 from "QuestHomeNavigationStore" /* 9727 */;
import OrbsArcadeAnalytics from "OrbsArcadeAnalytics" /* 17163 */;
import launchOrbsArcadeGameDefault from "launchOrbsArcadeGame" /* 17181 */;
import react from "react" /* 19 */;
import OrbsArcadeStore from "OrbsArcadeStore" /* 17154 */;
import createStyles from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const QuestHomeNavigationStore = QuestHomeNavigationStore2;

function OrbsArcadePaidPlayLabel(size) {
  size = size.size;
  const orbCost = size.orbCost;
  const tmp = closure_9();
  let closure_1 = tmp;
  const intl = size(1113).intl;
  const obj = {
    count: orbCost,
    orbIconHook() {
      const OrbsIcon = size(dependencyMap[7]).OrbsIcon;
      return <OrbsIcon key="orbs-icon" size="xs" color={closure_1(dependencyMap[8]).colors.CONTROL_PRIMARY_TEXT_DEFAULT} />;
    }
  };
  const formatResult = intl.format(size(1113).t.oSWYca, obj);
  let arr = formatResult;
  if (!Array.isArray(formatResult)) {
    const items = [formatResult];
    arr = items;
  }
  return <View style={tmp.paidPlayLabel}>{arr.map((children, index) => {
    let tmp7;
    if (typeof children === "string") {
      const Text = Text_Text.Text;
      tmp7 = <Text key={arg1} style={closure_1.paidPlayText} variant={ButtonConstants.getButtonDefaultTextVariant(size)} color="control-primary-text-default" lineClamp={1}>{arg0}</Text>;
    } else {
      tmp7 = children;
    }
    return tmp7;
  })}</View>;
}
const View = react_native.View;
const QuestHomeSection = QuestHomeNavigationStore2.QuestHomeSection;
const jsx = Fragment.jsx;
let closure_9 = createStyles.createStyles({ paidPlayLabel: { flexDirection: "row", alignItems: "center" }, paidPlayText: { flexShrink: 1 } });
let size = size_mod;
let result = size.fileFinishedImporting("modules/orbs_arcade/native/OrbsArcadePlayButton.tsx");

export default function OrbsArcadePlayButton(game) {
  let canAffordPlay;
  let isPaidPlay;
  let surface;
  let tmp18Result;
  let tmp18Result1;
  let tmp5Result3;
  let tmp5Result4;
  game = game.game;
  let DEFAULT_BUTTON_SIZE = game.size;
  if (DEFAULT_BUTTON_SIZE === undefined) {
    DEFAULT_BUTTON_SIZE = game(surface[10]).DEFAULT_BUTTON_SIZE;
  }
  const _location = game.location;
  surface = game.surface;
  const analyticsLocations = _location(surface[12])().analyticsLocations;
  const tmp4 = _location(surface[13])(game);
  let text = tmp4.text;
  ({ isPaidPlay, canAffordPlay } = tmp4);
  let obj = game(surface[14]);
  const items = [OrbsArcadeStore];
  const items1 = [game.id];
  const stateFromStores = obj.useStateFromStores(items, () => OrbsArcadeStore.getGameStateForGame(game.id), items1);
  const tmp7 = _location(surface[15])(game, stateFromStores);
  let obj2 = game(surface[14]);
  const items2 = [OrbsArcadeStore];
  const items3 = [game.id];
  const items4 = [game, _location, surface];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => OrbsArcadeStore.isLaunchingGame(game.id), items3);
  const items5 = [game, analyticsLocations, _location, surface];
  const callback = analyticsLocations.useCallback(() => {
    const obj = OrbsArcadeAnalytics;
    const result = obj.trackOrbsArcadeCtaClicked(game, OrbsArcadeAnalytics.OrbsArcadeCta.EARN_ORBS, _location, surface);
    const obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideActionSheet();
    const obj3 = { scrollToSection: QuestHomeSection.QUESTS };
    QuestHomeNavigationStore.setState(obj3);
  }, items4);
  const callback1 = analyticsLocations.useCallback(() => {
    const obj = OrbsArcadeAnalytics;
    const result = obj.trackOrbsArcadeCtaClicked(game, OrbsArcadeAnalytics.OrbsArcadeCta.PLAY, _location, surface);
    launchOrbsArcadeGameDefault(game, analyticsLocations, surface);
  }, items5);
  if (null != stateFromStores) {
    const tmp5Result = game(surface[19]);
    if (tmp5Result.mustClaimOrbsArcadeRewardsToPlay(stateFromStores)) {
      const Button2 = tmp5(tmp3[20]).Button;
      const intl3 = tmp5(tmp3[6]).intl;
      const formatToPlainString2 = intl3.formatToPlainString;
      const obj4 = { count: tmp5Result3.getOrbsArcadeClaimableRewards(game.rewards, stateFromStores).length };
      const v18ToNc = tmp5(tmp3[6]).t["18ToNc"];
      tmp18Result1 = <Button2 grow size={DEFAULT_BUTTON_SIZE} variant="primary" text={formatToPlainString2(v18ToNc, obj4)} disabled onPress="Array" />;
      tmp5Result3 = game(surface[19]);
    }
    return tmp18Result1;
  }
  if (null != tmp7) {
    const kind = tmp7.kind;
    const obj5 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, loading: "nextRoundStarting" === tmp7.kind, disabled: true, onPress: "Boolean" };
    const Button = tmp5(tmp3[20]).Button;
    const tmp14 = jsx;
    if ("enrollmentClosed" === kind) {
      const intl2 = tmp5(tmp3[6]).intl;
      const formatToPlainString = intl2.formatToPlainString;
      const obj6 = { duration: tmp5Result4.formatOrbsArcadeTimeUntil(tmp7.timeUntilNextRound) };
      const prop = tmp5(tmp3[6]).t["Uk+BE3"];
      tmp5Result4 = game(surface[11]);
      text = formatToPlainString(prop, obj6);
    } else if ("gameEnding" === kind) {
      const intl = tmp5(tmp3[6]).intl;
      text = intl.string(tmp5(tmp3[6]).t.iJjbMd);
    }
    tmp18Result1 = tmp14(Button, obj5);
  } else if (canAffordPlay) {
    const obj7 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, textElement: tmp18Result, disabled: null == game.applicationId, loading: stateFromStores1, onPress: callback1 };
    tmp18Result = undefined;
    const BaseTextButton = tmp5(tmp3[21]).BaseTextButton;
    if (isPaidPlay) {
      if (null != game.orbCost) {
        const obj8 = { orbCost: game.orbCost, size: DEFAULT_BUTTON_SIZE };
        tmp18Result = tmp18(OrbsArcadePaidPlayLabel, obj8);
      }
    }
    tmp18Result1 = tmp18(BaseTextButton, obj7);
  } else {
    const obj9 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, onPress: callback };
    tmp18Result1 = tmp18(tmp5(tmp3[20]).Button, obj9);
  }
};
