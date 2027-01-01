// Module ID: 17061
// Function ID: 17062
// Name: setActivity
// Dependencies: [32, 109, 5, 2174, 12300, 5552, 6084, 1071, 8010, 5581, 17020, 6043, 12303, 7965, 7959, 7958, 572, 17056, 5788, 8111, 12951, 11226, 12, 1088, 7973, 1259, 2]

// Module 17061 (setActivity)
import OAuth2Scopes from "OAuth2Scopes" /* 6043 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 12300 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Constants_mod from "Constants" /* 6084 */;
import Constants_mod2 from "Constants" /* 1071 */;
import CONTEXT_MENU_ICON_NAMES from "CONTEXT_MENU_ICON_NAMES" /* 17020 */;
import size from "module_2" /* 2 */;

let c18, c19, closure_7, dependencyMap;

let RPCCommands;
let RPC_EMBEDDED_APP_SCOPE;
let RPC_SCOPE_CONFIG;
let closure_12;
let closure_14;
let map1;
let obj3;
let closure_3 = ["buttons"];
let Constants = Constants_mod2;
const RPC_LOCAL_SCOPE = Constants.RPC_LOCAL_SCOPE;
const TransportTypes = Constants.TransportTypes;
({ RPC_SCOPE_CONFIG, RPC_EMBEDDED_APP_SCOPE } = Constants);
Constants = Constants_mod2;
({ ActivityPartyPrivacy: closure_12, AnalyticEvents: map1, RPCCommands, RPCErrors: closure_14 } = Constants);
let closure_15 = ["1402418171662569542"];
let items = [, , ];
({ IPC: arr[0], WEBSOCKET: arr[1], POST_MESSAGE: arr[2] } = TransportTypes);
let obj = {};
const SET_ACTIVITY = RPCCommands.SET_ACTIVITY;
let obj2 = {
  scope: obj3,
  handler(isSocketConnected) {
    let args;
    let pid;
    let user;
    ({ socket: require, args } = isSocketConnected);
    ({ pid: importDefault, activity: dependencyMap } = args);
    isSocketConnected = isSocketConnected.isSocketConnected;
    return (async function(arg0, value) {
      let ActivityGamePlatforms;
      let PLAYING;
      let PRIVATE;
      let closure_2;
      let details;
      let id1;
      let id2;
      let label;
      let label1;
      let large_text;
      let name2;
      let result1;
      let small_text;
      let state;
      let tmp143;
      let tmp151;
      let tmp80;
      function isConjureBuilderPreviewFrame(applicationId, prop) {
        let tmp = null == applicationId || null == prop || applicationId.applicationId !== prop;
        if (!tmp) {
          const obj = applicationId(closure_1_2[8]);
          const result = obj.isConjurePreviewSurface(applicationId.surface);
          let tmp5 = !result;
          if (tmp5) {
            const tmp2Result = applicationId(closure_1_2[8]);
            tmp5 = !tmp2Result.isConjurePreviewOverlayFrame(applicationId);
          }
          if (tmp5) {
            let tmp6 = applicationId.surface.type !== tmp2(tmp3[9]).EmbeddedSurfaceType.MAIN;
            if (!tmp6) {
              let tmp8 = applicationId.applicationId !== builderPreviewApplicationId.getBuilderPreviewApplicationId();
              if (tmp8) {
                const result1 = details.findProjectByApplicationId(prop);
                prop = undefined;
                if (result1 != null) {
                  prop = result1.preview_application_id;
                }
                tmp8 = prop !== prop;
              }
              tmp6 = tmp8;
            }
            tmp5 = tmp6;
          }
          tmp = tmp5;
        }
        return !tmp;
      }
      if (c19 === 2) {
        c19 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        while (true) {
          let applicationId;
          let id;
          let buttons;
          let obj12;
          let instance;
          let privacy;
          let assets;
          let party3;
          let secrets;
          let timestamps;
          let closure_11;
          let closure_12;
          let large_image;
          let small_image;
          let invite_cover_image;
          let obj23;
          let c17;
          let closure_18;
          let date;
          c19 = 2;
          let tmp5 = c18;
          if (0 === c18) {
            if (arg0 === 1) {
              c19 = 3;
              throw value;
            } else if (arg0 === 2) {
              c19 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              applicationId = undefined;
              id = undefined;
              dependencyMap = undefined;
              buttons = undefined;
              obj12 = undefined;
              instance = undefined;
              privacy = undefined;
              assets = undefined;
              party3 = undefined;
              secrets = undefined;
              timestamps = undefined;
              closure_11 = undefined;
              closure_12 = undefined;
              large_image = undefined;
              small_image = undefined;
              invite_cover_image = undefined;
              obj23 = undefined;
              c17 = undefined;
              closure_18 = undefined;
              date = undefined;
              let scopes3 = require.authorization.scopes;
              let tmp282 = applicationId;
              let hasItem = scopes3.has(applicationId(dependencyMap[11]).OAuth2Scopes.RPC);
              let tmp30 = !hasItem;
              if (tmp30) {
                let scopes = require.authorization.scopes;
                tmp30 = !scopes.has(tmp282(dependencyMap[11]).OAuth2Scopes.RPC_ACTIVITIES_WRITE);
              }
              if (tmp30) {
                let scopes2 = require.authorization.scopes;
                tmp30 = !scopes2.has(state);
              }
              let result = null;
              if (tmp30) {
                let tmp282Result = tmp282(dependencyMap[12]);
                result = tmp282Result.validateEmbeddedAppFrameOnAnySurface(require);
              }
              if (closure_1_16.includes(require.transport)) {
                if (null == importDefault) {
                  if (PRIVATE.IPC === require.transport) {
                    let obj4 = { errorCode: small_image.INVALID_COMMAND };
                    let self13 = this;
                    let self14 = this;
                    let str6 = "nonzero pid required";
                    let tmp261 = new result1(dependencyMap[13])(obj4, "nonzero pid required");
                    throw tmp261;
                  }
                }
                id = require.application.id;
                applicationId = id;
                if (id == null) {
                  applicationId = undefined;
                }
                let tmp50 = applicationId;
                result1 = result;
                if (result == null) {
                  result1 = null;
                  if (require.transport === PRIVATE.POST_MESSAGE) {
                    let tmp282Result4 = tmp282(dependencyMap[12]);
                    result1 = tmp282Result4.tryValidateEmbeddedAppFrame(require);
                  }
                }
                let frame;
                let tmp56 = result1;
                if (result != null) {
                  frame = result.frame;
                }
                dependencyMap = frame;
                if (frame == null) {
                  let tmp61 = null;
                  if (result1(dependencyMap[14])(require)) {
                    tmp61 = result1(dependencyMap[15])(require);
                  }
                  dependencyMap = tmp61;
                }
                let tmp65 = dependencyMap;
                id = dependencyMap;
                let tmp66 = isConjureBuilderPreviewFrame(dependencyMap, tmp50);
                dependencyMap = tmp66;
                let tmp67 = dependencyMap;
                if (null == dependencyMap) {
                  let tmp250 = result1(dependencyMap[16]);
                  let dispatch2 = tmp250.dispatch;
                  if (tmp66) {
                    let obj6 = { type: "CONJURE_PREVIEW_ACTIVITY_UPDATE", socketId: require.id, applicationId: tmp50, frameId: id1, activity: null };
                    id1 = undefined;
                    if (tmp65 != null) {
                      id1 = tmp65.id;
                    }
                    let dispatch2Result = dispatch2(obj6);
                  } else {
                    let obj9 = { type: "LOCAL_ACTIVITY_UPDATE", socketId: require.id, pid: importDefault, applicationId: tmp50, activity: tmp67 };
                    let dispatch2Result1 = dispatch2(obj9);
                  }
                  c19 = 3;
                  return { value: null, done: true };
                } else {
                  let obj10 = {};
                  let tmp287 = result1(dependencyMap[17])(tmp56);
                  if (null != tmp287) {
                    obj10.channel_id = tmp287;
                  }
                  buttons = tmp67.buttons;
                  let tmp70 = instance(tmp67, name2);
                  obj12 = { name: name2, type: PLAYING, application_id: tmp50, platform: tmp80 ? ActivityGamePlatforms.EMBEDDED : ActivityGamePlatforms.DESKTOP, metadata: obj10 };
                  let merged = Object.assign(tmp70);
                  let name = tmp70.name;
                  name2 = name;
                  if (name == null) {
                    name2 = require.application.name;
                  }
                  let type = tmp70.type;
                  PLAYING = type;
                  if (type == null) {
                    PLAYING = tmp282(dependencyMap[18]).ActivityTypes.PLAYING;
                  }
                  tmp80 = require.transport === PRIVATE.POST_MESSAGE;
                  ActivityGamePlatforms = tmp282(dependencyMap[19]).ActivityGamePlatforms;
                  instance = tmp50;
                  let getApplication = closure_7.getApplication;
                  if (tmp50 == null) {
                    instance = undefined;
                  }
                  let application = getApplication(instance);
                  instance = obj12.instance;
                  let c6 = instance;
                  if (instance == null) {
                    c6 = false;
                  }
                  let tmp85 = c6;
                  instance = c6;
                  let party = obj12.party;
                  privacy = undefined;
                  if (party != null) {
                    privacy = party.privacy;
                  }
                  delete obj5[tmp269];
                  let party2 = obj12.party;
                  if (party2 != null) {
                    delete party2[tmp268];
                  }
                  let tmp282Result5 = tmp282(dependencyMap[20]);
                  let isFrameAppResult = null != application;
                  let computeActivityFlags = tmp282Result5.computeActivityFlags;
                  if (isFrameAppResult) {
                    let tmp282Result6 = tmp282(dependencyMap[21]);
                    isFrameAppResult = tmp282Result6.isFrameApp(application);
                  }
                  if (isFrameAppResult) {
                    isFrameAppResult = tmp80;
                  }
                  let activityFlags = computeActivityFlags(obj12, tmp85, tmp80, isFrameAppResult, privacy);
                  if (activityFlags > 0) {
                    obj12.flags = activityFlags;
                  }
                  assets = obj12.assets;
                  party3 = obj12.party;
                  secrets = obj12.secrets;
                  timestamps = obj12.timestamps;
                  if (null != secrets) {
                    let obj27 = result1(dependencyMap[22]);
                    let values = obj27.values(secrets);
                    let found = values.filter((item) => null != item && "" !== item);
                    if (null != party3) {
                      let obj7 = result1(dependencyMap[22]);
                      items = [party3.id];
                      if (obj7.intersection(found, items).length > 0) {
                        let obj13 = { errorCode: small_image.INVALID_ACTIVITY_SECRET };
                        let self11 = this;
                        let self12 = this;
                        let str5 = "secrets cannot match the party id";
                        let tmp246 = new result1(dependencyMap[13])(obj13, "secrets cannot match the party id");
                        throw tmp246;
                      }
                    }
                    let obj8 = result1(dependencyMap[22]);
                    if (obj8.uniq(found).length < found.length) {
                      let obj14 = { errorCode: small_image.INVALID_ACTIVITY_SECRET };
                      let self9 = this;
                      let self10 = this;
                      let str4 = "secrets must be unique";
                      let tmp240 = new result1(dependencyMap[13])(obj14, "secrets must be unique");
                      throw tmp240;
                    } else if (null != buttons) {
                      let obj16 = { errorCode: small_image.INVALID_ACTIVITY_SECRET };
                      let self7 = this;
                      let self8 = this;
                      let str3 = "secrets cannot currently be sent with buttons";
                      let tmp234 = new result1(dependencyMap[13])(obj16, "secrets cannot currently be sent with buttons");
                      throw tmp234;
                    }
                  }
                  if (null != buttons) {
                    obj10.button_urls = buttons.map((url) => url.url);
                    obj12.buttons = buttons.map((label) => label.label);
                  }
                  if (null != timestamps) {
                    let items1 = ["start", "end"];
                    closure_7 = items1[Symbol.iterator]();
                    let nextResult = closure_7.next();
                    while (closure_7 !== undefined) {
                      c17 = 1;
                      let str16 = timestamps[nextResult];
                      let tmp105 = null != str16;
                      if (tmp105) {
                        let _Date = Date;
                        let str = Date.now();
                        tmp105 = str.toString().length - str16.toString().length > 2;
                      }
                      if (tmp105) {
                        let _Math = Math;
                        timestamps[nextResult] = Math.floor(str16 * result1(dependencyMap[23]).Millis.SECOND);
                      }
                      c17 = 0;
                      continue;
                    }
                  }
                  if (null != assets) {
                    if (null == tmp50) {
                      let obj17 = { errorCode: small_image.INVALID_COMMAND };
                      let self5 = this;
                      let self6 = this;
                      let str2 = "No application.";
                      let tmp228 = new result1(dependencyMap[13])(obj17, "No application.");
                      throw tmp228;
                    } else {
                      let obj15 = applicationId(dependencyMap[24]);
                      let items2 = [, , ];
                      ({ large_image: arr4[0], small_image: arr4[1], invite_cover_image: arr4[2] } = assets);
                      c18 = 2;
                      c19 = 1;
                      let obj18 = { value: obj15.fetchAssetIds(tmp50, items2), done: false };
                      return obj18;
                    }
                  }
                }
              } else {
                let obj19 = { errorCode: small_image.INVALID_COMMAND };
                let _HermesInternal = HermesInternal;
                let tmp40 = result1(dependencyMap[13]);
                let self = this;
                let self2 = this;
                let tmp402 = new tmp40(obj19, "command not available from \"" + require.transport + "\" transport");
                throw tmp402;
              }
            }
          } else if (1 === tmp5) {
            c17 = 0;
            closure_7.return();
            throw closure_1_16;
          } else if (2 === tmp5) {
            if (arg0 === 1) {
              c19 = 3;
              throw value;
            } else if (arg0 === 2) {
              c19 = 3;
              let obj = { value, done: true };
              return obj;
            } else {
              closure_11 = value;
              closure_12 = PLAYING(closure_11, 3);
              large_image = closure_12[0];
              small_image = closure_12[1];
              invite_cover_image = closure_12[2];
              if (null != large_image) {
                assets.large_image = large_image;
              } else {
                delete assets[tmp272];
              }
              if (null != small_image) {
                assets.small_image = small_image;
              } else {
                delete assets[tmp271];
              }
              if (null != invite_cover_image) {
                assets.invite_cover_image = invite_cover_image;
              } else {
                delete assets[tmp270];
              }
            }
          } else {
            let tmp6 = closure_1_16;
            c17 = 0;
            let tmp8 = closure_12;
            closure_12.return();
            throw closure_1_16;
          }
          if (closure_143_3()) {
            let tmp115 = result1(dependencyMap[16]);
            let dispatch = tmp115.dispatch;
            if (dependencyMap) {
              let obj20 = { type: "CONJURE_PREVIEW_ACTIVITY_UPDATE", socketId: closure_143_0.id, applicationId, frameId: id2, activity: obj12 };
              id2 = undefined;
              if (id != null) {
                id2 = id.id;
              }
              let dispatchResult = dispatch(obj20);
              c19 = 3;
              let obj21 = { value: obj12, done: true };
              return obj21;
            } else {
              let obj22 = { type: "LOCAL_ACTIVITY_UPDATE", socketId: closure_143_0.id, pid: closure_143_1, applicationId, activity: obj12, partyPrivacy: privacy };
              let dispatchResult1 = dispatch(obj22);
              obj23 = { application_id: closure_143_0.application.id, type: obj12.type, name: obj12.name, status_display_type: obj12.status_display_type, details, state, large_text, small_text, button_1_label: label, button_2_label: label1, party_privacy: tmp143, instance, has_urls: tmp151 };
              details = obj12.details;
              if (details == null) {
                details = "";
              }
              state = obj12.state;
              if (state == null) {
                state = "";
              }
              large_text = undefined;
              if (assets != null) {
                large_text = assets.large_text;
              }
              small_text = undefined;
              if (assets != null) {
                small_text = assets.small_text;
              }
              label = undefined;
              if (buttons != null) {
                let first = buttons[0];
                if (first != null) {
                  label = first.label;
                }
              }
              label1 = undefined;
              if (buttons != null) {
                let tmp140 = buttons[1];
                if (tmp140 != null) {
                  label1 = tmp140.label;
                }
              }
              tmp143 = undefined;
              if (null != party3) {
                PRIVATE = privacy;
                if (privacy == null) {
                  PRIVATE = closure_12.PRIVATE;
                }
                tmp143 = PRIVATE;
              }
              tmp151 = null != obj12.state_url;
              if (!tmp151) {
                tmp151 = null != obj12.details_url;
              }
              if (!tmp151) {
                let assets2 = obj12.assets;
                let large_url;
                if (assets2 != null) {
                  large_url = assets2.large_url;
                }
                tmp151 = null != large_url;
              }
              if (!tmp151) {
                let assets3 = obj12.assets;
                let small_url;
                if (assets3 != null) {
                  small_url = assets3.small_url;
                }
                tmp151 = null != small_url;
              }
              let items3 = ["start", "end"];
              closure_12 = items3[Symbol.iterator]();
              while (closure_12 !== undefined) {
                c17 = tmp164;
                let tmp167;
                if (timestamps != null) {
                  tmp167 = tmp293[c17];
                }
                closure_18 = tmp167;
                if (null != closure_18) {
                  let _Date2 = Date;
                  let self3 = this;
                  let self4 = this;
                  date = new Date(closure_18);
                  let _Number = Number;
                  if (!Number.isNaN(date.getTime())) {
                    obj23[c17] = date.toISOString();
                  }
                }
                c17 = 0;
                continue;
              }
              if (null != secrets) {
                obj23.has_match_secret = null != secrets.match;
                obj23.has_join_secret = null != secrets.join;
              }
              if (null != assets) {
                let tmp191 = null != assets.large_image;
                let tmp189 = obj23;
                if (!tmp191) {
                  tmp191 = null != assets.small_image;
                }
                if (!tmp191) {
                  tmp191 = null != assets.invite_cover_image;
                }
                tmp189.has_images = tmp191;
              }
              if (null != party3) {
                let tmp201;
                let tmp199 = obj23;
                if (null != party3.size) {
                  if (party3.size[1] > 0) {
                    tmp201 = party3.size[1];
                  }
                }
                tmp199.party_max = tmp201;
                obj23.party_id = party3.id;
              }
              let obj11 = result1(dependencyMap[25]);
              let trackResult = obj11.track(items3.ACTIVITY_UPDATED, obj23);
              c19 = 3;
              let obj24 = { value: obj12, done: true };
              return obj24;
            }
          } else {
            c19 = 3;
            return { value: null, done: true };
          }
        }
      }
    })();
  }
};
obj3 = {};
const createRPCCommand = CONTEXT_MENU_ICON_NAMES.createRPCCommand;
const SET_ACTIVITY2 = RPCCommands.SET_ACTIVITY;
const ANY = RPC_SCOPE_CONFIG.ANY;
let items1 = [OAuth2Scopes.OAuth2Scopes.RPC, OAuth2Scopes.OAuth2Scopes.RPC_ACTIVITIES_WRITE, RPC_LOCAL_SCOPE, RPC_EMBEDDED_APP_SCOPE];
obj3[ANY] = items1;
obj[SET_ACTIVITY] = createRPCCommand(SET_ACTIVITY2, obj2);
let result = size.fileFinishedImporting("modules/rpc/server/commands/setActivity.tsx");

export default obj;
