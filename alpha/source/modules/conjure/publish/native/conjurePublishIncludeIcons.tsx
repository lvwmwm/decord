// Module ID: 12685
// Function ID: 12686
// Name: conjurePublishIncludeIcons
// Dependencies: [6898, 5454, 12444, 12686, 6893, 12688, 11173, 12669, 2]

// Module 12685 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5454 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6893 */;
import AppsIcon from "AppsIcon" /* 6898 */;
import ShieldIcon from "ShieldIcon" /* 11173 */;
import RobotIcon from "RobotIcon" /* 12444 */;
import WindowTopIcon from "WindowTopIcon" /* 12669 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12686 */;
import BadgeIcon from "BadgeIcon" /* 12688 */;
import size from "module_2" /* 2 */;

const obj = { app_channel: AppsIcon.AppsIcon };
obj[ConjureProjectTypes.ConjureSupportedSurface.BOT] = RobotIcon.RobotIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY] = ActivitiesIcon.ActivitiesIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET] = BadgeIcon.BadgeIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD] = ShieldIcon.ShieldIcon;
obj[ConjureProjectTypes.ConjureSupportedSurface.OVERLAY] = WindowTopIcon.WindowTopIcon;
const result = size.fileFinishedImporting("modules/conjure/publish/native/conjurePublishIncludeIcons.tsx");

export const INCLUDE_ICONS = obj;
