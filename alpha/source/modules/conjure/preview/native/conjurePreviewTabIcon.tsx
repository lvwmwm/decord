// Module ID: 19502
// Function ID: 19503
// Name: conjurePreviewTabIcon
// Dependencies: [5510, 6926, 6921, 12601, 10253, 8026, 12315, 2]
// Exports: previewTabIcon

// Module 19502 (conjurePreviewTabIcon)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import VoiceNormalIcon from "VoiceNormalIcon" /* 6921 */;
import AppsIcon from "AppsIcon" /* 6926 */;
import GameControllerIcon from "GameControllerIcon" /* 8026 */;
import UserSquareIcon from "UserSquareIcon" /* 10253 */;
import RobotIcon from "RobotIcon" /* 12315 */;
import ActivitiesIcon from "ActivitiesIcon" /* 12601 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = AppsIcon.AppsIcon;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = VoiceNormalIcon.VoiceNormalIcon;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = ActivitiesIcon.ActivitiesIcon;
const result = size.fileFinishedImporting("modules/conjure/preview/native/conjurePreviewTabIcon.tsx");

export function previewTabIcon(mode) {
  mode = mode.mode;
  if ("frame" === mode) {
    return obj[mode.surface];
  } else if ("widget" === mode) {
    return UserSquareIcon.UserSquareIcon;
  } else if ("overlay" === mode) {
    return GameControllerIcon.GameControllerIcon;
  } else if ("bot" === mode) {
    return RobotIcon.RobotIcon;
  }
}
