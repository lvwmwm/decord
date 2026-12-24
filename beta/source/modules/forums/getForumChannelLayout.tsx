// Module ID: 8457
// Function ID: 8458
// Name: getForumChannelLayout
// Dependencies: [8458, 5257, 2]
// Exports: default

// Module 8457 (getForumChannelLayout)
import ForumLayout from "ForumLayout" /* 5257 */;
import GameInvitesListViewExperiment from "GameInvitesListViewExperiment" /* 8458 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/forums/getForumChannelLayout.tsx");

export default function getForumChannelLayout(isGameInvitesChannel, arg1) {
  let defaultLayout;
  let tmp = arg1;
  if (isGameInvitesChannel.isGameInvitesChannel()) {
    let GRID;
    const obj = GameInvitesListViewExperiment;
    if (obj.getGameInvitesListViewEnabled()) {
      if (tmp == null) {
        let GRID2;
        if (isGameInvitesChannel.defaultForumLayout === ForumLayout.ForumLayout.LIST) {
          GRID2 = tmp4(5257).ForumLayout.LIST;
        } else {
          GRID2 = tmp4(5257).ForumLayout.GRID;
        }
        tmp = GRID2;
      }
      GRID = tmp;
    } else {
      GRID = tmp4(5257).ForumLayout.GRID;
    }
    defaultLayout = GRID;
  } else {
    defaultLayout = tmp;
    if (tmp == null) {
      defaultLayout = isGameInvitesChannel.getDefaultLayout();
    }
  }
  return defaultLayout;
};
