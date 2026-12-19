// Module ID: 8359
// Function ID: 8360
// Name: getForumChannelLayout
// Dependencies: [8360, 5160, 2]
// Exports: default

// Module 8359 (getForumChannelLayout)
import ForumLayout from "ForumLayout" /* 5160 */;
import GameInvitesListViewExperiment from "GameInvitesListViewExperiment" /* 8360 */;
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
          GRID2 = tmp4(5160).ForumLayout.LIST;
        } else {
          GRID2 = tmp4(5160).ForumLayout.GRID;
        }
        tmp = GRID2;
      }
      GRID = tmp;
    } else {
      GRID = tmp4(5160).ForumLayout.GRID;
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
