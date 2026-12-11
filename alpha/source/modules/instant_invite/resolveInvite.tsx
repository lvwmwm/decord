// Module ID: 15127
// Function ID: 15128
// Name: resolveInvite
// Dependencies: [502, 5113, 5873, 1071, 5874, 5871, 5861, 1258, 15128, 5914, 1266, 5103, 13780, 1287, 2]
// Exports: default

// Module 15127 (resolveInvite)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import TypeUtils from "TypeUtils" /* 5103 */;
import InviteTypeUtils from "InviteTypeUtils" /* 5871 */;
import Constants2 from "Constants" /* 5873 */;
import InviteTargetTypes from "InviteTargetTypes" /* 5874 */;
import TrackedHTTPUtilsDefault from "TrackedHTTPUtils" /* 5914 */;
import InviteErrorUtils from "InviteErrorUtils" /* 13780 */;
import inviteLookupCooldown from "inviteLookupCooldown" /* 15128 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5113 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, set;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
const InviteTypes = Constants2.InviteTypes;
({ Endpoints: metroRequire, AnalyticEvents: metroImportDefault, LoggingInviteTypes: metroImportAll, AbortCodes: c9 } = Constants);
const map = new Map();
let result = size.fileFinishedImporting("modules/instant_invite/resolveInvite.tsx");

export default function resolveInvite(code, _location, inviteInstanceId) {
  let guildScheduledEventId;
  let obj8;
  let prop1;
  let racePromise;
  let targetChannelId;
  let targetMessageId;
  let withGames;
  let withGuildExperiments;
  const abort3 = function abort() {
    const consumers = value.consumers;
    consumers.delete(obj3);
    obj3.stop();
    const started = value.started || 0 !== obj.consumers.size;
    if (!started) {
      value.cancel();
    }
  };
  function stop() {
    let removed;
    const obj = signal1;
    if (signal1 != null) {
      removed = obj.removeEventListener("abort", abort2);
    }
    return removed;
  }
  _require = code;
  importDefault = _location;
  dependencyMap = inviteInstanceId;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("InviteCodeUtils");
  let result = obj.parseExtraDataFromInviteKey(code);
  const baseCode = result.baseCode;
  ({ targetChannelId, targetMessageId, guildScheduledEventId } = result);
  const tmp5 = AnalyticsUtilsDefault;
  let obj2 = { invite_code: baseCode, invite_instance_id: inviteInstanceId };
  inviteInstanceId = undefined;
  let track = tmp5.track;
  const INVITE_OPENED = constants.INVITE_OPENED;
  if (inviteInstanceId != null) {
    inviteInstanceId = inviteInstanceId.inviteInstanceId;
  }
  track(INVITE_OPENED, obj2);
  let aborted;
  if (inviteInstanceId != null) {
    const signal = inviteInstanceId.signal;
    if (signal != null) {
      aborted = signal.aborted;
    }
  }
  if (!aborted) {
    let prop;
    if (inviteInstanceId != null) {
      prop = inviteInstanceId.failImmediatelyWhenRateLimited;
    }
    if (true === prop) {
      const _Date = Date;
      const timestamp = Date.now();
      tmp(15128);
    }
    const value = map.get(code);
    const obj4 = map;
    if (null != value) {
      let signal1;
      if (inviteInstanceId != null) {
        signal1 = inviteInstanceId.signal;
      }
      const abort2 = abort3;
      const obj3 = { signal: signal1, stop };
      let consumers2 = value.consumers;
      consumers2.add(obj3);
      if (signal1 != null) {
        const listener = signal1.addEventListener("abort", abort2, { once: true });
      }
      return value.promise;
    } else {
      const _AbortController = AbortController;
      const self = this;
      const self2 = this;
      const abortController = new AbortController();
      function cancel() {

      }
      const self3 = this;
      const self4 = this;
      const promise = new Promise((arg0) => {
        cancel = arg0;
      });
      const obj5 = {
        promise: racePromise.finally(() => {
              const obj = map;
              const tmp = code;
              const tmp2 = obj5;
              if (map.get(code) === obj5) {
                obj.delete(tmp);
              }
              const consumers = tmp2.consumers;
              for (const item10012 of consumers) {
                let stopResult = item10012.stop();
                continue;
              }
              const consumers2 = obj5.consumers;
              consumers2.clear();
            }),
        consumers: set,
        started: false,
        cancel() {
              abortController.abort();
              const obj = map;
              if (map.get(code) === obj5) {
                obj.delete(code);
              }
              cancel({ invite: null, code, cancelled: true });
            }
      };
      const _Set = Set;
      const self5 = this;
      const self6 = this;
      let signal2;
      set = new Set();
      if (inviteInstanceId != null) {
        signal2 = inviteInstanceId.signal;
      }
      const abort = abort3;
      let consumers = obj5.consumers;
      const obj6 = { signal: signal2, stop };
      consumers.add(obj6);
      if (signal2 != null) {
        const listener1 = signal2.addEventListener("abort", abort, { once: true });
      }
      let inputValue;
      if (inviteInstanceId != null) {
        inputValue = inviteInstanceId.inputValue;
      }
      const obj7 = { inputValue, with_counts: true, with_expiration: true, guild_scheduled_event_id: guildScheduledEventId, target_channel_id: targetChannelId, target_message_id: targetMessageId, with_permissions: true, with_games: withGames || undefined, with_guild_experiments: withGuildExperiments || undefined };
      withGames = undefined;
      if (inviteInstanceId != null) {
        withGames = inviteInstanceId.withGames;
      }
      withGuildExperiments = undefined;
      if (inviteInstanceId != null) {
        withGuildExperiments = inviteInstanceId.withGuildExperiments;
      }
      const request = {
        url: obj5.INVITE(baseCode),
        signal: abortController.signal,
        onRequestCreated() {
              obj5.started = true;
            },
        failImmediatelyWhenRateLimited: prop1,
        query: obj7,
        oldFormErrors: true,
        trackedActionData: obj8,
        rejectWithError: false
      };
      const get = tmp4(5914).get;
      TrackedHTTPUtilsDefault;
      prop1 = undefined;
      if (inviteInstanceId != null) {
        prop1 = inviteInstanceId.failImmediatelyWhenRateLimited;
      }
      obj8 = {
        event: tmp(1266).NetworkActionNames.INVITE_RESOLVE,
        properties(ok) {
              let STREAM;
              let getGuild;
              let id;
              let id1;
              let id2;
              let id3;
              let id4;
              let inputValue;
              let prop;
              let prop1;
              let type;
              let body1 = null;
              if (ok.ok) {
                body1 = ok.body;
              }
              const body = ok.body;
              code = undefined;
              if (body != null) {
                code = body.code;
              }
              const USER_BANNED = constants.USER_BANNED;
              const obj = { resolved: ok.ok, guild_id: id, channel_id: id1, channel_type: type, inviter_id: id2, code: baseCode, input_value: inputValue, location: _location, authenticated: AuthenticationStore.isAuthenticated(), size_total: prop, size_online: prop1, destination_user_id: id3, invite_type: STREAM, user_banned: code === USER_BANNED, user_is_member: null != getGuild(id4) };
              id = undefined;
              const exact = TypeUtils.exact;
              TypeUtils;
              if (body1 != null) {
                const guild = body1.guild;
                if (guild != null) {
                  id = guild.id;
                }
              }
              id1 = undefined;
              if (body1 != null) {
                const channel = body1.channel;
                if (channel != null) {
                  id1 = channel.id;
                }
              }
              type = undefined;
              if (body1 != null) {
                const channel2 = body1.channel;
                if (channel2 != null) {
                  type = channel2.type;
                }
              }
              id2 = undefined;
              if (body1 != null) {
                const inviter = body1.inviter;
                if (inviter != null) {
                  id2 = inviter.id;
                }
              }
              inputValue = undefined;
              if (inviteInstanceId != null) {
                inputValue = inviteInstanceId.inputValue;
              }
              prop = undefined;
              if (body1 != null) {
                prop = body1.approximate_member_count;
              }
              prop1 = undefined;
              if (body1 != null) {
                prop1 = body1.approximate_presence_count;
              }
              id3 = undefined;
              if (body1 != null) {
                const target_user = body1.target_user;
                if (target_user != null) {
                  id3 = target_user.id;
                }
              }
              STREAM = null;
              if (null != body1) {
                if (body1.target_type === InviteTargetTypes.InviteTargetTypes.STREAM) {
                  STREAM = metroImportAll.STREAM;
                } else if (body1.target_type === InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION) {
                  STREAM = metroImportAll.APPLICATION;
                } else {
                  const tmp3Result = InviteTypeUtils;
                  const inviteType = tmp3Result.getInviteType(body1);
                  if (InviteTypes.FRIEND === inviteType) {
                    STREAM = metroImportAll.FRIEND_INVITE;
                  } else if (InviteTypes.GROUP_DM === inviteType) {
                    STREAM = metroImportAll.GDM_INVITE;
                  } else if (InviteTypes.GUILD === inviteType) {
                    STREAM = metroImportAll.SERVER_INVITE;
                  } else {
                    const _String = String;
                    STREAM = String(inviteType);
                  }
                }
              }
              id4 = undefined;
              getGuild = GuildStore.getGuild;
              if (body1 != null) {
                const guild2 = body1.guild;
                if (guild2 != null) {
                  id4 = guild2.id;
                }
              }
              return exact(obj);
            }
      };
      const value2 = get(request);
      const items = [
        value2.then((body) => {
              let STREAM;
              let getGuild;
              let id1;
              let id2;
              let id3;
              let id4;
              let inputValue;
              let type;
              body = body.body;
              if (null != _location) {
                let id = null;
                const track = AnalyticsUtilsDefault.track;
                const INVITE_RESOLVED = metroImportDefault.INVITE_RESOLVED;
                AnalyticsUtilsDefault;
                if (null != body.guild) {
                  id = body.guild.id;
                }
                const obj = { resolved: true, guild_id: id, channel_id: id1, channel_type: type, inviter_id: id2, code: baseCode, input_value: inputValue, location: tmp, authenticated: AuthenticationStore.isAuthenticated(), size_total: null, size_online: null, destination_user_id: id3, invite_type: STREAM, user_is_member: null != getGuild(id4), invite_instance_id: inviteInstanceId };
                id1 = null;
                if (null != body.channel) {
                  id1 = body.channel.id;
                }
                type = null;
                if (null != body.channel) {
                  type = body.channel.type;
                }
                id2 = null;
                if (body.inviter) {
                  id2 = body.inviter.id;
                }
                inputValue = undefined;
                if (closure_2 != null) {
                  inputValue = tmp7.inputValue;
                }
                ({ approximate_member_count: obj.size_total, approximate_presence_count: obj.size_online } = body);
                id3 = null;
                if (null != body.target_user) {
                  id3 = body.target_user.id;
                }
                STREAM = null;
                if (null != body) {
                  if (body.target_type === InviteTargetTypes.InviteTargetTypes.STREAM) {
                    STREAM = metroImportAll.STREAM;
                  } else if (body.target_type === InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION) {
                    STREAM = metroImportAll.APPLICATION;
                  } else {
                    const tmp12Result = InviteTypeUtils;
                    const inviteType = tmp12Result.getInviteType(body);
                    if (InviteTypes.FRIEND === inviteType) {
                      STREAM = metroImportAll.FRIEND_INVITE;
                    } else if (InviteTypes.GROUP_DM === inviteType) {
                      STREAM = metroImportAll.GDM_INVITE;
                    } else if (InviteTypes.GUILD === inviteType) {
                      STREAM = metroImportAll.SERVER_INVITE;
                    } else {
                      const _String = String;
                      STREAM = String(inviteType);
                    }
                  }
                }
                id4 = undefined;
                getGuild = GuildStore.getGuild;
                if (body != null) {
                  const guild = body.guild;
                  if (guild != null) {
                    id4 = guild.id;
                  }
                }
                inviteInstanceId = undefined;
                if (closure_2 != null) {
                  inviteInstanceId = tmp7.inviteInstanceId;
                }
                if (inviteInstanceId == null) {
                  inviteInstanceId = null;
                }
                track(INVITE_RESOLVED, obj, { flush: true });
              }
              return { invite: body, code };
            }, (body) => {
              let inputValue;
              let message;
              let started = 429 === body.status;
              const obj = InviteErrorUtils;
              const result = obj.isTransientInviteError(body.status);
              const tmp6 = !obj5.started;
              if (started) {
                started = obj5.started;
              }
              if (started) {
                const deferAutomaticInviteLookupsFor = inviteLookupCooldown.deferAutomaticInviteLookupsFor;
                inviteLookupCooldown;
                const tmp3Result2 = HTTPUtils;
                const result1 = deferAutomaticInviteLookupsFor(tmp3Result2.getRateLimitFloorMs(body.headers, body.body));
              }
              if (null != _location) {
                const obj2 = { resolved: false, code: baseCode, input_value: inputValue, location: tmp9, authenticated: AuthenticationStore.isAuthenticated(), user_banned: null != body.body && body.body.code === constants.USER_BANNED, error_code: code, error_message: message };
                inputValue = undefined;
                const track = AnalyticsUtilsDefault.track;
                const INVITE_RESOLVED = metroImportDefault.INVITE_RESOLVED;
                AnalyticsUtilsDefault;
                if (inviteInstanceId != null) {
                  inputValue = inviteInstanceId.inputValue;
                }
                body = body.body;
                code = undefined;
                if (body != null) {
                  code = body.code;
                }
                const body2 = body.body;
                message = undefined;
                if (body2 != null) {
                  message = body2.message;
                }
                track(INVITE_RESOLVED, obj2, { flush: true });
              }
              return { invite: null, code, banned: null != body.body && body.body.code === constants.USER_BANNED, transient: result, status: body.status, rateLimitedLocally: tmp6 };
            }),
        promise
      ];
      racePromise = Promise.race(items);
      let result1 = obj4.set(code, obj5);
      return obj5.promise;
    }
  }
  const obj9 = { invite: null, code, cancelled: true };
  return Promise.resolve(obj9);
};
