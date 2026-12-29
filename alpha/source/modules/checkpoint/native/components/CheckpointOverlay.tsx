// Module ID: 13428
// Function ID: 13429
// Name: CheckpointOverlay
// Dependencies: [6339, 21, 6709, 13429, 13443, 13445, 13212, 1114, 3715, 13446, 6962, 13453, 10999, 3683, 13456, 13462, 13204, 13463, 8101, 13468, 13470, 13473, 13481, 2]
// Exports: default

// Module 13428 (CheckpointOverlay)
import Fragment from "Fragment" /* 21 */;
import _modDef3683 from "module_3683" /* 3683 */;
import _modDef3715 from "module_3715" /* 3715 */;
import CheckpointConstants from "CheckpointConstants" /* 6339 */;
import CheckpointNavigation from "CheckpointNavigation" /* 6709 */;
import CheckpointWelcomeScreenDefault from "CheckpointWelcomeScreen" /* 13429 */;
import CheckpointCharacterUnavailableScreenDefault from "CheckpointCharacterUnavailableScreen" /* 13443 */;
import CheckpointStatsIntroScreenDefault from "CheckpointStatsIntroScreen" /* 13445 */;
import CheckpointVoiceStatsScreenDefault from "CheckpointVoiceStatsScreen" /* 13446 */;
import CheckpointMessagesStatsScreenDefault from "CheckpointMessagesStatsScreen" /* 13453 */;
import CheckpointServersStatsScreenDefault from "CheckpointServersStatsScreen" /* 13456 */;
import CheckpointTopServerStatsScreenDefault from "CheckpointTopServerStatsScreen" /* 13462 */;
import CheckpointEmojiStatsScreenDefault from "CheckpointEmojiStatsScreen" /* 13463 */;
import CheckpointGamesStatsScreenDefault from "CheckpointGamesStatsScreen" /* 13468 */;
import CheckpointGameTimeStatsScreenDefault from "CheckpointGameTimeStatsScreen" /* 13470 */;
import CheckpointFriendsStatsScreenDefault from "CheckpointFriendsStatsScreen" /* 13473 */;
import CheckpointSummaryStatsScreenDefault from "CheckpointSummaryStatsScreen" /* 13481 */;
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
      return <tmp40 icon={null} title={intl9.string(_modDef3715["/7XYsa"])} description={intl10.string(_modDef3715["X8/G/o"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.VOICE === statsScreen) {
      return jsx(CheckpointVoiceStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl7 = tmp(1114).intl;
      const intl8 = tmp(1114).intl;
      return <tmp34 icon={null} title={intl7.string(_modDef3715["2BuyVC"])} description={intl8.string(_modDef3715["kF+Y3a"])} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.MESSAGES === statsScreen) {
      return jsx(CheckpointMessagesStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl5 = tmp(1114).intl;
      const intl6 = tmp(1114).intl;
      return <tmp28 icon={null} title={intl5.string(_modDef3683.F0fkrh)} description={intl6.string(_modDef3715.Xg82Gy)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.SERVERS === statsScreen) {
      return jsx(CheckpointServersStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.TOP_SERVER === statsScreen) {
      return jsx(CheckpointTopServerStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl3 = tmp(1114).intl;
      const intl4 = tmp(1114).intl;
      return <tmp20 icon={null} title={intl3.string(_modDef3715.ZTDCIv)} description={intl4.string(_modDef3715.y8Sr8J)} />;
    } else if (CheckpointNavigation.CheckpointStatsScreen.EMOJI === statsScreen) {
      return jsx(CheckpointEmojiStatsScreenDefault, {});
    } else if (CheckpointNavigation.CheckpointStatsScreen.GAMES_INTRO === statsScreen) {
      CheckpointStatsIntroScreenDefault;
      const intl = tmp(1114).intl;
      const intl2 = tmp(1114).intl;
      return <tmp14 icon={null} title={intl.string(_modDef3715.HM2fjf)} description={intl2.string(_modDef3715.LQiFqJ)} />;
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
