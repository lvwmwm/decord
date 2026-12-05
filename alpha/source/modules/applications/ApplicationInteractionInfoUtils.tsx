// Module ID: 11902
// Function ID: 11903
// Name: ApplicationInteractionInfoUtils
// Dependencies: [6122, 2122, 2]
// Exports: canViewInteractionInfo, isPrimaryEntryPointCommandMessage

// Module 11902 (ApplicationInteractionInfoUtils)
import InteractionTypes from "InteractionTypes" /* 6122 */;
import size from "module_2" /* 2 */;

let tmp2;
const Server = tmp2(2122);
const result = size.fileFinishedImporting("modules/applications/ApplicationInteractionInfoUtils.tsx");

export function canViewInteractionInfo(message) {
  return null != message.interactionMetadata;
}
export function isPrimaryEntryPointCommandMessage(message) {
  const interactionMetadata = message.interactionMetadata;
  let type;
  if (interactionMetadata != null) {
    type = interactionMetadata.type;
  }
  let tmp4 = type === InteractionTypes.InteractionTypes.APPLICATION_COMMAND;
  if (tmp4) {
    const interactionMetadata2 = message.interactionMetadata;
    let command_type;
    if (interactionMetadata2 != null) {
      command_type = interactionMetadata2.command_type;
    }
    tmp4 = command_type === Server.ApplicationCommandType.PRIMARY_ENTRY_POINT;
  }
  return tmp4;
}
