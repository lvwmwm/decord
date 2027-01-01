// Module ID: 19704
// Function ID: 19705
// Name: useConjureViewPlacement
// Dependencies: [32, 19, 5250, 1114, 4499, 8008, 11061, 504, 11161, 2]
// Exports: conjureAppChannelNameErrorMessage, conjureViewSettingChoices, default

// Module 19704 (useConjureViewPlacement)
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 8008 */;
import conjureViewPlacement from "conjureViewPlacement" /* 11161 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channel, id, importDefault, rememberName, set;

let react = react_mod;
let result = size.fileFinishedImporting("modules/conjure/views/useConjureViewPlacement.tsx");

export default function useConjureViewPlacement(install_scope, views) {
  let K90CLK;
  let _null;
  let appChannels2;
  let conjureViewPlacementCreatedRows;
  let conjureViewPlacementToSend;
  let conjureViewRows;
  let formatToPlainString;
  let formatToPlainString2Result;
  let formatToPlainString3Result;
  let items3;
  let items4;
  let mapped;
  let obj10;
  let obj7;
  let personal;
  let previewAppChannels;
  let tmp13;
  let tmp14;
  let tmp18;
  function channelName(arg0) {
    return closure_1_7[arg0];
  }
  _require = views;
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  importDefault = tmp;
  let obj = arg3;
  if (arg3 === undefined) {
    obj = {};
  }
  let flag = obj.asFirstPublish;
  if (flag === undefined) {
    flag = false;
  }
  react = undefined;
  let c5;
  let appChannels1;
  let closure_7;
  let first1;
  let closure_11;
  let closure_12;
  let memo;
  let closure_15;
  let isMissing;
  let viewChoices;
  let channelErrors;
  set = undefined;
  let first;
  let views1;
  function withPending(result1) {
    let obj3;
    let obj4;
    let voiceChannel;
    if (null != _null) {
      const obj2 = { activity: _null.activity, voiceChannel };
      const merged = Object.assign(result1);
      voiceChannel = null;
      if (!personal) {
        voiceChannel = tmp.voiceChannel;
      }
      return obj2;
    } else {
      let tmp3;
      if (!personal) {
        let requestedAppLauncher;
        if (views != null) {
          requestedAppLauncher = views.requestedAppLauncher;
        }
        tmp3 = requestedAppLauncher;
      }
      let tmp4 = result1;
      if (null != tmp3) {
        tmp4 = result1;
        if (null != views) {
          let tmp5;
          if (tmp3) {
            const obj5 = { activity: obj3.conjureViewForSurface("activity", result1, views.views), voiceChannel: obj4.conjureViewForSurface("voice_channel", result1, views.views) };
            const merged1 = Object.assign(result1);
            obj3 = conjureViewPlacement;
            tmp5 = obj5;
            obj4 = conjureViewPlacement;
          } else {
            tmp5 = result1;
            if (result1.appChannels.length > 0) {
              const obj = { activity: null, voiceChannel: null };
              const merged2 = Object.assign(result1);
              tmp5 = obj;
            }
          }
          tmp4 = tmp5;
        }
      }
      return tmp4;
    }
  }
  function applyAppLauncherDefault(appChannels) {
    let obj4;
    let obj5;
    let result;
    let result1;
    const tmp = personal;
    if (tmp) {
      return appChannels;
    } else if (0 === appChannels.appChannels.length) {
      let tmp16 = appChannels;
      if (null == appChannels.activity) {
        tmp16 = appChannels;
        if (null == appChannels.voiceChannel) {
          const obj3 = { activity: obj4.conjureViewForSurface("activity", first, views1), voiceChannel: obj5.conjureViewForSurface("voice_channel", first, views1) };
          const merged = Object.assign(appChannels);
          obj4 = conjureViewPlacement;
          tmp16 = obj3;
          obj5 = conjureViewPlacement;
        }
      }
      return tmp16;
    } else {
      const tmp26 = closure_12;
      if (!tmp26) {
        if (null == c1) {
          let requestedAppLauncher;
          if (views != null) {
            requestedAppLauncher = views.requestedAppLauncher;
          }
          if (null == requestedAppLauncher) {
            appChannels = appChannels.appChannels;
            const everyResult = appChannels.every((item) => true === item.private);
            const obj6 = { activity: result, voiceChannel: result1 };
            const merged1 = Object.assign(appChannels);
            result = null;
            if (!everyResult) {
              const obj = conjureViewPlacement;
              result = obj.conjureViewForSurface("activity", first, views1);
            }
            result1 = null;
            if (!everyResult) {
              const obj2 = conjureViewPlacement;
              result1 = obj2.conjureViewForSurface("voice_channel", first, views1);
            }
            return obj6;
          }
        }
      }
      return appChannels;
    }
  }
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  if (views == null) {
    views = null;
  }
  let tmp3 = "user" === install_scope.install_scope;
  react = tmp3;
  let isConjureLiveResult = null != views;
  if (isConjureLiveResult) {
    let tmp5 = _require;
    let tmp6 = flag;
    let obj2 = require("ConjurePublishTypes");
    isConjureLiveResult = obj2.isConjureLive(views.publishState);
  }
  c5 = isConjureLiveResult;
  appChannels1 = undefined;
  if (views != null) {
    appChannels1 = views.mounts.appChannels;
  }
  let tmp8 = flag;
  let obj3 = require("get initialized");
  let items = [c5];
  let items1 = [appChannels1];
  closure_7 = obj3.useStateFromStoresObject(items, () => {
    let items = appChannels1;
    const _Object = Object;
    if (appChannels1 == null) {
      items = [];
    }
    return fromEntries(items.map((id) => {
      id = id.id;
      const items = [id, ];
      channel = channel.getChannel(id);
      let name;
      if (channel != null) {
        name = channel.name;
      }
      items[1] = name;
      return items;
    }));
  }, items1);
  let obj4 = react;
  const tmp9 = views(react.useState(() => {
    let previewAppChannels;
    let tmp8;
    let tmp2 = null;
    if (null != views) {
      const obj = { personal, live: tmp8, channelName, buildAppChannels: previewAppChannels };
      tmp8 = !flag;
      const initialConjureViewPlacement = conjureViewPlacement.initialConjureViewPlacement;
      conjureViewPlacement;
      const tmp3 = require;
      const tmp6 = personal;
      if (!flag) {
        tmp8 = c5;
      }
      previewAppChannels = undefined;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      const result = initialConjureViewPlacement(tmp, obj);
      let result1 = result;
      if (!tmp6) {
        const tmp3Result = tmp3(11161);
        result1 = tmp3Result.withConjureNewViewChannels(result, tmp);
      }
      tmp2 = result1;
    }
    return tmp2;
  }), 2);
  first = tmp9[0];
  const tmp11 = tmp9[1];
  [tmp13, tmp14] = views(react.useState(flag), 2);
  const tmp12 = views(react.useState(flag), 2);
  const tmp15 = views(react.useState(() => {
    let tmp2 = null;
    if (null != first) {
      tmp2 = withPending(tmp);
    }
    return tmp2;
  }), 2);
  first1 = tmp15[0];
  closure_11 = tmp17;
  if (null == first1) {
    if (null != views) {
      let obj5 = { personal: tmp3, live: tmp18, channelName, buildAppChannels: previewAppChannels };
      tmp18 = !flag;
      let initialConjureViewPlacement = tmp7(tmp8[8]).initialConjureViewPlacement;
      require("conjureViewPlacement");
      if (!flag) {
        tmp18 = isConjureLiveResult;
      }
      previewAppChannels = undefined;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      let result = initialConjureViewPlacement(views, obj5);
      let result1 = result;
      if (!tmp3) {
        const tmp7Result5 = require("conjureViewPlacement");
        result1 = tmp7Result5.withConjureNewViewChannels(result, views);
      }
      tmp11(result1);
      tmp14(flag);
      tmp15[1](withPending(result1));
    }
  }
  closure_12 = tmp25;
  views1 = undefined;
  if (views != null) {
    views1 = views.views;
  }
  let items2 = [first1, views1];
  memo = obj4.useMemo(() => {
    let result = null;
    if (null != first1) {
      result = null;
      if (null != views1) {
        const obj = conjureViewPlacement;
        result = obj.checkConjureViewPlacement(tmp, tmp3);
      }
    }
    return result;
  }, items2);
  closure_15 = obj4.useCallback((arg0) => {
    let closure_0 = arg0;
    return closure_11((arg0) => {
      let tmp = arg0;
      if (null != arg0) {
        tmp = closure_0(arg0);
      }
      return tmp;
    });
  }, []);
  if (null != first1) {
    if (null != first) {
      if (null != views) {
        if (null != views1) {
          if (null != memo) {
            let length2;
            isMissing = function isMissing(view) {
              let hasItem = null != view;
              if (hasItem) {
                const missingViews = memo.missingViews;
                hasItem = missingViews.includes(view);
              }
              return hasItem;
            };
            viewChoices = function viewChoices(value) {
              let intl;
              let obj2;
              if (null != value) {
                if (typeof isMissing === "function") {
                  let items2;
                  let hasItem = null != value;
                  if (hasItem) {
                    const missingViews = memo.missingViews;
                    hasItem = missingViews.includes(value);
                  }
                  if (hasItem) {
                    const obj = { value, label: intl.formatToPlainString(_modDef4499.qRfT8T, obj2), missing: true };
                    intl = intl5.intl;
                    const items = [obj];
                    items2 = items;
                    obj2 = { view: value };
                  }
                  const items1 = [];
                  const arraySpreadResult = HermesBuiltin.arraySpread(items1, items2, 0);
                  HermesBuiltin.arraySpread(items1, views1.map((id) => ({ value: id.id, label: id.name, missing: false })), arraySpreadResult);
                  return items1;
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }
              items2 = [];
            };
            channelErrors = memo.channelErrors;
            let prop = views.viewsWithoutAppChannel;
            const _Set2 = Set;
            if (prop == null) {
              prop = [];
            }
            const self = this;
            const self2 = this;
            const _Set21 = new _Set2(prop);
            set = _Set21;
            const appChannels3 = first.appChannels;
            let appChannels = first1.appChannels;
            const length = appChannels3.filter((existing) => null == existing.existing).length;
            if (_Set21.size > 0) {
              length2 = tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS - length + tmp31;
            } else {
              length2 = first1.appChannels.length;
            }
            if (length2 < require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS) {
              const _Set = Set;
              const self3 = this;
              const self4 = this;
              set = new Set();
            }
            let obj6 = {
              views: views1,
              personal: tmp3,
              draft: first1,
              rows: conjureViewRows(first1, views1, items3, set),
              setLaunchable(arg0) {
                          let closure_0 = arg0;
                          return closure_15((arg0) => {
                            let result;
                            const obj = { activity: result };
                            const merged = Object.assign(arg0);
                            result = null;
                            if (closure_0) {
                              const obj2 = conjureViewPlacement;
                              result = obj2.conjureViewForSurface("activity", first, views1);
                            }
                            return obj;
                          });
                        },
              setPinnableInVoice(arg0) {
                          let closure_0 = arg0;
                          return closure_15((arg0) => {
                            let result;
                            const obj = { voiceChannel: result };
                            const merged = Object.assign(arg0);
                            result = null;
                            if (closure_0) {
                              result = null;
                              if (!personal) {
                                const obj2 = conjureViewPlacement;
                                result = obj2.conjureViewForSurface("voice_channel", first, views1);
                              }
                            }
                            return obj;
                          });
                        },
              surfaceChoices(value) {
                          let intl;
                          const obj = { value: null, label: intl.string(_modDef4499.tkc5qm), missing: false };
                          intl = intl5.intl;
                          const items = [obj, ...viewChoices(value)];
                          return items;
                        },
              channelChoices(view) {
                          return viewChoices(view);
                        },
              setActivity(arg0) {
                          let closure_0 = arg0;
                          return closure_15((arg0) => {
                            const obj = { activity };
                            const merged = Object.assign(arg0);
                            return obj;
                          });
                        },
              setVoiceChannel(arg0) {
                          let closure_0 = arg0;
                          return closure_15((arg0) => {
                            const obj = { voiceChannel };
                            const merged = Object.assign(arg0);
                            return obj;
                          });
                        },
              addAppChannel() {
                          return closure_15((appChannels) => {
                            const obj = views(flag[8]);
                            return applyAppLauncherDefault(obj.addConjureViewAppChannel(appChannels, views1));
                          });
                        },
              addAppChannelForView(arg0) {
                          let closure_0 = arg0;
                          return closure_15((appChannels) => {
                            const obj = conjureViewPlacement;
                            return applyAppLauncherDefault(obj.addConjureViewAppChannelForView(appChannels, views1, closure_0));
                          });
                        },
              removeAppChannel(key) {
                          let closure_0 = key;
                          return closure_15((appChannels) => {
                            const f147986 = () => null;
                            const obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f147989(key);
                                  if (items == null) {
                                    items = [];
                                  }
                                  tmp = items;
                                }
                                return tmp;
                              })
                            };
                            const merged = Object.assign(appChannels);
                            appChannels = appChannels.appChannels;
                            return applyAppLauncherDefault(obj);
                          });
                        },
              renameAppChannel(key, arg1, arg2) {
                          let closure_0 = key;
                          let closure_1 = arg1;
                          let closure_2 = arg2;
                          return closure_15((appChannels) => {
                            const f147987 = (originalName) => {
                              const obj = { name: f147987 };
                              const merged = Object.assign(originalName);
                              rememberName = undefined;
                              if (rememberName != null) {
                                rememberName = rememberName.rememberName;
                              }
                              if (rememberName) {
                                let name = originalName.originalName;
                                if (name == null) {
                                  name = originalName.name;
                                }
                                rememberName = { originalName: name };
                                const obj2 = { originalName: name };
                              }
                              const merged1 = Object.assign(rememberName);
                              return obj;
                            };
                            let obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f147989(key);
                                  if (items == null) {
                                    items = [];
                                  }
                                  tmp = items;
                                }
                                return tmp;
                              })
                            };
                            let merged = Object.assign(appChannels);
                            appChannels = appChannels.appChannels;
                            return obj;
                          });
                        },
              setAppChannelView(key, arg1) {
                          let closure_0 = key;
                          let closure_1 = arg1;
                          return closure_15((appChannels) => {
                            const f147988 = (arg0) => {
                              const obj = { view: f147988 };
                              const merged = Object.assign(arg0);
                              return obj;
                            };
                            let obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f147989(key);
                                  if (items == null) {
                                    items = [];
                                  }
                                  tmp = items;
                                }
                                return tmp;
                              })
                            };
                            let merged = Object.assign(appChannels);
                            appChannels = appChannels.appChannels;
                            return obj;
                          });
                        },
              createdAppChannels: conjureViewPlacementCreatedRows(first1, items4),
              setAppChannelPrivate(arg0, arg1) {
                          let closure_0 = arg0;
                          let closure_1 = arg1;
                          return closure_15((appChannels) => {
                            const f147989 = (arg0) => {
                              const obj = { private: f147989 };
                              const merged = Object.assign(arg0);
                              return obj;
                            };
                            let obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f147989(key);
                                  if (items == null) {
                                    items = [];
                                  }
                                  tmp = items;
                                }
                                return tmp;
                              })
                            };
                            let merged = Object.assign(appChannels);
                            appChannels = appChannels.appChannels;
                            return applyAppLauncherDefault(obj);
                          });
                        },
              canAddAppChannel: !tmp3 && views1.length > 0 && length2 < tmp7(tmp8[5]).CONJURE_MAX_VIEW_APP_CHANNELS,
              hasExistingAppChannel: appChannels2.some((existing) => null != existing.existing),
              appChannelLimitHint: formatToPlainString(K90CLK, obj7),
              channelError(key) {
                          let stringResult;
                          const value = channelErrors.get(key);
                          if ("empty" === value) {
                            const intl3 = intl5.intl;
                            stringResult = intl3.string(_modDef4499["6Eeo8t"]);
                          } else if ("too_long" === value) {
                            const intl2 = intl5.intl;
                            const formatToPlainString = intl2.formatToPlainString;
                            const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
                            const v4dSq3U = _modDef4499["4dSq3U"];
                            stringResult = formatToPlainString(v4dSq3U, obj);
                          } else if ("unusable" === value) {
                            const intl = intl5.intl;
                            stringResult = intl.string(_modDef4499.CUlTpp);
                          } else {
                            stringResult = null;
                            if ("duplicate" === value) {
                              const intl4 = intl5.intl;
                              stringResult = intl4.string(_modDef4499.k4F0ZO);
                            }
                          }
                          return stringResult;
                        },
              missingNotice: formatToPlainString2Result,
              appChannelsLimitCaption: formatToPlainString3Result,
              isMissing,
              blocked: memo.blocked,
              wire: conjureViewPlacementToSend(first1, first, obj10)
            };
            let found = views1.filter((id) => {
              let closure_0 = id;
              let hasItem = set.has(id.id);
              if (hasItem) {
                const appChannels = first1.appChannels;
                hasItem = !appChannels.some((view) => view.view === id.id);
              }
              return hasItem;
            });
            items3 = appChannels1;
            conjureViewRows = require("conjureViewPlacement").conjureViewRows;
            const tmp7Result6 = require("conjureViewPlacement");
            if (appChannels1 == null) {
              items3 = [];
            }
            items4 = appChannels1;
            conjureViewPlacementCreatedRows = tmp7(tmp8[8]).conjureViewPlacementCreatedRows;
            require("conjureViewPlacement");
            if (appChannels1 == null) {
              items4 = [];
            }
            appChannels2 = first1.appChannels;
            !tmp3 && views1.length > 0 && length2 < require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS;
            let intl = tmp7(tmp8[3]).intl;
            formatToPlainString = intl.formatToPlainString;
            obj7 = { count: require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS };
            K90CLK = require("module_4499").K90CLK;
            formatToPlainString2Result = null;
            if (0 !== memo.missingViews.length) {
              function viewName(item) {
                let closure_0 = item;
                const found = views1.find((id) => id.id === closure_0);
                let name;
                if (found != null) {
                  name = found.name;
                }
                if (name == null) {
                  name = item;
                }
                return name;
              }
              let intl2 = tmp7(tmp8[3]).intl;
              const formatToPlainString2 = intl2.formatToPlainString;
              let missingViews = memo.missingViews;
              const obj8 = { views: mapped.join(", ") };
              const prop1 = tmp40(tmp8[4])["4k/FdZ"];
              mapped = missingViews.map(viewName);
              formatToPlainString2Result = formatToPlainString2(prop1, obj8);
            }
            formatToPlainString3Result = null;
            if (0 !== found.length) {
              let intl3 = tmp7(tmp8[3]).intl;
              const formatToPlainString3 = intl3.formatToPlainString;
              const obj9 = { used: require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS, limit: require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS };
              const ksmlIO = tmp40(tmp8[4]).ksmlIO;
              formatToPlainString3Result = formatToPlainString3(ksmlIO, obj9);
            }
            obj10 = { live: !tmp13 && isConjureLiveResult, placed: views.placed, mounted: appChannels1 };
            conjureViewPlacementToSend = tmp7(tmp8[8]).conjureViewPlacementToSend;
            require("conjureViewPlacement");
            if (appChannels1 == null) {
              appChannels1 = [];
            }
            return obj6;
          }
        }
      }
    }
  }
  return null;
};
export function conjureAppChannelNameErrorMessage(arg0) {
  if ("empty" === arg0) {
    const intl4 = intl5.intl;
    return intl4.string(_modDef4499["6Eeo8t"]);
  } else if ("too_long" === arg0) {
    const intl3 = intl5.intl;
    const formatToPlainString = intl3.formatToPlainString;
    const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
    const v4dSq3U = _modDef4499["4dSq3U"];
    return formatToPlainString(v4dSq3U, obj);
  } else if ("unusable" === arg0) {
    const intl2 = intl5.intl;
    return intl2.string(_modDef4499.CUlTpp);
  } else if ("duplicate" === arg0) {
    const intl = intl5.intl;
    return intl.string(_modDef4499.k4F0ZO);
  } else {
    return null;
  }
}
export function conjureViewSettingChoices(surfaceChoices, value) {
  let intl;
  const surfaceChoicesResult = surfaceChoices.surfaceChoices(value);
  const found = surfaceChoicesResult.filter((value) => null != value.value);
  const items = [
    ...found.map((label) => {
      const obj = { id: "view-" + label.value, label: label.label, value: label.value };
      return obj;
    })
  ];
  let obj = { id: "off", label: intl.string(_modDef4499.bcboiR), value: null };
  intl = intl5.intl;
  items[tmp] = obj;
  return items;
}
