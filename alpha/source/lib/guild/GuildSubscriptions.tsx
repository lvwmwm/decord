// Module ID: 15437
// Function ID: 15438
// Name: GuildSubscriptions
// Dependencies: [1071, 5171, 15438, 12468, 15439, 5147, 12, 2]

// Module 15437 (GuildSubscriptions)
import _modDef12 from "module_12" /* 12 */;
import Constants from "Constants" /* 1071 */;
import Timers from "Timers" /* 5147 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import GuildChannelSubscriptions from "GuildChannelSubscriptions" /* 12468 */;
import GuildMemberSubscriptionsDefault from "GuildMemberSubscriptions" /* 15438 */;
import GuildThreadSubscriptionsDefault from "GuildThreadSubscriptions" /* 15439 */;
import size from "module_2" /* 2 */;

const GuildChannelSubscriptionsDefault = GuildChannelSubscriptions;

const ME = Constants.ME;
const result = size.fileFinishedImporting("lib/guild/GuildSubscriptions.tsx");
class GuildSubscriptions {
  constructor(_onChange) {
    const f111275 = (guildId, members) => {
      obj = { members };
      return obj._enqueue(guildId, obj);
    };
    const f111276 = (guildId, channels) => {
      obj = { channels };
      return obj._enqueue(guildId, obj);
    };
    const f111277 = (guildId, thread_member_lists) => {
      obj = { thread_member_lists };
      return obj._enqueue(guildId, obj);
    };
    let obj = Object.create(new.target.prototype);
    obj._members = new GuildMemberSubscriptionsDefault(f111275);
    new GuildMemberSubscriptionsDefault(f111275);
    obj._channels = new GuildChannelSubscriptionsDefault(f111276);
    new GuildChannelSubscriptionsDefault(f111276);
    obj._threadMemberLists = new GuildThreadSubscriptionsDefault(f111277);
    new GuildThreadSubscriptionsDefault(f111277);
    obj._typing = new Set();
    new Set();
    obj._threads = new Set();
    new Set();
    obj._activities = new Set();
    new Set();
    obj._memberUpdates = new Set();
    new Set();
    obj._subscribed = new Set();
    obj._pending = {};
    new Set();
    const delayedCall = new Timers.DelayedCall(0, () => obj.flush());
    obj._flush = delayedCall;
    obj._onChange = _onChange;
    return obj;
  }
  _enqueue(guildId, arg1) {
    const _pending = this._pending;
    const obj = {};
    const merged = Object.assign(this._pending[guildId]);
    const merged1 = Object.assign(arg1);
    _pending[guildId] = obj;
    const _flush = this._flush;
    _flush.delay();
  }
  reset() {
    const _subscribed = this._subscribed;
    _subscribed.clear();
    this._pending = {};
    const _members = this._members;
    _members.reset();
    const _memberUpdates = this._memberUpdates;
    _memberUpdates.clear();
    const _channels = this._channels;
    _channels.reset();
    const _threadMemberLists = this._threadMemberLists;
    _threadMemberLists.reset();
    const _typing = this._typing;
    _typing.clear();
    const _threads = this._threads;
    _threads.clear();
    const _activities = this._activities;
    _activities.clear();
  }
  get(arg0) {
    let _activities;
    let _channels;
    let _memberUpdates;
    let _members;
    let _threadMemberLists;
    let _threads;
    let _typing;
    const obj = { typing: _typing.has(arg0), threads: _threads.has(arg0), activities: _activities.has(arg0), members: _members.get(arg0), member_updates: _memberUpdates.has(arg0), channels: _channels.get(arg0), thread_member_lists: _threadMemberLists.get(arg0) };
    _typing = this._typing;
    _threads = this._threads;
    _activities = this._activities;
    _members = this._members;
    _memberUpdates = this._memberUpdates;
    _channels = this._channels;
    _threadMemberLists = this._threadMemberLists;
    return obj;
  }
  getSubscribedThreadIds() {
    const _threadMemberLists = this._threadMemberLists;
    return _threadMemberLists.getSubscribedThreadIds();
  }
  isSubscribedToThreads(arg0) {
    const _threads = this._threads;
    return _threads.has(arg0);
  }
  isSubscribedToAnyMember(arg0) {
    const _members = this._members;
    let flag = _members.isSubscribedToAnyMember(arg0);
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
  isSubscribedToMemberUpdates(arg0) {
    let flag = this.get(arg0).member_updates;
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
  forEach(arg0) {
    const _subscribed = this._subscribed;
    const item = _subscribed.forEach(arg0);
  }
  clearWithoutFlushing(id, c0) {
    const self = this;
    let hasItem = !c0;
    const tmp = id;
    if (!c0) {
      const _threads = self._threads;
      hasItem = _threads.has(id);
    }
    if (!hasItem) {
      const _subscribed = self._subscribed;
      _subscribed.delete(id);
    }
    delete self._pending[tmp];
    const _members = self._members;
    _members.clear(id);
    const _channels = self._channels;
    _channels.clear(id);
    const _threadMemberLists = self._threadMemberLists;
    _threadMemberLists.clear(id);
    const _typing = self._typing;
    _typing.delete(id);
    const _memberUpdates = self._memberUpdates;
    _memberUpdates.delete(id);
    if (c0) {
      const _threads2 = self._threads;
      _threads2.delete(id);
    }
    const _activities = self._activities;
    _activities.delete(id);
  }
  flush() {
    const self = this;
    const arr = _modDef12;
    const item = arr.forEach(this._pending, (arg0, arg1) => {
      const _subscribed = self._subscribed;
      _subscribed.add(arg1);
    });
    this._onChange(this._pending);
    this._pending = {};
  }
  subscribeUser(id, userId) {
    let tmp = null != id && "null" !== id && id !== ME && "undefined" !== id;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(id);
    }
    if (tmp) {
      const self = this;
      const _members = this._members;
      const subscription = _members.subscribe(id, userId);
    }
  }
  unsubscribeUser(guildId, userId) {
    let tmp = null != guildId && "null" !== guildId && guildId !== ME && "undefined" !== guildId;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(guildId);
    }
    if (tmp) {
      const self = this;
      const _members = this._members;
      _members.unsubscribe(guildId, userId);
    }
  }
  subscribeChannel(id, arg1, arg2) {
    let flag = arg3;
    if (arg3 === undefined) {
      flag = false;
    }
    let tmp = null != id && "null" !== id && id !== ME && "undefined" !== id;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(id);
    }
    let subscription = tmp;
    if (subscription) {
      const self = this;
      const _channels = this._channels;
      subscription = _channels.subscribe(id, arg1, arg2, flag);
    }
    return subscription;
  }
  subscribeToMemberUpdates(id) {
    let tmp = null != id && "null" !== id && id !== ME && "undefined" !== id;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(id);
    }
    if (tmp) {
      const self = this;
      this._enqueue(id, { member_updates: true });
      const _memberUpdates = this._memberUpdates;
      _memberUpdates.add(id);
    } else {
      return false;
    }
  }
  unsubscribeFromMemberUpdates(id) {
    let tmp = null != id && "null" !== id && id !== ME && "undefined" !== id;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(id);
    }
    if (tmp) {
      const self = this;
      this._enqueue(id, { member_updates: false });
    } else {
      return false;
    }
  }
  subscribeThreadMemberList(guildId1, channelId, channelId2) {
    let tmp = null != guildId1 && "null" !== guildId1 && guildId1 !== ME && "undefined" !== guildId1;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(guildId1);
    }
    let subscription = tmp;
    if (subscription) {
      const self = this;
      const _threadMemberLists = this._threadMemberLists;
      subscription = _threadMemberLists.subscribe(guildId1, channelId, channelId2);
    }
    return subscription;
  }
  unsubscribeThreadMemberList(guild_id, id) {
    let tmp = null != guild_id && "null" !== guild_id && guild_id !== ME && "undefined" !== guild_id;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(guild_id);
    }
    let unsubscribeResult = tmp;
    if (unsubscribeResult) {
      const self = this;
      const _threadMemberLists = this._threadMemberLists;
      unsubscribeResult = _threadMemberLists.unsubscribe(guild_id, id);
    }
    return unsubscribeResult;
  }
  subscribeToGuild(guildId) {
    this._subscribeToFeature(guildId, this._typing, { typing: true });
    this._subscribeToFeature(guildId, this._activities, { activities: true });
    this._subscribeToFeature(guildId, this._threads, { threads: true });
  }
  _subscribeToFeature(guildId, _activities, arg2) {
    let tmp = null != guildId && "null" !== guildId && guildId !== ME && "undefined" !== guildId;
    if (tmp) {
      const obj = PseudoGuildLookup;
      tmp = !obj.isPseudoGuildViewId(guildId);
    }
    if (tmp) {
      if (!_activities.has(guildId)) {
        const self = this;
        _activities.add(guildId);
        this._enqueue(guildId, arg2);
      }
    }
  }
}
const prototype = GuildSubscriptions.prototype;

export default GuildSubscriptions;
export const MINIMUM_RANGE = GuildChannelSubscriptions.MINIMUM_RANGE;
export const DEFAULT_RANGES = GuildChannelSubscriptions.DEFAULT_RANGES;
