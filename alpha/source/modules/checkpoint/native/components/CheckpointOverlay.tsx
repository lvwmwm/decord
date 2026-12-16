// Module ID: 13013
// Function ID: 13014
// Name: CheckpointOverlay
// Dependencies: [6243, 21, 6613, 13014, 13029, 13031, 12797, 1114, 3669, 13032, 6866, 13039, 10878, 3637, 13042, 13048, 12789, 13049, 7996, 13054, 13056, 13059, 13067, 2]
// Exports: default

// Module 13013 (CheckpointOverlay)
import Fragment from "Fragment" /* 21 */;
import _modDef3637 from "module_3637" /* 3637 */;
import _modDef3669 from "module_3669" /* 3669 */;
import CheckpointConstants from "CheckpointConstants" /* 6243 */;
import CheckpointNavigation from "CheckpointNavigation" /* 6613 */;
import CheckpointWelcomeScreenDefault from "CheckpointWelcomeScreen" /* 13014 */;
import CheckpointCharacterUnavailableScreenDefault from "CheckpointCharacterUnavailableScreen" /* 13029 */;
import CheckpointStatsIntroScreenDefault from "CheckpointStatsIntroScreen" /* 13031 */;
import CheckpointVoiceStatsScreenDefault from "CheckpointVoiceStatsScreen" /* 13032 */;
import CheckpointMessagesStatsScreenDefault from "CheckpointMessagesStatsScreen" /* 13039 */;
import CheckpointServersStatsScreenDefault from "CheckpointServersStatsScreen" /* 13042 */;
import CheckpointTopServerStatsScreenDefault from "CheckpointTopServerStatsScreen" /* 13048 */;
import CheckpointEmojiStatsScreenDefault from "CheckpointEmojiStatsScreen" /* 13049 */;
import CheckpointGamesStatsScreenDefault from "CheckpointGamesStatsScreen" /* 13054 */;
import CheckpointGameTimeStatsScreenDefault from "CheckpointGameTimeStatsScreen" /* 13056 */;
import CheckpointFriendsStatsScreenDefault from "CheckpointFriendsStatsScreen" /* 13059 */;
import CheckpointSummaryStatsScreenDefault from "CheckpointSummaryStatsScreen" /* 13067 */;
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
      return <tmp40 icon={null} title={intl9.string(_modDef3669["/7XYsa"])} description={intl10.string(_modDef3669["X8/G/o"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.VOICE === statsScreen) {
      return jsx(CheckpointVoiceStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl7 = tmp(1114).intl;
      const intl8 = tmp(1114).intl;
      return <tmp34 icon={null} title={intl7.string(_modDef3669["2BuyVC"])} description={intl8.string(_modDef3669["kF+Y3a"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES === statsScreen) {
      return jsx(CheckpointMessagesStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl5 = tmp(1114).intl;
      const intl6 = tmp(1114).intl;
      return <tmp28 icon={null} title={intl5.string(_modDef3637.F0fkrh)} description={intl6.string(_modDef3669.Xg82Gy)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS === statsScreen) {
      return jsx(CheckpointServersStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.TOP_SERVER === statsScreen) {
      return jsx(CheckpointTopServerStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl3 = tmp(1114).intl;
      const intl4 = tmp(1114).intl;
      return <tmp20 icon={null} title={intl3.string(_modDef3669.ZTDCIv)} description={intl4.string(_modDef3669.y8Sr8J)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI === statsScreen) {
      return jsx(CheckpointEmojiStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.GAMES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl = tmp(1114).intl;
      const intl2 = tmp(1114).intl;
      return <tmp14 icon={null} title={intl.string(_modDef3669.HM2fjf)} description={intl2.string(_modDef3669.LQiFqJ)} />;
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
