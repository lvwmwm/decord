// Module ID: 8372
// Function ID: 8373
// Name: getForumChannelLayout
// Dependencies: [8373, 5176, 2]
// Exports: default

// Module 8372 (getForumChannelLayout)
import ForumLayout from "ForumLayout" /* 5176 */;
import GameInvitesListViewExperiment from "GameInvitesListViewExperiment" /* 8373 */;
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
          GRID2 = tmp4(5176).ForumLayout.LIST;
        } else {
          GRID2 = tmp4(5176).ForumLayout.GRID;
        }
        tmp = GRID2;
      }
      GRID = tmp;
    } else {
      GRID = tmp4(5176).ForumLayout.GRID;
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
