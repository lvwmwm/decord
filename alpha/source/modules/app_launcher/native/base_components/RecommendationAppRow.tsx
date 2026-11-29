// Module ID: 13064
// Function ID: 13065
// Name: RecommendationAppRow
// Dependencies: [19, 21, 1413, 13054, 2]
// Exports: default

// Module 13064 (RecommendationAppRow)
import Fragment from "Fragment" /* 21 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1413 */;
import AppLauncherHomeScreen from "AppLauncherHomeScreen" /* 13054 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/app_launcher/native/base_components/RecommendationAppRow.tsx");

export default function RecommendationAppRow(onPress) {
  let application;
  let isFirstRow;
  ({ application, isFirstRow } = onPress);
  onPress = onPress.onPress;
  if (isFirstRow === undefined) {
    isFirstRow = false;
  }
  let isLastRow = onPress.isLastRow;
  if (isLastRow === undefined) {
    isLastRow = false;
  }
  let showsPromoted = onPress.showsPromoted;
  if (showsPromoted === undefined) {
    showsPromoted = false;
  }
  const obj = AvatarUtilsDefault;
  const obj2 = { id: application.id, icon: application.icon, bot: application.bot, botIconFirst: true };
  const iconSource = obj.getApplicationIconSource(obj2);
  return jsx(AppLauncherHomeScreen.BaseAppRow, { application, iconSource, onPress, isFirstRow, isLastRow, showsPromoted });
};
