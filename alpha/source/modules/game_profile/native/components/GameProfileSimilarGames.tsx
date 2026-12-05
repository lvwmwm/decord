// Module ID: 9510
// Function ID: 9511
// Name: GameProfileSimilarGames
// Dependencies: [19, 17, 9366, 21, 575, 5186, 9328, 9336, 9331, 1113, 9371, 9435, 9434, 9444, 9511, 1499, 7569, 9382, 2]
// Exports: default

// Module 9510 (GameProfileSimilarGames)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9331 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9336 */;
import GameProfileConstants from "GameProfileConstants" /* 9366 */;
import GameProfileHorizontalScrollViewDefault from "GameProfileHorizontalScrollView" /* 9382 */;
import GameProfileSectionDefault from "GameProfileSection" /* 9434 */;
import GameProfileSkeleton from "GameProfileSkeleton" /* 9435 */;
import GameProfileSkeletonCardRowDefault from "GameProfileSkeletonCardRow" /* 9444 */;
import useSimilarGamesDefault from "useSimilarGames" /* 9511 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let importDefault;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
function Spacer() {
  return <hasOwnProperty style={closure_12().spacer} />;
}
function ListPadding() {
  return <hasOwnProperty style={closure_12().listPadding} />;
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let closure_6 = GameProfileConstants.MOBILE_GAME_PROFILE_MAX_WIDTH;
const jsx = Fragment.jsx;
const PX_12 = nativeDefault.space.PX_12;
const PX_16 = nativeDefault.space.PX_16;
const PX_122 = nativeDefault.space.PX_12;
const maintainVisibleContentPosition = { disabled: true };
let createStyles = createStyles_mod;
let obj = { container: obj2, header: obj3, card: obj4, spacer: { width: PX_12 }, listPadding: { width: PX_16 }, coverArtContainer: obj5, coverArt: { width: "100%", height: "100%" }, skeletonCards: obj6, skeletonArtwork: obj7 };
obj2 = { gap: nativeDefault.space.PX_8, marginHorizontal: -1 * nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { gap: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm };
const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj5 = { borderRadius: nativeDefault.radii.sm, overflow: "hidden" };
obj6 = { paddingHorizontal: nativeDefault.space.PX_16 };
obj7 = { borderRadius: nativeDefault.radii.sm };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
let closure_12 = createStyles(obj);
let closure_15 = react.memo(function SimilarGameCard(game) {
  let items2;
  game = game.game;
  const trackAction = game.trackAction;
  const cardWidth = game.cardWidth;
  let shouldOpenGameProfile;
  let tmp = closure_12();
  let obj = { gameId: game.id, source: game(shouldOpenGameProfile[7]).GameProfileSources.SimilarGames };
  const tmp2 = trackAction(shouldOpenGameProfile[6]);
  const tmp2Result = tmp2(obj);
  shouldOpenGameProfile = tmp2Result.shouldOpenGameProfile;
  const gameId = tmp2Result.gameId;
  const items = [game.id, trackAction, shouldOpenGameProfile, gameId];
  const items1 = [tmp.card, { width: cardWidth }];
  const intl = game(shouldOpenGameProfile[9]).intl;
  let obj3 = { gameName: game.name };
  ({ game, size: game(shouldOpenGameProfile[10]).GameCoverArtSize.SMALL, imageSize: 256, style: items2, accessible: false, loadingPlaceholder: null });
  let tmp4 = trackAction(shouldOpenGameProfile[10]);
  items2 = [tmp.coverArtContainer, ];
  size = { width: cardWidth, height: cardWidth / 0.75 };
  items2[1] = size;
  const GameProfileSkeletonContainer = game(shouldOpenGameProfile[11]).GameProfileSkeletonContainer;
  return <closure_4 style={items1} onPress={gameId.useCallback(() => {
    let obj3;
    const obj = { similarGameId: game.id };
    trackAction(GameProfileAnalyticUtils.GameProfileTrackActionActions.ClickSimilarGame, obj);
    let tmp4 = shouldOpenGameProfile;
    if (tmp4) {
      tmp4 = null != gameId;
    }
    if (tmp4) {
      const obj2 = { gameId, gameProfileModalChecks: obj3, source: GameProfileAnalyticUtils.GameProfileSources.SimilarGames };
      obj3 = { shouldOpenGameProfile: true, gameId };
      const openGameProfileModal = GameProfileActionCreatorsDefault.openGameProfileModal;
      GameProfileActionCreatorsDefault;
      openGameProfileModal(obj2);
    }
  }, items)} accessibilityRole="button" accessibilityLabel={intl.formatToPlainString(game(shouldOpenGameProfile[9]).t["8QLQB+"], obj3)}>{null}</closure_4>;
});
let closure_16 = react.memo(function GameProfileSimilarGameSkeleton(cardWidth) {
  cardWidth = cardWidth.cardWidth;
  const animationDelayMs = cardWidth.animationDelayMs;
  const tmp = closure_12();
  const GameProfileSkeletonContainer = GameProfileSkeleton.GameProfileSkeletonContainer;
  const items = [tmp.skeletonArtwork, ];
  size = { width: cardWidth, height: cardWidth / 0.75 };
  items[1] = size;
  return <GameProfileSkeletonContainer animationDelayMs={animationDelayMs} style={{ width: cardWidth }}>{null}</GameProfileSkeletonContainer>;
});
let closure_17 = react.memo(function GameProfileSimilarGamesSkeleton(cardWidth) {
  cardWidth = cardWidth.cardWidth;
  const tmp = closure_12();
  const GameProfileSectionSkeleton = cardWidth(9434).GameProfileSectionSkeleton;
  ({ contentContainerStyle: tmp.skeletonCards, children: Array.from({ length: 4 }, (arg0, arg1) => <closure_16 key={arg1} animationDelayMs={arg1 * GameProfileSkeleton.SKELETON_CARD_ANIMATION_DELAY_MS} cardWidth={cardWidth} />) });
  GameProfileSkeletonCardRowDefault;
  return <GameProfileSectionSkeleton style={tmp.container} headerStyle={tmp.header} showViewAllSkeleton={false} skeletonTitleWidth={124}>{null}</GameProfileSectionSkeleton>;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileSimilarGames.tsx");

export default function GameProfileSimilarGames(trackAction) {
  let cardWidth;
  let isFetching;
  let similarGames;
  let tmp7;
  trackAction = trackAction.trackAction;
  const gameId = trackAction.gameId;
  const tmp = closure_12();
  ({ similarGames, isFetching } = useSimilarGamesDefault(gameId));
  useSimilarGamesDefault(gameId);
  const result = (Math.min(useWindowDimensionsDefault().width, closure_6) - 2 * PX_16 - 2 * PX_12 - PX_122) / 3;
  importDefault = result;
  if (isFetching) {
    tmp7 = <closure_17 cardWidth={result} />;
  } else {
    tmp7 = null;
    if (0 !== similarGames.length) {
      ({ container: obj2.style, header: obj2.headerStyle } = tmp);
      GameProfileSectionDefault;
      const intl = trackAction(1113).intl;
      ({
        horizontal: true,
        renderScrollComponent: GameProfileHorizontalScrollViewDefault,
        data: similarGames,
        renderItem(game) {
              return <closure_15 game={arg0.item} trackAction={trackAction} cardWidth={cardWidth} />;
            },
        showsHorizontalScrollIndicator: false,
        ItemSeparatorComponent: Spacer,
        ListHeaderComponent: ListPadding,
        ListFooterComponent: ListPadding,
        decelerationRate: "fast",
        snapToInterval: result + tmp5,
        maintainVisibleContentPosition
      });
      const FlashList = trackAction(7569).FlashList;
      tmp7 = <tmp2Result style={null} headerStyle={null} title={intl.string(trackAction(1113).t["6rLyQB"])}>{null}</tmp2Result>;
    }
  }
  return tmp7;
};
