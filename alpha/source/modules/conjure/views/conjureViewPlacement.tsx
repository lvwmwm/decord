// Module ID: 11161
// Function ID: 11162
// Name: conjureViewPlacement
// Dependencies: [32, 8008, 11162, 12, 2]
// Exports: addConjureViewAppChannel, checkConjureViewPlacement, conjureViewForSurface, conjureViewPlacementCreatedChannels, conjureViewPlacementCreatedRows, conjureViewPlacementForPublish, conjureViewPlacementNeeded, conjureViewPlacementToSend, conjureViewPlacementWire, conjureViewRows, initialConjureViewPlacement, withConjureNewViewChannels

// Module 11161 (conjureViewPlacement)
import ConjureViewsTypes from "ConjureViewsTypes" /* 8008 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 11162 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let map, set2, set3, suggestedSurfaces;

const f103140 = (view) => view.view;
function addConjureViewAppChannelForView(appChannels, views1, id) {
  let items;
  let sum;
  let closure_0 = id;
  let tmp2 = require;
  if (appChannels.appChannels.length >= ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    return appChannels;
  } else {
    const found = views1.find((id) => id.id === closure_0);
    let tmp19 = appChannels;
    if (null != found) {
      const obj = { appChannels: items };
      const merged = Object.assign(appChannels);
      items = [];
      const items1 = [, ];
      const str5 = found.name;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, appChannels.appChannels, 0);
      items1[0] = str5.trim();
      items1[1] = found.id;
      let found1 = items1.find((item) => {
        let tmp2 = "" !== conjureAppChannelNameDefault(item);
        const tmp = dependencyMap;
        if (tmp2) {
          tmp2 = item.length <= require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        }
        return tmp2;
      });
      if (null == found1) {
        const str6 = found.name;
        const tmp29 = conjureAppChannelNameDefault;
        const tmp29Result = tmp29(str6.trim());
        const tmp31 = conjureAppChannelNameDefault(found.id);
        let arr = tmp29Result;
        if ("" === tmp29Result) {
          let str = "app";
          if ("" !== tmp31) {
            str = tmp31;
          }
          arr = str;
        }
        const CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH = ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        let substr = arr;
        if (arr.length > CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
          let diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
          if (CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH > 0) {
            diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
            if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) >= 55296) {
              diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) <= 56319) {
                diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1;
              }
            }
          }
          substr = arr.slice(0, diff);
        }
        found1 = substr;
      }
      appChannels = appChannels.appChannels;
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(appChannels.map((item) => {
        let existing;
        let name;
        ({ name, existing } = item);
        let recordedName;
        const tmp = conjureAppChannelNameDefault;
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name.trim();
        }
        return tmp(recordedName);
      }));
      let num4 = 2;
      let tmp9 = found1;
      if (set.has(conjureAppChannelNameDefault(found1))) {
        while (true) {
          let _HermesInternal = HermesInternal;
          let combined = " " + num4;
          let _Math = Math;
          let bound = Math.max(1, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - combined.length);
          let substr1 = found1;
          if (found1.length > bound) {
            let diff1 = bound;
            if (bound > 0) {
              diff1 = bound;
              if (found1.charCodeAt(bound - 1) >= 55296) {
                diff1 = bound;
                if (found1.charCodeAt(bound - 1) <= 56319) {
                  diff1 = bound - 1;
                }
              }
            }
            substr1 = found1.slice(0, diff1);
          }
          let _HermesInternal2 = HermesInternal;
          let combined1 = "" + substr1.trimEnd() + combined;
          tmp9 = combined1;
          if (!set.has(conjureAppChannelNameDefault(combined1))) {
            break;
          } else {
            num4 = num4 + 1;
            continue;
          }
        }
      }
      const obj2 = { key: "channel-" + sum, name: tmp9, view: id };
      sum = c4 + 1;
      c4 = sum;
      const _HermesInternal3 = HermesInternal;
      id = found.id;
      items[arraySpreadResult] = obj2;
      tmp19 = obj;
    }
    return tmp19;
  }
}
function placedViewIds(appChannels) {
  appChannels = appChannels.appChannels;
  set = new Set(appChannels.map(f103140));
  if (null != appChannels.activity) {
    set.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set.add(appChannels.voiceChannel);
  }
  return set;
}
function conjureAppChannelNameError(arg0, set1) {
  if ("" === arg0) {
    return "empty";
  } else if (arg0.length > ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
    return "too_long";
  } else {
    const tmp4 = conjureAppChannelNameDefault(arg0);
    let str = "unusable";
    if ("" !== tmp4) {
      let str2 = null;
      if (set1.has(tmp4)) {
        str2 = "duplicate";
      }
      str = str2;
    }
    return str;
  }
}
function sentName(nextResult) {
  let existing;
  let name;
  ({ name, existing } = nextResult);
  let recordedName;
  if (existing != null) {
    recordedName = existing.recordedName;
  }
  if (recordedName == null) {
    recordedName = name.trim();
  }
  return recordedName;
}
function conjureViewPlacementForMissingViews(views) {
  let activity;
  let appChannels;
  let found1;
  let obj3;
  let tmp12;
  let tmp8;
  let voiceChannel;
  if (null != views) {
    if (views.placed) {
      if (0 !== views.missingViews.length) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(views.missingViews);
        ({ activity, voiceChannel, appChannels } = views.mounts);
        const found = appChannels.filter((view) => set.has(view.view));
        const tmp = null != activity && set.has(activity);
        if (!tmp) {
          const tmp2 = null != voiceChannel && set.has(voiceChannel);
          if (!tmp2) {
            if (0 === found.length) {
              return null;
            }
          }
        }
        const first = views.views[0];
        let id;
        if (first != null) {
          id = first.id;
        }
        if (id == null) {
          id = null;
        }
        let tmp6 = activity;
        const tmp5 = null != activity && set.has(activity);
        if (tmp5) {
          tmp6 = id;
        }
        const obj = { activity: tmp6, voice_channel: tmp8, app_channels: found1.map((name) => ({ name: name.name, view: name.view })) };
        tmp8 = voiceChannel;
        const tmp7 = null != voiceChannel && set.has(voiceChannel);
        if (tmp7) {
          tmp8 = id;
        }
        const obj2 = { wire: obj, dropped: obj3 };
        found1 = appChannels.filter((view) => !set.has(view.view));
        let tmp10 = null;
        const tmp9 = null != activity && set.has(activity);
        if (tmp9) {
          tmp10 = null;
          if (null == id) {
            tmp10 = activity;
          }
        }
        obj3 = { activity: tmp10, voiceChannel: tmp12, appChannels: found };
        tmp12 = null;
        const tmp11 = null != voiceChannel && set.has(voiceChannel);
        if (tmp11) {
          tmp12 = null;
          if (null == id) {
            tmp12 = voiceChannel;
          }
        }
        return obj2;
      }
    }
  }
  return null;
}
let c4 = 0;
let result = size.fileFinishedImporting("modules/conjure/views/conjureViewPlacement.tsx");

export function initialConjureViewPlacement(views, buildAppChannels) {
  let channelName;
  let flatMapResult;
  let items1;
  let live;
  let personal;
  let substr;
  let tmp17;
  let tmp22;
  ({ personal, live, channelName } = buildAppChannels);
  if (channelName === undefined) {
    channelName = function u() {

    };
  }
  buildAppChannels = buildAppChannels.buildAppChannels;
  if (buildAppChannels === undefined) {
    buildAppChannels = [];
  }
  if (!views.placed) {
    if (!live) {
      let obj;
      if (0 !== views.views.length) {
        const views1 = views.views;
        const first = _slicedToArray(views1, 1)[0];
        if (null == first) {
          obj = { activity: null, voiceChannel: null, appChannels: [] };
          const obj3 = { activity: null, voiceChannel: null, appChannels: [] };
        } else if (personal) {
          obj = { activity: first.id, voiceChannel: null, appChannels: [] };
          const obj4 = { activity: first.id, voiceChannel: null, appChannels: [] };
        } else {
          let found = views1.filter((suggestedSurfaces) => {
            suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
            return suggestedSurfaces.includes("app_channel");
          });
          obj = { activity: null, voiceChannel: null, appChannels: flatMapResult.slice(0, set(8008).CONJURE_MAX_VIEW_APP_CHANNELS) };
          ({ id: obj.activity, id: obj.voiceChannel } = first);
          let obj2 = found;
          if (!views1.some((suggestedSurfaces) => suggestedSurfaces.suggestedSurfaces.length > 0)) {
            let items = [first];
            obj2 = items;
          }
          let tmp2 = globalThis;
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set();
          flatMapResult = obj2.flatMap((name) => {
            let id;
            let items1;
            const items = [, ];
            const str = name.name;
            items[0] = str.trim();
            items[1] = name.id;
            const found = items.find((item) => {
              const tmp2 = conjureAppChannelNameDefault(item);
              let tmp3 = "" !== tmp2;
              const tmp = dependencyMap;
              if (tmp3) {
                tmp3 = item.length <= set(tmp[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              }
              if (tmp3) {
                tmp3 = !set.has(tmp2);
              }
              return tmp3;
            });
            if (null == found) {
              items1 = [];
            } else {
              let tmp2 = set;
              let tmp3 = importDefault;
              set.add(conjureAppChannelNameDefault(found));
              const obj = { key: "channel-" + sum, name: found, view: id };
              sum = c4 + 1;
              c4 = sum;
              const _HermesInternal = HermesInternal;
              id = name.id;
              items1 = [obj];
            }
            return items1;
          });
        }
      }
      if (personal) {
        let activity = obj.activity;
        if (activity == null) {
          const first1 = obj.appChannels[0];
          let view;
          if (first1 != null) {
            view = first1.view;
          }
          activity = view;
        }
        if (activity == null) {
          activity = null;
        }
        const views3 = views.views;
        const first2 = _slicedToArray(views3, 1)[0];
        let tmp33 = null;
        if (null != first2) {
          if (null == activity) {
            activity = first2.id;
          }
          tmp33 = activity;
        }
        return { activity: tmp33, voiceChannel: null, appChannels: [] };
      } else {
        let tmp7 = obj;
        if (live) {
          tmp7 = obj;
          if (!views.placed) {
            const views4 = views.views;
            let set1;
            set2 = undefined;
            const first3 = _slicedToArray(views4, 1)[0];
            let tmp11 = obj;
            if (null != first3) {
              const _Set2 = Set;
              const self3 = this;
              const self4 = this;
              set1 = new Set(views4.map((id) => id.id));
              const _Set3 = Set;
              const appChannels = obj.appChannels;
              const self5 = this;
              const self6 = this;
              set2 = new Set(appChannels.map((item) => {
                let existing;
                let name;
                ({ name, existing } = item);
                let recordedName;
                const tmp = conjureAppChannelNameDefault;
                if (existing != null) {
                  recordedName = existing.recordedName;
                }
                if (recordedName == null) {
                  recordedName = name.trim();
                }
                return tmp(recordedName);
              }));
              const flatMapResult1 = buildAppChannels.flatMap((name) => {
                const tmp = conjureAppChannelNameDefault(name);
                if ("" !== tmp) {
                  let items;
                  const obj2 = set2;
                  if (!set2.has(tmp)) {
                    obj2.add(tmp);
                    let id = name;
                    if (!set1.has(name)) {
                      id = first3.id;
                    }
                    const obj = { key: "channel-" + sum, name, view: id };
                    sum = sum + 1;
                    const _HermesInternal = HermesInternal;
                    items = [obj];
                  }
                  return items;
                }
                items = [];
              });
              const obj6 = { appChannels: items1.slice(0, set(8008).CONJURE_MAX_VIEW_APP_CHANNELS) };
              let merged = Object.assign(obj);
              items1 = [];
              HermesBuiltin.arraySpread(items1, flatMapResult1, HermesBuiltin.arraySpread(items1, obj.appChannels, 0));
              tmp11 = obj6;
            }
            tmp7 = tmp11;
          }
        }
        let placed = views.placed;
        if (placed) {
          placed = null != tmp7.activity || null != tmp7.voiceChannel || tmp7.appChannels.length > 0;
          const tmp13 = null != tmp7.activity || null != tmp7.voiceChannel || tmp7.appChannels.length > 0;
        }
        const obj7 = { activity: tmp17, voiceChannel: tmp22 };
        const merged1 = Object.assign(tmp7);
        if (!placed) {
          let id = tmp7.activity;
          views = views.views;
          const first4 = _slicedToArray(views, 1)[0];
          let tmp21 = null;
          if (null != first4) {
            if (null == id) {
              id = first4.id;
            }
            tmp21 = id;
          }
          tmp17 = tmp21;
        } else {
          tmp17 = null;
        }
        if (!placed) {
          let id2 = tmp7.voiceChannel;
          const views2 = views.views;
          const first5 = _slicedToArray(views2, 1)[0];
          let tmp26 = null;
          if (null != first5) {
            if (null == id2) {
              id2 = first5.id;
            }
            tmp26 = id2;
          }
          tmp22 = tmp26;
        } else {
          tmp22 = null;
        }
        return obj7;
      }
    }
  }
  const mounts = views.mounts;
  const appChannels1 = mounts.appChannels;
  const obj8 = {
    activity: mounts.activity,
    voiceChannel: mounts.voiceChannel,
    appChannels: substr.map((view) => {
      let id;
      let name;
      ({ id, name } = view);
      view = view.view;
      let tmp = channelName(id);
      if (tmp == null) {
        tmp = name;
      }
      const obj = { existing: { id, currentName: tmp, recordedName: name } };
      const obj2 = { key: "channel-" + sum, name: tmp, view };
      sum = sum + 1;
      const merged = Object.assign(obj2);
      return obj;
    })
  };
  substr = appChannels1.slice(0, set(8008).CONJURE_MAX_VIEW_APP_CHANNELS);
  obj = obj8;
}
export function withConjureNewViewChannels(result1, views) {
  let items;
  const appChannels = result1.appChannels;
  const self = this;
  set = new Set(appChannels.map((view) => view.view));
  let newViewChannels = views.newViewChannels;
  if (newViewChannels == null) {
    newViewChannels = [];
  }
  const found = newViewChannels.filter((view) => !set.has(view.view));
  let tmp2 = result1;
  if (0 !== found.length) {
    let obj = { appChannels: items.slice(0, set(8008).CONJURE_MAX_VIEW_APP_CHANNELS) };
    const merged = Object.assign(result1);
    items = [];
    const arraySpreadResult = HermesBuiltin.arraySpread(items, result1.appChannels, 0);
    HermesBuiltin.arraySpread(items, found.map((item) => {
      let name;
      let view;
      const obj = { key: "channel-" + sum, name, view };
      sum = sum + 1;
      ({ name, view } = item);
      return obj;
    }), arraySpreadResult);
    tmp2 = obj;
  }
  return tmp2;
}
export function addConjureViewAppChannel(appChannels, arr) {
  if (appChannels.appChannels.length < ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    if (0 !== arr.length) {
      const _Set = Set;
      appChannels = appChannels.appChannels;
      const self = this;
      const self2 = this;
      set = new Set(appChannels.map(f103140));
      if (null != appChannels.activity) {
        set.add(appChannels.activity);
      }
      if (null != appChannels.voiceChannel) {
        set.add(appChannels.voiceChannel);
      }
      let found = arr.find((id) => !set.has(id.id));
      if (found == null) {
        found = arr[0];
      }
      return addConjureViewAppChannelForView(appChannels, arr, found.id);
    }
  }
  return appChannels;
}
export { addConjureViewAppChannelForView };
export function conjureViewRows(first1, views1, items3, set) {
  const f134537 = (view) => view.view === view;
  const f134538 = (key) => {
    let currentName;
    const existing = key.existing;
    const obj = {
      key: key.key,
      name: currentName,
      creates: !closure_1_1.some((name) => {
        let existing;
        let name2;
        name = name.name;
        ({ name: name2, existing } = closure_0);
        let recordedName;
        const tmp = closure_2_1(closure_2_2[2]);
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name2.trim();
        }
        return name === tmp(recordedName);
      })
    };
    currentName = undefined;
    if (existing != null) {
      currentName = existing.currentName;
    }
    if (currentName == null) {
      currentName = closure_1(set[2])(key.name);
    }
    let closure_0 = key;
    return obj;
  };
  const f134539 = (name) => name.name;
  const f134540 = (creates) => creates.creates;
  let closure_1 = items3;
  if (set === undefined) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  set2 = undefined;
  let appChannels = first1.appChannels;
  const set1 = new Set(appChannels.map(f103140));
  if (null != first1.activity) {
    set1.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set1.add(first1.voiceChannel);
  }
  set2 = new Set(views1.map((id) => id.id));
  const appChannels1 = first1.appChannels;
  set3 = new Set(appChannels1.map(f103140));
  if (null != first1.activity) {
    set3.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set3.add(first1.voiceChannel);
  }
  const items = [...set3];
  let found = items.filter((item) => !set2.has(item));
  const items1 = [
    ...views1.map((id) => {
      id = id.id;
      const appChannels = id.appChannels;
      const name = id.name;
      const found = appChannels.filter(f134537);
      const mapped = found.map(f134538);
      const obj = { view: id, name, missing: false, channels: mapped.map(f134539), createsChannel: mapped.some(f134540), appChannels: mapped };
      if (set.has(id)) {
        if (0 === mapped.length) {
          obj.status = "cant_add";
        }
        return obj;
      }
      if (!set1.has(id)) {
        obj.status = "unplaced";
      }
    }),
    ...found.map((view) => {
      first1 = view;
      const appChannels = first1.appChannels;
      const found = appChannels.filter(f134537);
      const mapped = found.map(f134538);
      let obj = { view, name: view, missing: true, channels: mapped.map(f134539), createsChannel: mapped.some(f134540), appChannels: mapped };
      return obj;
    })
  ];
  return items1;
}
export function conjureViewForSurface(activity, memo, views1) {
  let closure_0 = activity;
  let tmp = "activity" === activity ? memo.activity : memo.voiceChannel;
  let closure_1 = tmp;
  if (null == tmp) {
    let found = views1.find((suggestedSurfaces) => {
      suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
      return suggestedSurfaces.includes(activity);
    });
    if (found == null) {
      found = views1[0];
    }
    let id;
    if (found != null) {
      id = found.id;
    }
    if (id == null) {
      id = null;
    }
    tmp = id;
  }
  return tmp;
}
export { conjureAppChannelNameError };
export function checkConjureViewPlacement(appChannels, arr) {
  set = new Set(arr.map((id) => id.id));
  const tmp2 = placedViewIds(appChannels);
  let closure_1 = tmp2;
  const items = [...tmp2];
  const found = items.filter((item) => !set.has(item));
  map = new Map();
  const set1 = new Set();
  const iter = appChannels.appChannels[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    let tmp6 = sentName(nextResult);
    let tmp7 = tmp6;
    let tmp9 = conjureAppChannelNameError(tmp6, set1);
    if (null != tmp9) {
      let result = map.set(tmp4.key, tmp10);
    } else {
      let addResult = set1.add(conjureAppChannelNameDefault(tmp7));
    }
    continue;
  }
  const obj = { channelErrors: map, missingViews: found, unplacedViews: arr.filter((id) => !set.has(id.id)), blocked: map.size > 0 || found.length > 0 };
  return obj;
}
export function conjureViewPlacementWire(result2) {
  let appChannels;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  let c0 = tmp;
  const obj = {
    activity: result2.activity,
    voice_channel: result2.voiceChannel,
    app_channels: appChannels.map((view) => {
      let existing;
      let name;
      ({ name, existing } = view);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      let obj3 = null != c0;
      const obj = c0;
      if (obj3) {
        let closure_0 = view;
        obj3 = !obj.some((name) => {
          let existing;
          let name2;
          name = name.name;
          ({ name: name2, existing } = closure_0);
          let recordedName;
          const tmp = closure_2_1(closure_2_2[2]);
          if (existing != null) {
            recordedName = existing.recordedName;
          }
          if (recordedName == null) {
            recordedName = name2.trim();
          }
          return name === tmp(recordedName);
        });
      }
      const obj2 = { name: recordedName, view: view.view };
      const tmp2 = obj3 && view.private && { private: true };
      const merged = Object.assign(tmp2);
      if (obj3) {
        obj3 = null != view.originalName;
      }
      if (obj3) {
        const tmp6 = conjureAppChannelNameDefault(view.originalName);
        obj3 = tmp6 !== conjureAppChannelNameDefault(recordedName);
      }
      if (obj3) {
        obj3 = { custom_name: true };
      }
      const merged1 = Object.assign(obj3);
      return obj2;
    })
  };
  appChannels = result2.appChannels;
  return obj;
}
export function conjureViewPlacementToSend(first1, arg1, mounted) {
  let appChannels;
  let appChannels1;
  let live;
  let placed;
  mounted = undefined;
  ({ live, placed } = mounted);
  if (mounted === undefined) {
    mounted = null;
  }
  let obj = {
    activity: first1.activity,
    voice_channel: first1.voiceChannel,
    app_channels: appChannels1.map((view) => {
      let existing;
      let name;
      ({ name, existing } = view);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      let obj3 = null != c0;
      const obj = c0;
      if (obj3) {
        let closure_0 = view;
        obj3 = !obj.some((name) => {
          let existing;
          let name2;
          name = name.name;
          ({ name: name2, existing } = closure_0);
          let recordedName;
          const tmp = closure_2_1(closure_2_2[2]);
          if (existing != null) {
            recordedName = existing.recordedName;
          }
          if (recordedName == null) {
            recordedName = name2.trim();
          }
          return name === tmp(recordedName);
        });
      }
      const obj2 = { name: recordedName, view: view.view };
      const tmp2 = obj3 && view.private && { private: true };
      const merged = Object.assign(tmp2);
      if (obj3) {
        obj3 = null != view.originalName;
      }
      if (obj3) {
        const tmp6 = conjureAppChannelNameDefault(view.originalName);
        obj3 = tmp6 !== conjureAppChannelNameDefault(recordedName);
      }
      if (obj3) {
        obj3 = { custom_name: true };
      }
      const merged1 = Object.assign(obj3);
      return obj2;
    })
  };
  appChannels1 = first1.appChannels;
  const app_channels = obj.app_channels;
  if (live) {
    if (!placed) {
      let tmp6;
      if (!app_channels.some((item) => item.private)) {
        let tmp2 = arg1;
        tmp6 = null;
        let c0 = null;
        const tmp5 = mounted(12);
        let obj3 = {
          activity: null,
          voice_channel: null,
          app_channels: appChannels.map((view) => {
                  let existing;
                  let name;
                  ({ name, existing } = view);
                  let recordedName;
                  if (existing != null) {
                    recordedName = existing.recordedName;
                  }
                  if (recordedName == null) {
                    recordedName = name.trim();
                  }
                  let obj3 = null != c0;
                  const obj = c0;
                  if (obj3) {
                    let closure_0 = view;
                    obj3 = !obj.some((name) => {
                      let existing;
                      let name2;
                      name = name.name;
                      ({ name: name2, existing } = closure_0);
                      let recordedName;
                      const tmp = closure_2_1(closure_2_2[2]);
                      if (existing != null) {
                        recordedName = existing.recordedName;
                      }
                      if (recordedName == null) {
                        recordedName = name2.trim();
                      }
                      return name === tmp(recordedName);
                    });
                  }
                  const obj2 = { name: recordedName, view: view.view };
                  const tmp2 = obj3 && view.private && { private: true };
                  const merged = Object.assign(tmp2);
                  if (obj3) {
                    obj3 = null != view.originalName;
                  }
                  if (obj3) {
                    const tmp6 = conjureAppChannelNameDefault(view.originalName);
                    obj3 = tmp6 !== conjureAppChannelNameDefault(recordedName);
                  }
                  if (obj3) {
                    obj3 = { custom_name: true };
                  }
                  const merged1 = Object.assign(obj3);
                  return obj2;
                })
        };
        ({ activity: obj2.activity, voiceChannel: obj2.voice_channel, appChannels } = arg1);
        const isEqual = tmp5.isEqual;
      }
      return tmp6;
    }
  }
  tmp6 = obj;
}
export { conjureViewPlacementForMissingViews };
export function conjureViewPlacementForPublish(views1, arg1) {
  let activity;
  let appChannels;
  let items;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.personal;
  if (flag === undefined) {
    flag = false;
  }
  if (null != views1) {
    if (views1.placed) {
      let wire;
      const first = views1.views[0];
      let id;
      if (first != null) {
        id = first.id;
      }
      if (id == null) {
        id = null;
      }
      const tmp4 = conjureViewPlacementForMissingViews(views1);
      if (null != tmp4) {
        wire = tmp4.wire;
      } else {
        wire = { activity: views1.mounts.activity, voice_channel: views1.mounts.voiceChannel, app_channels: appChannels.map((name) => ({ name: name.name, view: name.view })) };
        appChannels = views1.mounts.appChannels;
      }
      if (flag) {
        let activity1 = wire.activity;
        if (activity1 == null) {
          const first1 = views1.mounts.appChannels[0];
          let view;
          if (first1 != null) {
            view = first1.view;
          }
          activity1 = view;
        }
        if (activity1 == null) {
          activity1 = null;
        }
        const views = views1.views;
        const first2 = _slicedToArray(views, 1)[0];
        let tmp28 = null;
        if (null != first2) {
          if (null == activity1) {
            activity1 = first2.id;
          }
          tmp28 = activity1;
        }
        return { activity: tmp28, voice_channel: null, app_channels: [] };
      } else {
        let tmp5 = null == views1.mounts.activity && null == views1.mounts.voiceChannel && 0 === views1.mounts.appChannels.length;
        const _Set = Set;
        const app_channels = wire.app_channels;
        const self = this;
        const self2 = this;
        set = new Set(app_channels.map((view) => view.view));
        let newViewChannels = views1.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter((view) => !set.has(view.view));
        let tmp9 = wire;
        if (0 !== found.length) {
          const obj3 = { app_channels: items.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) };
          const merged = Object.assign(wire);
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items, wire.app_channels, 0);
          HermesBuiltin.arraySpread(items, found.map((name) => ({ name: name.name, view: name.view })), arraySpreadResult);
          tmp9 = obj3;
        }
        if (!tmp5) {
          tmp5 = null == tmp9.activity && null == tmp9.voice_channel && 0 === tmp9.app_channels.length;
        }
        const obj4 = { activity, voice_channel: id };
        const merged1 = Object.assign(tmp9);
        activity = id;
        if (!tmp5) {
          activity = tmp9.activity;
        }
        if (!tmp5) {
          id = tmp9.voice_channel;
        }
        return obj4;
      }
    }
  }
  return null;
}
export function conjureViewPlacementNeeded(placed) {
  let tmp = null != placed;
  if (tmp) {
    placed = placed.placed;
    let tmp2 = !placed;
    if (placed) {
      tmp2 = placed.missingViews.length > 0;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function conjureViewPlacementCreatedChannels(draft, appChannels) {
  appChannels = draft.appChannels;
  return appChannels.filter((item) => {
    appChannels = item;
    return !appChannels.some((name) => {
      let existing;
      let name2;
      name = name.name;
      ({ name: name2, existing } = closure_0);
      let recordedName;
      const tmp = closure_2_1(closure_2_2[2]);
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name2.trim();
      }
      return name === tmp(recordedName);
    });
  }).length;
}
export function conjureViewPlacementCreatedRows(first1, items4) {
  const appChannels = first1.appChannels;
  const found = appChannels.filter((item) => {
    items4 = item;
    return !items4.some((name) => {
      let existing;
      let name2;
      name = name.name;
      ({ name: name2, existing } = closure_0);
      let recordedName;
      const tmp = closure_2_1(closure_2_2[2]);
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name2.trim();
      }
      return name === tmp(recordedName);
    });
  });
  return found.map((key) => {
    let flag;
    const obj = { key: key.key, label: "#" + conjureAppChannelNameDefault(key.name), isPrivate: flag };
    flag = key.private;
    if (flag == null) {
      flag = false;
    }
    return obj;
  });
}
