// Module ID: 18942
// Function ID: 18943
// Name: useConjureViewPlacement
// Dependencies: [32, 19, 5038, 10793, 504, 18930, 1113, 4340, 7771, 2]
// Exports: default

// Module 18942 (useConjureViewPlacement)
import intl5 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 7771 */;
import conjureViewPlacement from "conjureViewPlacement" /* 18930 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, channel, closure_5, dependencyMap, id;

let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/views/useConjureViewPlacement.tsx");

export default function useConjureViewPlacement(install_scope, views) {
  let K90CLK;
  let appChannels;
  let conjureViewRows;
  let draft;
  let first1;
  let formatToPlainString;
  let formatToPlainString2Result;
  let formatToPlainString3Result;
  let mapped;
  let mapped1;
  let obj6;
  let obj9;
  let personal;
  let previewAppChannels;
  let tmp10;
  let tmp21;
  let tmp6Result4;
  function channelName(arg0) {
    return closure_1_5[arg0];
  }
  _require = views;
  views = undefined;
  if (views != null) {
    views = views.views;
  }
  if (views == null) {
    views = null;
  }
  dependencyMap = tmp2;
  let isConjureLiveResult = null != views;
  if (isConjureLiveResult) {
    let obj = require("ConjurePublishTypes");
    isConjureLiveResult = obj.isConjureLive(views.publishState);
  }
  _slicedToArray = isConjureLiveResult;
  let appChannels1;
  if (views != null) {
    appChannels1 = views.mounts.appChannels;
  }
  let obj2 = require("get initialized");
  let items = [closure_5];
  let items1 = [appChannels1];
  closure_5 = obj2.useStateFromStoresObject(items, () => {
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
  [draft, tmp10] = appChannels1.useState(() => {
    let previewAppChannels;
    let result = null;
    if (null != views) {
      const obj = { personal, live: _slicedToArray, channelName, buildAppChannels: previewAppChannels };
      previewAppChannels = undefined;
      const initialConjureViewPlacement = conjureViewPlacement.initialConjureViewPlacement;
      conjureViewPlacement;
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      result = initialConjureViewPlacement(tmp, obj);
    }
    return result;
  });
  let closure_7 = tmp10;
  [first1] = appChannels1.useState(draft);
  if (null == draft) {
    if (null != views) {
      const obj4 = { personal: "user" === install_scope.install_scope, live: isConjureLiveResult, channelName, buildAppChannels: previewAppChannels };
      previewAppChannels = undefined;
      let initialConjureViewPlacement = tmp6(18930).initialConjureViewPlacement;
      require("conjureViewPlacement");
      if (views != null) {
        previewAppChannels = views.previewAppChannels;
      }
      let result = initialConjureViewPlacement(views, obj4);
      tmp10(result);
      tmp13(result);
    }
  }
  let views1;
  if (views != null) {
    views1 = views.views;
  }
  let items2 = [draft, views1];
  const memo = obj3.useMemo(() => {
    let result = null;
    if (null != first) {
      result = null;
      if (null != views1) {
        const obj = conjureViewPlacement;
        result = obj.checkConjureViewPlacement(tmp, tmp3);
      }
    }
    return result;
  }, items2);
  let closure_11 = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    return closure_7((arg0) => {
      let tmp = arg0;
      if (null != arg0) {
        tmp = closure_0(arg0);
      }
      return tmp;
    });
  }, []);
  if (null != draft) {
    if (null != first1) {
      if (null != views) {
        if (null != views1) {
          if (null != memo) {
            function isMissing(activity) {
              let hasItem = null != activity;
              if (hasItem) {
                const missingViews = memo.missingViews;
                hasItem = missingViews.includes(activity);
              }
              return hasItem;
            }
            function viewChoices(value) {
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
                    const obj = { value, label: intl.formatToPlainString(_modDef4340.qRfT8T, obj2), missing: true };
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
            }
            const channelErrors = memo.channelErrors;
            const obj5 = {
              views: views1,
              personal: "user" === install_scope.install_scope,
              draft,
              rows: conjureViewRows(draft, views1, appChannels1),
              setLaunchable(arg0) {
                          let closure_0 = arg0;
                          return closure_11((arg0) => {
                            let result;
                            const obj = { activity: result };
                            const merged = Object.assign(arg0);
                            result = null;
                            if (closure_0) {
                              const obj2 = conjureViewPlacement;
                              result = obj2.conjureViewForSurface("activity", first1, views1);
                            }
                            return obj;
                          });
                        },
              setPinnableInVoice(arg0) {
                          let closure_0 = arg0;
                          return closure_11((arg0) => {
                            let result;
                            const obj = { voiceChannel: result };
                            const merged = Object.assign(arg0);
                            result = null;
                            if (closure_0) {
                              result = null;
                              if (!personal) {
                                const obj2 = conjureViewPlacement;
                                result = obj2.conjureViewForSurface("voice_channel", first1, views1);
                              }
                            }
                            return obj;
                          });
                        },
              surfaceChoices(activity) {
                          let intl;
                          const obj = { value: null, label: intl.string(_modDef4340.tkc5qm), missing: false };
                          intl = intl5.intl;
                          const items = [obj, ...viewChoices(activity)];
                          return items;
                        },
              channelChoices(view) {
                          return viewChoices(view);
                        },
              setActivity(arg0) {
                          let closure_0 = arg0;
                          return closure_11((arg0) => {
                            const obj = { activity };
                            const merged = Object.assign(arg0);
                            return obj;
                          });
                        },
              setVoiceChannel(arg0) {
                          let closure_0 = arg0;
                          return closure_11((arg0) => {
                            const obj = { voiceChannel };
                            const merged = Object.assign(arg0);
                            return obj;
                          });
                        },
              addAppChannel() {
                          return closure_11((appChannels) => {
                            const obj = views(personal[5]);
                            return obj.addConjureViewAppChannel(appChannels, views1);
                          });
                        },
              removeAppChannel(key) {
                          let closure_0 = key;
                          return closure_11((appChannels) => {
                            const f142815 = () => null;
                            const obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f142817(key);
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
                            return obj;
                          });
                        },
              renameAppChannel(key, arg1) {
                          let closure_0 = key;
                          let closure_1 = arg1;
                          return closure_11((appChannels) => {
                            const f142816 = (arg0) => {
                              const obj = { name: f142816 };
                              const merged = Object.assign(arg0);
                              return obj;
                            };
                            let obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f142817(key);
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
                          return closure_11((appChannels) => {
                            const f142817 = (arg0) => {
                              const obj = { view: f142817 };
                              const merged = Object.assign(arg0);
                              return obj;
                            };
                            let obj = {
                              appChannels: appChannels.flatMap((key) => {
                                let tmp = key;
                                if (key.key === closure_0) {
                                  let items = f142817(key);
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
              canAddAppChannel: tmp21,
              hasExistingAppChannel: appChannels.some((existing) => null != existing.existing),
              appChannelLimitHint: formatToPlainString(K90CLK, obj6),
              channelError(key) {
                          const value = channelErrors.get(key);
                          if ("empty" === value) {
                            const intl4 = intl5.intl;
                            return intl4.string(_modDef4340["6Eeo8t"]);
                          } else if ("too_long" === value) {
                            const intl3 = intl5.intl;
                            const formatToPlainString = intl3.formatToPlainString;
                            const obj = { max: ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH };
                            const v4dSq3U = _modDef4340["4dSq3U"];
                            return formatToPlainString(v4dSq3U, obj);
                          } else if ("unusable" === value) {
                            const intl2 = intl5.intl;
                            return intl2.string(_modDef4340.CUlTpp);
                          } else if ("duplicate" === value) {
                            const intl = intl5.intl;
                            return intl.string(_modDef4340.k4F0ZO);
                          } else {
                            return null;
                          }
                        },
              missingNotice: formatToPlainString2Result,
              unplacedNotice: formatToPlainString3Result,
              isMissing,
              blocked: memo.blocked,
              wire: tmp6Result4.conjureViewPlacementToSend(draft, first1, obj9)
            };
            conjureViewRows = tmp6(18930).conjureViewRows;
            require("conjureViewPlacement");
            if (appChannels1 == null) {
              appChannels1 = [];
            }
            tmp21 = !tmp2;
            if (tmp21) {
              tmp21 = views1.length > 0;
            }
            if (tmp21) {
              tmp21 = draft.appChannels.length < tmp6(7771).CONJURE_MAX_VIEW_APP_CHANNELS;
            }
            appChannels = draft.appChannels;
            let intl = tmp6(1113).intl;
            formatToPlainString = intl.formatToPlainString;
            obj6 = { count: require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNELS };
            K90CLK = views(4340).K90CLK;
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
              let intl2 = tmp6(1113).intl;
              const formatToPlainString2 = intl2.formatToPlainString;
              let missingViews = memo.missingViews;
              const obj7 = { views: mapped.join(", ") };
              const prop = tmp22(4340)["4k/FdZ"];
              mapped = missingViews.map(viewName);
              formatToPlainString2Result = formatToPlainString2(prop, obj7);
            }
            formatToPlainString3Result = null;
            if (0 !== memo.unplacedViews.length) {
              let intl3 = tmp6(1113).intl;
              const formatToPlainString3 = intl3.formatToPlainString;
              const unplacedViews = memo.unplacedViews;
              const obj8 = { views: mapped1.join(", ") };
              const v9G0FW8 = tmp22(4340)["9G0FW8"];
              mapped1 = unplacedViews.map((name) => name.name);
              formatToPlainString3Result = formatToPlainString3(v9G0FW8, obj8);
            }
            obj9 = { live: isConjureLiveResult, placed: views.placed };
            tmp6Result4 = require("conjureViewPlacement");
            return obj5;
          }
        }
      }
    }
  }
  return null;
};
