// Module ID: 14193
// Function ID: 14194
// Name: getInitialFocusedActivityLayout
// Dependencies: [5401, 8269, 2153, 2]
// Exports: default

// Module 14193 (getInitialFocusedActivityLayout)
import ActivityPanelConstants from "ActivityPanelConstants" /* 5401 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8269 */;
import size from "module_2" /* 2 */;

let tmp;
const EmbeddedActivityFocusedLayout = tmp(2153);
const FocusedActivityLayouts = ActivityPanelConstants.FocusedActivityLayouts;
const result = size.fileFinishedImporting("modules/activities/utils/getInitialFocusedActivityLayout.tsx");

export default function getInitialFocusedActivityLayout(embeddedActivityConfig) {
  embeddedActivityConfig = embeddedActivityConfig.embeddedActivityConfig;
  if (embeddedActivityConfig.commandOrigin !== ApplicationCommandTypes.CommandOrigin.APP_DMS_ENTRY_POINT_COMMAND_BUTTON) {
    let NO_CHAT;
    let prop;
    if (embeddedActivityConfig != null) {
      prop = embeddedActivityConfig.default_focused_layout;
    }
    if (prop !== EmbeddedActivityFocusedLayout.EmbeddedActivityFocusedLayout.NO_CHAT) {
      NO_CHAT = FocusedActivityLayouts.RESIZABLE;
    }
    return NO_CHAT;
  }
  NO_CHAT = FocusedActivityLayouts.NO_CHAT;
};
