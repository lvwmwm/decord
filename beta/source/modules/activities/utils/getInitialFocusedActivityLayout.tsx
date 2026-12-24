// Module ID: 14660
// Function ID: 14661
// Name: getInitialFocusedActivityLayout
// Dependencies: [5580, 8483, 2156, 2]
// Exports: default

// Module 14660 (getInitialFocusedActivityLayout)
import ActivityPanelConstants from "ActivityPanelConstants" /* 5580 */;
import ApplicationCommandTypes from "ApplicationCommandTypes" /* 8483 */;
import size from "module_2" /* 2 */;

let tmp;
const EmbeddedActivityFocusedLayout = tmp(2156);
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
