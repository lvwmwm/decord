// Module ID: 8387
// Function ID: 8388
// Name: getForumChannelLayout
// Dependencies: [8388, 5188, 2]
// Exports: default

// Module 8387 (getForumChannelLayout)
import ForumLayout from "ForumLayout" /* 5188 */;
import GameInvitesListViewExperiment from "GameInvitesListViewExperiment" /* 8388 */;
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
          GRID2 = tmp4(5188).ForumLayout.LIST;
        } else {
          GRID2 = tmp4(5188).ForumLayout.GRID;
        }
        tmp = GRID2;
      }
      GRID = tmp;
    } else {
      GRID = tmp4(5188).ForumLayout.GRID;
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
