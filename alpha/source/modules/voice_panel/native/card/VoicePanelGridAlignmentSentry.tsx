// Module ID: 20375
// Function ID: 20376
// Name: VoicePanelGridAlignmentSentry
// Dependencies: [717, 5, 32, 19, 5479, 5495, 11954, 5493, 11953, 11956, 1661, 1714, 11959, 1245, 2]
// Exports: useVoicePanelGridAlignmentCardRef, useVoicePanelGridAlignmentSentry

// Module 20375 (VoicePanelGridAlignmentSentry)
import CallConstants from "CallConstants" /* 5493 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11954 */;
import _toArray from "_toArray" /* 717 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5479 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5495 */;
import size_mod from "module_2" /* 2 */;

let closure_1, participants;

const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const ParticipantTypes = CallConstants.ParticipantTypes;
const map = new Map();
let c12 = false;
let closure_13 = { code: "(function VoicePanelGridAlignmentSentryTsx1(){let[mode,workletVoicePanelModesPanel,focused]=this.__closure;return mode.get()===workletVoicePanelModesPanel&&focused.get()==null;})" };
let closure_14 = { code: "(function VoicePanelGridAlignmentSentryTsx2(current,previous){let[scheduleOnRN,setIsGridShown]=this.__closure;if(current!==previous)scheduleOnRN(setIsGridShown,current);})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/card/VoicePanelGridAlignmentSentry.tsx");

export function useVoicePanelGridAlignmentCardRef(id) {
  let closure_0 = id;
  const items = [id];
  return react.useCallback((arg0) => {
    let closure_0 = arg0;
    if (null != arg0) {
      let tmp = map;
      const result = map.set(closure_0, arg0);
      return () => {
        const obj = map;
        const tmp = id;
        if (map.get(id) === id) {
          obj.delete(tmp);
        }
      };
    }
  }, items);
}
export function useVoicePanelGridAlignmentSentry(chunkedParticipants) {
  let channelType;
  let contentDimensions;
  let isCall;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp9;
  let obj = isCall;
  let tmp = contentDimensions;
  const context = isCall.useContext(channelType(contentDimensions[8]));
  let channelId = context.channelId;
  channelType = context.channelType;
  contentDimensions = context.contentDimensions;
  const controlsSpecs = context.controlsSpecs;
  const focused = context.focused;
  const guildId = context.guildId;
  isCall = context.isCall;
  const isDockEnabled = context.isDockEnabled;
  const layoutManager = context.layoutManager;
  const mode = context.mode;
  const safeArea = context.safeArea;
  const scrollPosition = context.scrollPosition;
  const windowDimensions = context.windowDimensions;
  let tmp3 = channelId;
  let obj2 = channelId(contentDimensions[9]);
  const managerSubscription = obj2.useManagerSubscription(layoutManager);
  const tmp5 = guildId(isCall.useState(() => {
    const tmp = mode.get() === VoicePanelModes.PANEL && null == focused.get();
    return tmp;
  }), 2);
  let first = tmp5[0];
  const PANEL = mode.PANEL;
  const tmp7 = tmp5[1];
  let tmp8 = channelId(contentDimensions[10]);
  let items = [first, mode, PANEL, focused];
  let c0;
  let c1;
  let c2;
  [tmp9, tmp10, tmp11, tmp12] = items;
  class VoicePanelGridAlignmentSentryTsx1 {
    constructor() {
      const tmp = _undefined.get() === c1 && null == _undefined2.get();
      return tmp;
    }
  }
  let items1 = [tmp10, tmp11, tmp12];
  VoicePanelGridAlignmentSentryTsx1.__closure = items1;
  VoicePanelGridAlignmentSentryTsx1.__workletHash = 12849026295230;
  VoicePanelGridAlignmentSentryTsx1.__initData = tmp9;
  let items2 = [closure_14, , ];
  const useAnimatedReaction = tmp8.useAnimatedReaction;
  items2[1] = tmp3(tmp[11]).scheduleOnRN;
  items2[2] = tmp7;
  c0 = undefined;
  c1 = undefined;
  [tmp13, tmp14, tmp15] = items2;
  class VoicePanelGridAlignmentSentryTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items3 = [tmp14, tmp15];
  VoicePanelGridAlignmentSentryTsx2.__closure = items3;
  VoicePanelGridAlignmentSentryTsx2.__workletHash = 8102363439194;
  VoicePanelGridAlignmentSentryTsx2.__initData = tmp13;
  const animatedReaction = useAnimatedReaction(VoicePanelGridAlignmentSentryTsx1, VoicePanelGridAlignmentSentryTsx2);
  const items4 = [first, managerSubscription, chunkedParticipants, channelId, channelType, contentDimensions, controlsSpecs, focused, guildId, isCall, isDockEnabled, layoutManager, mode, safeArea, scrollPosition, windowDimensions];
  const effect = obj.useEffect(() => {
    function describeCard(id) {
      let height;
      let str;
      let tmp3;
      let type;
      let width;
      let x;
      let y;
      ({ type, x, y, width, height } = id);
      const participant = isDockEnabled.getParticipant(c0, id.id);
      obj = { itemType: type, participantType: str, hasVideo: tmp3, layout: { x, y, width, height } };
      str = "none";
      if (null != participant) {
        str = safeArea[participant.type];
      }
      tmp3 = null != participant && channelType(contentDimensions[12])(participant);
      return obj;
    }
    let obj = function _check() {
      let _true;
      let constants;
      let state;
      obj = _asyncToGenerator(async (arg0, value) => {
        let cardCoordsMap;
        let closure_5;
        let length;
        let obj8;
        let substr1;
        let unknown_str;
        if (participants === 2) {
          participants = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp5 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            let obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: "+95" };
          }
        } else {
          try {
            let items;
            let none;
            let closure_3;
            let closure_4;
            let screen;
            participants = 2;
            let tmp6 = isCall;
            if (0 === isCall) {
              if (arg0 === 1) {
                participants = 3;
                throw value;
              } else if (arg0 === 2) {
                participants = 3;
                let obj3 = { value, done: true };
                return obj3;
              } else {
                items = undefined;
                first = undefined;
                none = undefined;
                closure_3 = undefined;
                closure_4 = undefined;
                screen = undefined;
                let closure_6;
                participants = undefined;
                if (constants.get() === constants.PANEL) {
                  if (null == closure_4.get()) {
                    channelId = 0;
                    cardCoordsMap = cardCoordsMap.getCardCoordsMap();
                    items = [];
                    channelId = HermesBuiltin.arraySpread(items, cardCoordsMap.values(), channelId);
                    const arr6 = closure_2_3(items.filter((id) => map.has(id.id)));
                    first = arr6[0];
                    const substr = arr6.slice(1);
                    if (null != first) {
                      let obj4 = { sharedAxis: "y", card: substr.find((item) => Math.abs(item.y - closure_1_1.y) < 0.5) };
                      let items1 = [obj4, ];
                      let obj5 = { sharedAxis: "x", card: substr.find((item) => Math.abs(item.x - closure_1_1.x) < 0.5) };
                      items1[1] = obj5;
                      const flatMapResult = items1.flatMap((card) => {
                        let items1;
                        card = card.card;
                        if (null != card) {
                          const items = [{ sharedAxis: tmp, card }];
                          items1 = items;
                          obj = { sharedAxis: tmp, card };
                        } else {
                          items1 = [];
                        }
                        return items1;
                      });
                      none = flatMapResult;
                      if (0 !== flatMapResult.length) {
                        const items2 = [first];
                        closure_1 = 1;
                        closure_1 = HermesBuiltin.arraySpread(items2, flatMapResult.map((card) => card.card), closure_1);
                        isCall = 1;
                        participants = 1;
                        let obj6 = {
                          value: all(items2.map((id) => {
                                            let closure_0 = map.get(id.id);
                                            const promise = new Promise((fn) => {
                                              closure_0 = fn;
                                              obj = closure_0;
                                              if (null == closure_0) {
                                                return fn(null);
                                              } else {
                                                obj.measureInWindow((x, y, width, height) => {
                                                  let tmp2 = null;
                                                  const tmp = closure_0;
                                                  if (width > 0) {
                                                    tmp2 = null;
                                                    if (height > 0) {
                                                      size = { x, y, width, height };
                                                      tmp2 = size;
                                                    }
                                                  }
                                                  return tmp(tmp2);
                                                });
                                              }
                                            });
                                            return promise;
                                          })),
                          done: false
                        };
                        return obj6;
                      }
                    }
                  }
                }
              }
            } else if (arg0 === 1) {
              participants = 3;
              throw value;
            } else if (arg0 === 2) {
              participants = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_3 = value;
              closure_4 = closure_2_3(closure_3);
              screen = closure_4[0];
              closure_6 = closure_4.slice(1);
              const tmp36 = closure_133_0;
              if (!tmp36) {
                const tmp8 = c12;
                if (!tmp8) {
                  let tmp9 = closure_4;
                  if (null != screen) {
                    participants = none.flatMap((item, index) => {
                      let card;
                      let height;
                      let height2;
                      let obj4;
                      let obj6;
                      let sharedAxis;
                      let size1;
                      let str2;
                      let tmp18;
                      let tmp9;
                      let type;
                      let type2;
                      let width;
                      let width2;
                      let x;
                      let x2;
                      let y;
                      let y2;
                      ({ sharedAxis, card } = item);
                      if (null != isCall[index]) {
                        const _Math = Math;
                        if (Math.abs(isCall[index][sharedAxis] - screen[sharedAxis]) > 1) {
                          obj = { sharedAxis, anchor: obj4, card: obj6 };
                          ({ type, x, y, width, height } = closure_1_1);
                          const obj2 = participant;
                          participant = participant.getParticipant(channelId, closure_1_1.id);
                          let str = "none";
                          const obj3 = { itemType: type, participantType: str2, hasVideo: tmp9, layout: size };
                          str2 = "none";
                          const tmp6 = channelId;
                          if (null != participant) {
                            str2 = closure_2_10[participant.type];
                          }
                          size = { x, y, width, height };
                          obj4 = { screen };
                          tmp9 = null != participant && closure_1(none[12])(participant);
                          const merged = Object.assign(obj3);
                          ({ type: type2, x: x2, y: y2, width: width2, height: height2 } = card);
                          const participant1 = obj2.getParticipant(tmp6, card.id);
                          const obj5 = { itemType: type2, participantType: str, hasVideo: tmp18, layout: size1 };
                          if (null != participant1) {
                            str = closure_2_10[participant1.type];
                          }
                          size1 = { x: x2, y: y2, width: width2, height: height2 };
                          obj6 = { screen: isCall[index] };
                          tmp18 = null != participant1 && closure_1(none[12])(participant1);
                          const merged1 = Object.assign(obj5);
                          const items = [obj];
                        }
                        return [];
                      }
                    });
                    if (0 !== participants.length) {
                      c12 = true;
                      const obj7 = { fingerprint: ["voice-panel-grid-misaligned"], extra: obj8 };
                      obj8 = { misaligned: participants, cards: substr1.map(closure_133_2), windowDimensions: _true.get(), contentDimensions: none.get(), safeArea: closure_1_10.get(), scrollPosition: closure_1_11.get(), controlsMode: unknown_str.get().mode, channelId, guildId: none, channelType: unknown_str, isCall, isDockEnabled: participants, participantCount: participants.getParticipants(channelId).length, rtcState: state.getState() };
                      const captureMessage = closure_2_1(describeCard[13]).captureMessage;
                      const tmp44 = closure_2_1(describeCard[13]);
                      substr1 = items.slice(0, 50);
                      none = screen;
                      if (screen == null) {
                        let str = "none";
                        none = "none";
                      }
                      unknown_str = closure_1;
                      if (closure_1 == null) {
                        let str2 = "unknown";
                        unknown_str = "unknown";
                      }
                      let tmp18 = participants;
                      captureMessage("Voice panel grid misaligned: tiles laid out in the same row or column rendered at different screen positions. Tracking task: https://app.asana.com/1/236888843494340/project/1197438383943832/task/1220690258432685", obj7, "warning");
                    }
                  }
                }
              }
            }
            participants = 3;
            return { value: "JSON", done: "+95" };
          } catch (tmp26) {
            participants = 3;
            throw tmp26;
          }
        }
      });
      return obj(...arguments);
    };
    let tmp = windowDimensions;
    if (!tmp) {
      let tmp2 = first;
      if (tmp2) {
        let c0 = false;
        let tmp3 = globalThis;
        const _setTimeout = setTimeout;
        let num = 5000;
        const timeout = setTimeout(function check() {
          return obj(...arguments);
        }, 5000);
        return () => {
          c0 = true;
          clearTimeout(closure_1);
        };
      }
    }
  }, items4);
}
