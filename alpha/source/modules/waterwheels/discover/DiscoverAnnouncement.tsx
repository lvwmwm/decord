// Module ID: 9196
// Function ID: 9197
// Name: DiscoverAnnouncement
// Dependencies: [9192, 9191, 9193, 2178, 1088, 2]
// Exports: parseDiscoverAnnouncement

// Module 9196 (DiscoverAnnouncement)
import DurationsDefault from "Durations" /* 1088 */;
import _modDef2178 from "module_2178" /* 2178 */;
import WaterwheelsDiscoverContentTypesExperiment from "WaterwheelsDiscoverContentTypesExperiment" /* 9191 */;
import parseWaterwheelsCard from "parseWaterwheelsCard" /* 9192 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 9193 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/waterwheels/discover/DiscoverAnnouncement.tsx");

export function parseDiscoverAnnouncement(announcement) {
  let body;
  let channel_name;
  let expires_in_seconds;
  let guild_icon_url;
  let message_id;
  let min;
  let result;
  let title;
  let valueOfResult;
  if (null == announcement) {
    return null;
  } else {
    const obj2 = parseWaterwheelsCard;
    const parseWaterwheelsCardResult = obj2.parseWaterwheelsCard(announcement);
    if (parseWaterwheelsCardResult.ok) {
      if (parseWaterwheelsCardResult.card.type === WaterwheelsDiscoverContentTypesExperiment.ANNOUNCEMENT_CONTENT_TYPE) {
        if ("post" === parseWaterwheelsCardResult.card.layout.type) {
          const layout = announcement.layout;
          ({ title, body } = parseWaterwheelsCardResult.card.layout);
          ({ message_id, guild_icon_url, expires_in_seconds } = layout);
          const actions = parseWaterwheelsCardResult.card.actions;
          const iter = actions.find((type) => type.type === WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD);
          if (typeof title === "string") {
            if (typeof body === "string") {
              if (typeof message_id === "string") {
                const obj3 = /^[0-9]+$/;
                if (obj3.test(message_id)) {
                  const _HermesInternal = HermesInternal;
                  if ("" + WaterwheelsDiscoverContentTypesExperiment.ANNOUNCEMENT_CONTENT_TYPE + ":" + message_id === parseWaterwheelsCardResult.card.id) {
                    if (null == guild_icon_url) {
                      if (typeof expires_in_seconds === "number") {
                        const _Number = Number;
                        if (Number.isFinite(expires_in_seconds)) {
                          if (expires_in_seconds > 0) {
                            if (null != iter) {
                              let tmp3Result = null;
                              if (typeof layout.timestamp === "string") {
                                tmp3Result = null;
                                const obj4 = /(?:Z|[\+\x2D]00(?::?00)?)$/;
                                if (obj4.test(layout.timestamp)) {
                                  const tmp3 = _modDef2178;
                                  tmp3Result = tmp3(layout.timestamp, _modDef2178.ISO_8601, true);
                                }
                              }
                              const obj = { title, body, itemId: parseWaterwheelsCardResult.card.id, messageId: message_id, guildId: iter.value.guild_id, iconUrl: guild_icon_url, channelName: channel_name, timestamp: valueOfResult, guildVerified: true === layout.guild_verified, guildPartnered: true === layout.guild_partnered, expiresInMs: min(result, WaterwheelsDiscoverContentTypesExperiment.DISCOVER_ANNOUNCEMENT_TTL_MS) };
                              if (guild_icon_url == null) {
                                guild_icon_url = null;
                              }
                              channel_name = null;
                              if (typeof layout.channel_name === "string") {
                                channel_name = null;
                                const str4 = layout.channel_name;
                                if ("" !== str4.trim()) {
                                  channel_name = layout.channel_name;
                                }
                              }
                              valueOfResult = null;
                              if (null != tmp3Result) {
                                valueOfResult = null;
                                if (tmp3Result.isValid()) {
                                  valueOfResult = tmp3Result.valueOf();
                                }
                              }
                              const _Math = Math;
                              min = Math.min;
                              result = expires_in_seconds * DurationsDefault.Millis.SECOND;
                              return obj;
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          return null;
        }
      }
    }
    return null;
  }
}
