// Module ID: 5872
// Function ID: 5873
// Name: useGuildIdForChannelRoute
// Dependencies: [5342, 504, 5182, 2]
// Exports: default, getGuildIdForGenericRedirect

// Module 5872 (useGuildIdForChannelRoute)
import get_initialized from "get initialized" /* 504 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/routing/useGuildIdForChannelRoute.tsx");

export default function useGuildIdForChannelRoute(getGuildId) {
  let guildId;
  const items = [SelectedGuildStore];
  const obj = get_initialized;
  let stateFromStores = obj.useStateFromStores(items, () => guildId.getGuildId());
  if (null == stateFromStores) {
    stateFromStores = getGuildId.getGuildId();
  }
  return stateFromStores;
};
export function getGuildIdForGenericRedirect(channel) {
  const obj = PseudoGuildLookup;
  const pseudoGuild = obj.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    let id;
    const channels = pseudoGuild.channels;
    if (channels.containsChannel(channel)) {
      id = pseudoGuild.identity.id;
    }
    return id;
  }
  id = channel.getGuildId();
}
