// Module ID: 12857
// Function ID: 12858
// Name: conjurePublishIncludeIcons
// Dependencies: [6996, 5553, 12609, 12858, 6991, 12860, 11335, 12840, 2]

// Module 12857 (conjurePublishIncludeIcons)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6991 */;
import AppsIcon from "AppsIcon" /* 6996 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import RobotIcon from "RobotIcon" /* 12609 */;
import WindowTopIcon from "WindowTopIcon" /* 12840 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12858 */;
import BadgeIcon from "BadgeIcon" /* 12860 */;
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
