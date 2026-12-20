// Module ID: 17215
// Function ID: 17216
// Name: OrbsArcadePlayButton
// Dependencies: [19, 17, 9733, 17192, 21, 5244, 1113, 8769, 575, 5762, 5781, 17216, 7667, 17217, 504, 17218, 17201, 5671, 17219, 17193, 17212, 5776, 5777, 2]
// Exports: default

// Module 17215 (OrbsArcadePlayButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Text_Text from "Text/Text" /* 5762 */;
import ButtonConstants from "ButtonConstants" /* 5781 */;
import QuestHomeNavigationStore2 from "QuestHomeNavigationStore" /* 9733 */;
import OrbsArcadeAnalytics from "OrbsArcadeAnalytics" /* 17201 */;
import launchOrbsArcadeGameDefault from "launchOrbsArcadeGame" /* 17219 */;
import react from "react" /* 19 */;
import OrbsArcadeStore from "OrbsArcadeStore" /* 17192 */;
import createStyles from "createStyles" /* 5244 */;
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
  let tmp6Result2;
  game = game.game;
  let DEFAULT_BUTTON_SIZE = game.size;
  if (DEFAULT_BUTTON_SIZE === undefined) {
    DEFAULT_BUTTON_SIZE = game(surface[10]).DEFAULT_BUTTON_SIZE;
  }
  const _location = game.location;
  surface = game.surface;
  const analyticsLocations = _location(surface[12])().analyticsLocations;
  const tmp5 = _location(surface[13])(game);
  let text = tmp5.text;
  ({ isPaidPlay, canAffordPlay } = tmp5);
  let obj = game(surface[14]);
  const items = [OrbsArcadeStore];
  const items1 = [game.id];
  const stateFromStores = obj.useStateFromStores(items, () => OrbsArcadeStore.getGameStateForGame(game.id), items1);
  const tmp8 = _location(surface[15])(game, stateFromStores);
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
  const tmp3 = _location;
  if (null != stateFromStores) {
    const tmp6Result = game(surface[19]);
    if (tmp6Result.mustClaimOrbsArcadeRewardsToPlay(stateFromStores)) {
      tmp18Result1 = jsx(tmp3(tmp4[20]), { game, size: DEFAULT_BUTTON_SIZE });
    }
    return tmp18Result1;
  }
  if (null != tmp8) {
    const kind = tmp8.kind;
    const obj4 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, loading: "nextRoundStarting" === tmp8.kind, disabled: true, onPress: "Array" };
    const Button = tmp6(tmp4[21]).Button;
    const tmp15 = jsx;
    if ("enrollmentClosed" === kind) {
      const intl2 = tmp6(tmp4[6]).intl;
      const formatToPlainString = intl2.formatToPlainString;
      const obj5 = { duration: tmp6Result2.formatOrbsArcadeTimeUntil(tmp8.timeUntilNextRound) };
      const prop = tmp6(tmp4[6]).t["Uk+BE3"];
      tmp6Result2 = game(surface[11]);
      text = formatToPlainString(prop, obj5);
    } else if ("gameEnding" === kind) {
      const intl = tmp6(tmp4[6]).intl;
      text = intl.string(tmp6(tmp4[6]).t.iJjbMd);
    }
    tmp18Result1 = tmp15(Button, obj4);
  } else if (canAffordPlay) {
    const obj6 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, textElement: tmp18Result, disabled: null == game.applicationId, loading: stateFromStores1, onPress: callback1 };
    tmp18Result = undefined;
    const BaseTextButton = tmp6(tmp4[22]).BaseTextButton;
    if (isPaidPlay) {
      if (null != game.orbCost) {
        const obj7 = { orbCost: game.orbCost, size: DEFAULT_BUTTON_SIZE };
        tmp18Result = tmp18(OrbsArcadePaidPlayLabel, obj7);
      }
    }
    tmp18Result1 = tmp18(BaseTextButton, obj6);
  } else {
    const obj8 = { grow: true, size: DEFAULT_BUTTON_SIZE, variant: "primary", text, onPress: callback };
    tmp18Result1 = tmp18(tmp6(tmp4[21]).Button, obj8);
  }
};
