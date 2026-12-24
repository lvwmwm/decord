// Module ID: 16057
// Function ID: 16058
// Name: getGatewayClientState
// Dependencies: [32, 5, 10009, 10013, 10016, 10014, 5570, 2]
// Exports: default

// Module 16057 (getGatewayClientState)
import isCacheEnabled from "isCacheEnabled" /* 10009 */;
import GuildVersionsDefault from "GuildVersions" /* 10013 */;
import KvCacheVersionDefault from "KvCacheVersion" /* 10014 */;
import NonGuildVersionsDefault from "NonGuildVersions" /* 10016 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let value = function _getGatewayClientState() {
  const obj = _asyncToGenerator(async () => {
    let c3;
    let initial_guild_id;
    let closure_1 = tmp;
    let closure_0 = tmp4;
    const obj14 = isCacheEnabled;
    if (!obj14.isCacheEnabled()) {
      const obj6 = { guild_versions: {} };
      return obj6;
    }
    const items = [, , ];
    const obj8 = GuildVersionsDefault;
    items[0] = obj8.getCommittedVersions();
    const obj9 = NonGuildVersionsDefault;
    items[1] = obj9.getCommittedVersions();
    const obj10 = KvCacheVersionDefault;
    items[2] = obj10.canUseGuildVersions();
    closure_0 = await all(items);
    closure_1 = closure_129_3(closure_0, 3);
    const guild_versions = closure_1[0];
    let closure_3 = closure_1[1];
    if (closure_1[2]) {
      const obj12 = { guild_versions, highest_last_message_id: closure_3.highest_last_message_id, read_state_version: closure_3.read_state_version, user_guild_settings_version: closure_3.user_guild_settings_version, user_settings_version: closure_3.user_settings_version, private_channels_version: closure_3.private_channels_version, api_code_version: closure_3.api_code_version, initial_guild_id };
      initial_guild_id = undefined;
      const obj3 = closure_129_0(closure_129_2[6]);
      if (!obj3.isPseudoGuildId(closure_3.initial_guild_id)) {
        initial_guild_id = closure_3.initial_guild_id;
      }
      value = obj12;
    } else {
      value = { guild_versions: {} };
    }
    return value;
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/gateway/getGatewayClientState.tsx");

export default function getGatewayClientState() {
  return obj(...arguments);
};
