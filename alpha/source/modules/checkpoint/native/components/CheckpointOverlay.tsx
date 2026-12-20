// Module ID: 13182
// Function ID: 13183
// Name: CheckpointOverlay
// Dependencies: [6240, 21, 6610, 13183, 13197, 13199, 12966, 1114, 3650, 13200, 6863, 13207, 10880, 3618, 13210, 13216, 12958, 13217, 7998, 13222, 13224, 13227, 13235, 2]
// Exports: default

// Module 13182 (CheckpointOverlay)
import Fragment from "Fragment" /* 21 */;
import _modDef3618 from "module_3618" /* 3618 */;
import _modDef3650 from "module_3650" /* 3650 */;
import CheckpointConstants from "CheckpointConstants" /* 6240 */;
import CheckpointNavigation from "CheckpointNavigation" /* 6610 */;
import CheckpointWelcomeScreenDefault from "CheckpointWelcomeScreen" /* 13183 */;
import CheckpointCharacterUnavailableScreenDefault from "CheckpointCharacterUnavailableScreen" /* 13197 */;
import CheckpointStatsIntroScreenDefault from "CheckpointStatsIntroScreen" /* 13199 */;
import CheckpointVoiceStatsScreenDefault from "CheckpointVoiceStatsScreen" /* 13200 */;
import CheckpointMessagesStatsScreenDefault from "CheckpointMessagesStatsScreen" /* 13207 */;
import CheckpointServersStatsScreenDefault from "CheckpointServersStatsScreen" /* 13210 */;
import CheckpointTopServerStatsScreenDefault from "CheckpointTopServerStatsScreen" /* 13216 */;
import CheckpointEmojiStatsScreenDefault from "CheckpointEmojiStatsScreen" /* 13217 */;
import CheckpointGamesStatsScreenDefault from "CheckpointGamesStatsScreen" /* 13222 */;
import CheckpointGameTimeStatsScreenDefault from "CheckpointGameTimeStatsScreen" /* 13224 */;
import CheckpointFriendsStatsScreenDefault from "CheckpointFriendsStatsScreen" /* 13227 */;
import CheckpointSummaryStatsScreenDefault from "CheckpointSummaryStatsScreen" /* 13235 */;
import size from "module_2" /* 2 */;

const CHECKPOINT_PRIMARY = CheckpointConstants.CHECKPOINT_PRIMARY;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/checkpoint/native/components/CheckpointOverlay.tsx");

export default function CheckpointOverlay(route) {
  let onNextStep;
  let onPreviousStep;
  route = route.route;
  ({ onNextStep, onPreviousStep } = route);
  if (route === CheckpointNavigation.CheckpointRoute.HOME) {
    return jsx(CheckpointWelcomeScreenDefault, {});
  } else {
    const tmpResult = CheckpointNavigation;
    const statsScreen = tmpResult.getCheckpointRoutePresentation(route).statsScreen;
    if (CheckpointNavigation.CheckpointStatsScreen.CHARACTER_UNAVAILABLE === statsScreen) {
      return jsx(CheckpointCharacterUnavailableScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.VOICE_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl9 = tmp(1114).intl;
      const intl10 = tmp(1114).intl;
      return <tmp40 icon={null} title={intl9.string(_modDef3650["/7XYsa"])} description={intl10.string(_modDef3650["X8/G/o"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.VOICE === statsScreen) {
      return jsx(CheckpointVoiceStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl7 = tmp(1114).intl;
      const intl8 = tmp(1114).intl;
      return <tmp34 icon={null} title={intl7.string(_modDef3650["2BuyVC"])} description={intl8.string(_modDef3650["kF+Y3a"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES === statsScreen) {
      return jsx(CheckpointMessagesStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl5 = tmp(1114).intl;
      const intl6 = tmp(1114).intl;
      return <tmp28 icon={null} title={intl5.string(_modDef3618.F0fkrh)} description={intl6.string(_modDef3650.Xg82Gy)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS === statsScreen) {
      return jsx(CheckpointServersStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.TOP_SERVER === statsScreen) {
      return jsx(CheckpointTopServerStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl3 = tmp(1114).intl;
      const intl4 = tmp(1114).intl;
      return <tmp20 icon={null} title={intl3.string(_modDef3650.ZTDCIv)} description={intl4.string(_modDef3650.y8Sr8J)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI === statsScreen) {
      return jsx(CheckpointEmojiStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.GAMES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl = tmp(1114).intl;
      const intl2 = tmp(1114).intl;
      return <tmp14 icon={null} title={intl.string(_modDef3650.HM2fjf)} description={intl2.string(_modDef3650.LQiFqJ)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.GAMES === statsScreen) {
      return jsx(CheckpointGamesStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.GAME_TIME === statsScreen) {
      return jsx(CheckpointGameTimeStatsScreenDefault, {});
    } else {
      if (CheckpointNavigation.CheckpointStatsScreen.SQUAD !== statsScreen) {
        if (CheckpointNavigation.CheckpointStatsScreen.SIDEKICK !== statsScreen) {
          if (CheckpointNavigation.CheckpointStatsScreen.SUMMARY === statsScreen) {
            return jsx(CheckpointSummaryStatsScreenDefault, {});
          } else {
            return null;
          }
        }
      }
      return jsx(CheckpointFriendsStatsScreenDefault, { route, onNextStep, onPreviousStep });
    }
  }
};
