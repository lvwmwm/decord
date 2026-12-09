// Module ID: 8615
// Function ID: 8616
// Name: StringSelectActionComponentUtils
// Dependencies: [8609, 2122, 2]
// Exports: getInitialStringSelectOptions

// Module 8615 (StringSelectActionComponentUtils)
import Server from "Server" /* 2122 */;
import LocalInteractionComponentStateStore from "LocalInteractionComponentStateStore" /* 8609 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/interaction_components/StringSelectActionComponentUtils.tsx");

export function getInitialStringSelectOptions(selectionActionComponent, containerId) {
  let mapped;
  const interactionComponentState = LocalInteractionComponentStateStore.getInteractionComponentState(containerId, selectionActionComponent.id);
  let type;
  if (interactionComponentState != null) {
    type = interactionComponentState.type;
  }
  if (type === Server.ComponentType.STRING_SELECT) {
    mapped = interactionComponentState.values;
  } else {
    const options = selectionActionComponent.options;
    const found = options.filter((item) => item.default);
    mapped = found.map((value) => value.value);
  }
  return mapped;
}
