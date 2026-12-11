// Module ID: 14582
// Function ID: 14583
// Name: BountyActionCreators
// Dependencies: [5, 9730, 5588, 9731, 9696, 6106, 1071, 1088, 3, 572, 6113, 9842, 9713, 5916, 6072, 9738, 1287, 6109, 9840, 9841, 9740, 9837, 2]
// Exports: claimBountyReward, dismissAdContent, fetchBountyPreview, fetchQuestBarCreativePreview, fetchQuestHomeBounties, resetCreativePreviewDeliveryState, resetPreviewDeliveryStateLookback, setBountyVideoProgress

// Module 14582 (BountyActionCreators)
import LoggerDefault from "Logger" /* 3 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import SessionHeartbeatScheduler from "SessionHeartbeatScheduler" /* 6072 */;
import SessionAdGenerator from "SessionAdGenerator" /* 9738 */;
import QuestDataUtils from "QuestDataUtils" /* 9740 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AdDeliveryStore from "AdDeliveryStore" /* 9730 */;
import NetworkStore from "NetworkStore" /* 5588 */;
import BountyStore from "BountyStore" /* 9731 */;
import QuestStore from "QuestStore" /* 9696 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import size from "module_2" /* 2 */;

let bounties, closure_3, closure_6, content_id, creative, creative_type, error, fetchedAt, fetchingAdToDeliverByPlacement, length, map, uuid2;

let c9;
let metroImportAll;
function fetchBountiesAndDispatch() {
  return obj(...arguments);
}
let obj = function _fetchBountiesAndDispatch() {
  obj = _asyncToGenerator(async (placement, arg1) => {
    let closure_4;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async function(arg0, value) {
      let c0;
      let items;
      let request_id;
      let sharedAdRefresh;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let tmp54;
        try {
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              fetchedAt = tmp;
              placement = undefined;
              sharedAdRefresh = undefined;
              closure_2 = undefined;
              ({ placement: c0, sharedAdRefresh } = closure_0);
              if (sharedAdRefresh === undefined) {
                sharedAdRefresh = false;
              }
              closure_2 = closure_1;
              fetchedAt = undefined;
              tmp54 = undefined;
              map = undefined;
              bounties = undefined;
              ttlMillis = undefined;
              length = undefined;
              error = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              const obj17 = closure_131_1(closure_131_2[9]);
              obj17.dispatch({ type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_BEGIN" });
              const tmp79 = sharedAdRefresh;
              if (tmp79) {
                const obj6 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement };
                const obj9 = closure_131_1(closure_131_2[9]);
                obj9.dispatch(obj6);
              }
              c5 = 1;
              const _Date = Date;
              fetchedAt = Date.now();
              c6 = 3;
              c7 = 1;
              const obj8 = { value: closure_2(), done: false };
              return obj8;
            }
          } else {
            if (2 === c6) {
              c5 = 0;
              let closure_10 = tmp54;
              const self = this;
              const self2 = this;
              error = new closure_131_1(closure_131_2[13])(closure_10);
              const obj10 = { type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_FAILURE", placement, error };
              const tmp29 = new closure_131_1(closure_131_2[13])(closure_10);
              const obj5 = closure_131_1(closure_131_2[9]);
              obj5.dispatch(obj10);
              const tmp36 = sharedAdRefresh;
              if (tmp36) {
                const obj11 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement, error };
                const obj7 = closure_131_1(closure_131_2[9]);
                obj7.dispatch(obj11);
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              tmp54 = value;
              const _Map = Map;
              const self3 = this;
              const self4 = this;
              map = new Map();
              const decisions = tmp54.decisions;
              bounties = decisions.flatMap((creative) => {
                let obj2;
                if (null != creative.creative) {
                  if (creative.creative.creative_type === placement(closure_2[10]).AdCreativeType.BOUNTY) {
                    const tmpResult = placement(closure_2[11]);
                    const bountyFromServerResult = tmpResult.bountyFromServer(creative.creative.creative_content);
                    obj = { fetchedAt, requestId: request_id.request_id, creative: obj2 };
                    obj2 = { type: placement(closure_2[10]).AdCreativeType.BOUNTY, bounty: bountyFromServerResult };
                    const questAdDecisionFromAdDecision = placement(closure_2[12]).questAdDecisionFromAdDecision;
                    placement(closure_2[12]);
                    const result = closure_1_5.set(bountyFromServerResult.id, questAdDecisionFromAdDecision(creative, obj));
                    const items = [bountyFromServerResult];
                    return items;
                  }
                }
                return [];
              });
              const obj13 = { type: "BOUNTIES_FETCH_QUEST_HOME_BOUNTIES_SUCCESS", bounties, placement, adDecisionsByAdCreativeId: map, fetchedAt };
              const obj15 = closure_131_1(closure_131_2[9]);
              obj15.dispatch(obj13);
              const tmp73 = sharedAdRefresh;
              if (tmp73) {
                obj = closure_131_0(closure_131_2[12]);
                ttlMillis = obj.resolveResponseTtl(tmp54.batch_ttl_seconds);
                const _Array = Array;
                length = Array.from(map.values(), (ttlMillis) => {
                  obj = { ttlMillis: Math.min(ttlMillis.ttlMillis, ttlMillis) };
                  const merged = Object.assign(ttlMillis);
                  return obj;
                });
                const obj14 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS", placement, fetchedAt, adDecisions: items };
                const dispatch = closure_131_1(closure_131_2[9]).dispatch;
                closure_131_1(closure_131_2[9]);
                if (length.length > 0) {
                  items = length;
                } else {
                  items = [{ creative: null, fetchedAt, ttlMillis }];
                  const obj16 = { creative: null, fetchedAt, ttlMillis };
                }
                dispatch(obj14);
              }
              c5 = 0;
            }
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp54) {
          if (0 === c5) {
            c7 = 3;
            throw tmp54;
          } else {
            c6 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchQuestHomeBounties() {
  obj = _asyncToGenerator(async (placement) => {
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    const iter = (async (arg0, value) => {
      let tmp;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let flag;
          c5 = 2;
          const tmp4 = c4;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_3 = tmp4;
              closure_2 = tmp;
              flag = closure_1;
              if (closure_1 === undefined) {
                flag = false;
              }
              c4 = 1;
              c5 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === tmp4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let isFetchingQuestHomeBounties;
                if (flag) {
                  isFetchingQuestHomeBounties = closure_131_4.isFetchingAdToDeliverByPlacement(placement);
                } else {
                  isFetchingQuestHomeBounties = closure_131_6.isFetchingQuestHomeBounties;
                }
                if (!isFetchingQuestHomeBounties) {
                  const obj5 = { placement, sharedAdRefresh: flag };
                  c4 = 2;
                  c5 = 1;
                  let obj6 = {
                    value: closure_131_13(obj5, closure_131_3(async () => {
                                  let c3;
                                  let closure_0;
                                  let obj7;
                                  let obj8;
                                  let tmp;
                                  const obj6 = tmp(c2[14]);
                                  tmp = await obj6.getSession();
                                  const obj10 = tmp(c2[15]);
                                  let uuid = obj10.getOrRefreshAdSession();
                                  const HTTP = tmp(c2[16]).HTTP;
                                  const request = { url: constants.QUESTS_GET_DECISIONS, query: obj7, rejectWithError: false, context: obj8 };
                                  obj7 = { placement: closure_129_0, client_ad_session_id: uuid.uuid, client_heartbeat_session_id: uuid, num_decisions_requested: 5 };
                                  const get = HTTP.get;
                                  if (tmp != null) {
                                    uuid = tmp.uuid;
                                  }
                                  obj8 = { connection_type: type.getType() };
                                  await get(request);
                                  return arg1.body;
                                })),
                    done: false
                  };
                  return obj6;
                }
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              obj = { value, done: true };
              return obj;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp15) {
          c5 = 3;
          throw tmp15;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchBountyPreview() {
  obj = _asyncToGenerator(async (arg0, placement) => {
    let closure_0 = arg0;
    let closure_2 = arg2;
    let c5 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let flag;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_4 = tmp4;
              closure_3 = tmp;
              flag = closure_2;
              if (closure_2 === undefined) {
                flag = false;
              }
              c5 = 1;
              c6 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                let obj4 = { value, done: true };
                return obj4;
              } else if (!closure_132_6.isFetchingQuestHomeBounties) {
                const obj5 = { placement, sharedAdRefresh: flag };
                c5 = 2;
                c6 = 1;
                const obj6 = {
                  value: closure_132_13(obj5, closure_132_3(async function() {
                              let c1;
                              const _URLSearchParams = URLSearchParams;
                              closure_0 = 0;
                              let items = [];
                              closure_0 = HermesBuiltin.arraySpread(items, closure_2_0.map((item) => {
                                const items = ["ad_creative_ids", item];
                                return items;
                              }), closure_0);
                              const _String = String;
                              const items1 = ["placement", String(placement)];
                              items[closure_0] = items1;
                              closure_0 = closure_0 + 1;
                              const self = this;
                              const self2 = this;
                              const str2 = new URLSearchParams(items);
                              const HTTP = closure_0(c2[16]).HTTP;
                              const obj4 = { url: "" + constants.QUESTS_CREATIVE_PREVIEW + "?" + str2.toString(), rejectWithError: false };
                              const get = HTTP.get;
                              const _HermesInternal = HermesInternal;
                              await get(obj4);
                              return arg1.body;
                            })),
                  done: false
                };
                return obj6;
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              obj = { value, done: true };
              return obj;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          c6 = 3;
          throw tmp13;
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchQuestBarCreativePreview() {
  obj = _asyncToGenerator(async (adCreativeId, placement) => {
    let closure_4;
    let closure_5;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (async function(arg0, value) {
      let ad_context;
      let ad_identifiers1;
      let ad_set_id;
      let adset_id;
      let campaign_id;
      let creative_id;
      let creative_type1;
      let metadata_sealed;
      let obj14;
      let prop;
      let prop1;
      let status;
      let tmp60;
      let tmp81;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let uRLSearchParams;
          let tmp;
          let body;
          let closure_7;
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              fetchingAdToDeliverByPlacement = tmp4;
              fetchedAt = undefined;
              uRLSearchParams = undefined;
              tmp = undefined;
              body = undefined;
              closure_7 = undefined;
              creative_type = undefined;
              creative = undefined;
              const _Date4 = Date;
              const sum = Date.now() + closure_2_11;
              c2 = sum;
              if (fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(placement)) {
                const _Date2 = Date;
                if (Date.now() < sum) {
                  const self7 = this;
                  const self8 = this;
                  c8 = 1;
                  c9 = 1;
                  const obj4 = {
                    value: new Promise((arg0) => {
                                  let closure_2;
                                  let timeout;
                                  let closure_0 = arg0;
                                  let c1 = false;
                                  timeout = setTimeout(() => {
                                    c1 = true;
                                    closure_0();
                                  }, timeout - Date.now());
                                  const result = fetchingAdToDeliverByPlacement.addConditionalChangeListener(() => {
                                    let tmp = !c1;
                                    if (tmp) {
                                      let flag = fetchingAdToDeliverByPlacement.isFetchingAdToDeliverByPlacement(closure_2_1);
                                      if (!flag) {
                                        const _clearTimeout = clearTimeout;
                                        clearTimeout(closure_2);
                                        closure_0();
                                        flag = false;
                                      }
                                      tmp = flag;
                                    }
                                    return tmp;
                                  });
                                }),
                    done: false
                  };
                  return obj4;
                }
              }
            }
          } else if (1 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else if (closure_133_4.isFetchingAdToDeliverByPlacement(placement)) {
              const _Date = Date;
            }
          } else if (2 === c8) {
            c7 = 0;
            error = closure_6;
            const obj6 = { error, adCreativeId, status };
            status = undefined;
            const error2 = closure_133_12.error;
            if (error != null) {
              status = error.status;
            }
            error2("Failed to fetch dock creative preview for adCreativeId", obj6);
            const obj7 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement, error: tmp81 };
            const dispatch2 = closure_133_1(closure_133_2[9]).dispatch;
            const self3 = this;
            const self4 = this;
            closure_133_1(closure_133_2[9]);
            tmp81 = new closure_133_1(closure_133_2[13])(error);
            dispatch2(obj7);
            c9 = 3;
            return { value: null, done: true };
          } else if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 0;
            c9 = 3;
            return { value, done: true };
          } else {
            let tmp42;
            tmp = value;
            body = tmp.body;
            const decisions = body.decisions;
            let first;
            if (decisions != null) {
              first = decisions[0];
            }
            c2 = first;
            if (first == null) {
              c2 = null;
            }
            closure_7 = c2;
            creative = undefined;
            if (closure_7 != null) {
              creative = closure_7.creative;
            }
            let c3 = creative;
            if (creative == null) {
              c3 = null;
            }
            creative_type = c3;
            obj = closure_133_0(closure_133_2[19]);
            creative = obj.adCreativeFromServer(creative_type);
            if (null == creative) {
              const obj9 = { adCreativeId, creativeType: creative_type };
              creative_type = undefined;
              error = closure_133_12.error;
              if (creative_type != null) {
                creative_type = creative_type.creative_type;
              }
              error("Creative preview returned no renderable creative", obj9);
              const obj10 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_FAILURE", placement, error: tmp60 };
              const dispatch = closure_133_1(closure_133_2[9]).dispatch;
              const self = this;
              const self2 = this;
              const obj11 = { status: tmp.status, body: tmp.body };
              closure_133_1(closure_133_2[9]);
              tmp60 = new closure_133_1(closure_133_2[13])(obj11);
              dispatch(obj10);
              tmp42 = null;
            } else {
              let ad_id;
              const obj13 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS", creative, adDecisionData: obj14, adContext: ad_context, metadataSealed: metadata_sealed, trafficMetadataSealed: prop, provenanceMetadataSealed: prop1, responseTtlSeconds: 300, placement, fetchedAt };
              const dispatch3 = closure_133_1(closure_133_2[9]).dispatch;
              closure_133_1(closure_133_2[9]);
              if (closure_7 != null) {
                const ad_identifiers = closure_7.ad_identifiers;
                if (ad_identifiers != null) {
                  ad_id = ad_identifiers.ad_id;
                }
              }
              obj14 = { ad_id, adset_id, ad_set_id, campaign_id, creative_id, creative_type: creative_type1, decision_id: body.request_id, is_targeted: null != ad_identifiers1 };
              adset_id = undefined;
              if (closure_7 != null) {
                const ad_identifiers2 = closure_7.ad_identifiers;
                if (ad_identifiers2 != null) {
                  adset_id = ad_identifiers2.adset_id;
                }
              }
              ad_set_id = undefined;
              if (closure_7 != null) {
                const ad_identifiers3 = closure_7.ad_identifiers;
                if (ad_identifiers3 != null) {
                  ad_set_id = ad_identifiers3.ad_set_id;
                }
              }
              campaign_id = undefined;
              if (closure_7 != null) {
                const ad_identifiers4 = closure_7.ad_identifiers;
                if (ad_identifiers4 != null) {
                  campaign_id = ad_identifiers4.campaign_id;
                }
              }
              creative_id = undefined;
              if (closure_7 != null) {
                const ad_identifiers5 = closure_7.ad_identifiers;
                if (ad_identifiers5 != null) {
                  creative_id = ad_identifiers5.creative_id;
                }
              }
              creative_type1 = undefined;
              if (closure_7 != null) {
                const ad_identifiers6 = closure_7.ad_identifiers;
                if (ad_identifiers6 != null) {
                  creative_type1 = ad_identifiers6.creative_type;
                }
              }
              ad_identifiers1 = undefined;
              if (closure_7 != null) {
                ad_identifiers1 = closure_7.ad_identifiers;
              }
              ad_context = undefined;
              if (closure_7 != null) {
                ad_context = closure_7.ad_context;
              }
              metadata_sealed = undefined;
              if (closure_7 != null) {
                metadata_sealed = closure_7.metadata_sealed;
              }
              prop = undefined;
              if (closure_7 != null) {
                prop = closure_7.traffic_metadata_sealed;
              }
              prop1 = undefined;
              if (closure_7 != null) {
                prop1 = closure_7.provenance_metadata_sealed;
              }
              dispatch3(obj13);
              tmp42 = creative;
            }
            c7 = 0;
            c9 = 3;
            return { value: tmp42, done: true };
          }
          if (placement === closure_133_0(closure_133_2[17]).AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA) {
            const BountiesDesktopQuestBarExperiment = closure_133_0(closure_133_2[18]).BountiesDesktopQuestBarExperiment;
            const obj16 = { location: closure_133_9.BOUNTY_PREVIEW_LINK };
            if (!BountiesDesktopQuestBarExperiment.getConfig(obj16).enabled) {
              c9 = 3;
              return { value: null, done: true };
            }
          }
          const _Date3 = Date;
          fetchedAt = Date.now();
          const obj17 = { type: "QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN", placement };
          const obj12 = closure_133_1(closure_133_2[9]);
          obj12.dispatch(obj17);
          c7 = 1;
          const _URLSearchParams = URLSearchParams;
          const items = ["ad_creative_ids", adCreativeId];
          const items1 = [items, ];
          const _String = String;
          const items2 = ["placement", String(placement)];
          items1[1] = items2;
          const self5 = this;
          const self6 = this;
          uRLSearchParams = new URLSearchParams(items1);
          const HTTP = closure_133_0(closure_133_2[16]).HTTP;
          const get = HTTP.get;
          const _HermesInternal = HermesInternal;
          c8 = 3;
          c9 = 1;
          const obj18 = { url: "" + closure_133_10.QUESTS_CREATIVE_PREVIEW + "?" + uRLSearchParams.toString(), rejectWithError: false };
          const obj19 = { value: get(obj18), done: false };
          return obj19;
        } catch (tmp119) {
          closure_6 = tmp119;
          if (0 === c7) {
            c9 = 3;
            throw tmp119;
          } else {
            c8 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _claimBountyReward() {
  let claimingBountyReward;
  obj = _asyncToGenerator(async (bountyId, arg1) => {
    let closure_4;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj10;
      let obj11;
      let tmp15;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let adMetadataSealed;
        try {
          let adTrafficMetadataSealed;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              uuid = undefined;
              uuid2 = undefined;
              adMetadataSealed = undefined;
              adTrafficMetadataSealed = undefined;
              error = undefined;
              const tmp64 = bountyId;
              if (!claimingBountyReward.isClaimingBountyReward(bountyId)) {
                const obj4 = { type: "BOUNTIES_CLAIM_REWARD_BEGIN", bountyId: tmp64 };
                const obj9 = DispatcherDefault;
                obj9.dispatch(obj4);
                c5 = 1;
                c6 = 2;
                c7 = 1;
                const obj5 = { value: obj11.getSession(), done: false };
                obj11 = SessionHeartbeatScheduler;
                return obj5;
              }
            }
          } else if (1 === c6) {
            c5 = 0;
            let closure_7 = adMetadataSealed;
            const self = this;
            const self2 = this;
            error = new closure_131_1(closure_131_2[13])(closure_7);
            const obj6 = { type: "BOUNTIES_CLAIM_REWARD_FAILURE", bountyId, error };
            const tmp27 = new closure_131_1(closure_131_2[13])(closure_7);
            const obj7 = closure_131_1(closure_131_2[9]);
            obj7.dispatch(obj6);
            throw error;
          } else if (2 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              uuid = value;
              const obj15 = closure_131_0(closure_131_2[15]);
              uuid2 = obj15.getOrRefreshAdSession();
              const obj16 = closure_131_0(closure_131_2[20]);
              adMetadataSealed = obj16.getAdMetadataSealed(closure_1, bountyId);
              const obj17 = closure_131_0(closure_131_2[20]);
              adTrafficMetadataSealed = obj17.getAdTrafficMetadataSealed(closure_1, undefined, bountyId);
              const HTTP = closure_131_0(closure_131_2[16]).HTTP;
              const request = { url: closure_131_10.QUESTS_CREATIVES_CLAIM_REWARD(bountyId), body: obj10, rejectWithError: false };
              const post = HTTP.post;
              let tmp12 = null;
              if (null != adMetadataSealed) {
                tmp12 = adMetadataSealed;
              }
              obj10 = { decision_metadata_sealed: tmp12, traffic_metadata_sealed: tmp15, client_ad_session_id: uuid2.uuid, client_heartbeat_session_id: uuid };
              tmp15 = null;
              if (null != adTrafficMetadataSealed) {
                tmp15 = adTrafficMetadataSealed;
              }
              uuid = undefined;
              if (uuid != null) {
                uuid = uuid.uuid;
              }
              c6 = 3;
              c7 = 1;
              const obj12 = { value: post(request), done: false };
              return obj12;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            const obj14 = { type: "BOUNTIES_CLAIM_REWARD_SUCCESS", bountyId };
            obj = closure_131_1(closure_131_2[9]);
            obj.dispatch(obj14);
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp40) {
          adMetadataSealed = tmp40;
          if (0 === c5) {
            c7 = 3;
            throw tmp40;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _dismissAdContent() {
  let dismissingContent;
  obj = _asyncToGenerator(async (content_id, arg1) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj11;
      let tmp50;
      let tmp51;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let obj10;
          let c4;
          let adCreativeId;
          let adCreativeType;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              content_id = closure_1;
              obj10 = undefined;
              c4 = undefined;
              let obj6;
              error = undefined;
              adCreativeId = content_id.adCreativeId;
              adCreativeType = content_id.adCreativeType;
              const obj19 = QuestDataUtils;
              if (obj19.isDismissible(closure_1)) {
                if (!dismissingContent.isDismissingContent(adCreativeId)) {
                  const obj4 = { type: "AD_CONTENT_DISMISS_BEGIN", adCreativeType, adCreativeId };
                  const obj5 = DispatcherDefault;
                  obj5.dispatch(obj4);
                  c4 = false;
                  c5 = 1;
                  const obj7 = QuestDataUtils;
                  const adMetadataSealed = obj7.getAdMetadataSealed(tmp83, adCreativeId);
                  const obj8 = QuestDataUtils;
                  const adTrafficMetadataSealed = obj8.getAdTrafficMetadataSealed(tmp83, undefined, adCreativeId);
                  const obj9 = QuestDataUtils;
                  const questPlacementFromQuestContent = obj9.getQuestPlacementFromQuestContent(tmp83);
                  let tmp49 = null;
                  if (null != adMetadataSealed) {
                    tmp49 = adMetadataSealed;
                  }
                  obj6 = { decision_metadata_sealed: tmp49, traffic_metadata_sealed: tmp50, placement: tmp51, ad_creative_type: adCreativeType };
                  tmp50 = null;
                  if (null != adTrafficMetadataSealed) {
                    tmp50 = adTrafficMetadataSealed;
                  }
                  tmp51 = null;
                  if (null != questPlacementFromQuestContent) {
                    tmp51 = questPlacementFromQuestContent;
                  }
                  obj10 = { decisionData: obj11, metadataSealed: null, trafficMetadataSealed: null };
                  c5 = 2;
                  const obj12 = QuestDataUtils;
                  const adDecisionData = obj12.getAdDecisionData(adCreativeId, tmp83);
                  obj11 = {};
                  const merged = Object.assign(adDecisionData);
                  dispatch = closure_2_8;
                  if (adDecisionData !== closure_2_8) {
                    obj10.metadataSealed = obj6.decision_metadata_sealed;
                    obj10.trafficMetadataSealed = obj6.traffic_metadata_sealed;
                  }
                  c5 = 1;
                  dispatch = closure_131_0(closure_131_2[16]).HTTP;
                  const request = { url: closure_131_10.QUESTS_CREATIVES_DISMISS(adCreativeId), body: obj6, rejectWithError: false };
                  const post = dispatch.post;
                  c6 = 3;
                  c7 = 1;
                  const obj13 = { value: post(request), done: false };
                  return obj13;
                }
              }
            }
          } else if (1 === c6) {
            c5 = 0;
            let closure_7 = closure_4;
            const self = this;
            const self2 = this;
            error = new closure_131_1(closure_131_2[13])(closure_7);
            const tmp25 = new closure_131_1(closure_131_2[13])(closure_7);
            dispatch = closure_131_1(closure_131_2[9]).dispatch;
            const obj14 = { type: "AD_CONTENT_DISMISS_FAILURE", adCreativeId, error };
            closure_131_1(closure_131_2[9]);
            dispatch(obj14);
            const tmp33 = c4;
            if (!tmp33) {
              if (null != obj10) {
                dispatch = closure_131_0;
                const obj18 = closure_131_0(closure_131_2[21]);
                obj18.createDismissContentFailureReporter(adCreativeId, adCreativeType, content_id, obj10)(error);
                c5 = 0;
              }
            }
          } else if (2 === c6) {
            c5 = 1;
          } else if (3 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              c7 = 3;
              return { value, done: true };
            } else {
              c4 = true;
              dispatch = closure_131_1(closure_131_2[9]);
              const obj16 = { type: "AD_CONTENT_DISMISS_SUCCESS", adCreativeId };
              dispatch.dispatch(obj16);
              c5 = 0;
            }
          } else if (4 === c6) {
            obj = { ad_content_id: adCreativeId, content_id };
            closure_131_12.error("Failed to dismiss ad content", error, obj);
            c5 = 0;
          } else {
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp65) {
          closure_4 = tmp65;
          if (0 === c5) {
            c7 = 3;
            throw tmp65;
          } else if (1 === c5) {
            c6 = 1;
          } else if (2 === c5) {
            c6 = 2;
          } else if (3 === c5) {
            c6 = 4;
          } else {
            c6 = 5;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _resetCreativePreviewDeliveryState() {
  obj = _asyncToGenerator(async (adCreativeId, arg1) => {
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              let tmp11;
              const HTTP = HTTPUtils.HTTP;
              const request = { url: Endpoints.ADS_CREATIVES_PREVIEW_DELIVERY_STATE(adCreativeId), query: tmp11, rejectWithError: false };
              const del = HTTP.del;
              const tmp17 = closure_1;
              if (null != closure_1) {
                tmp11 = { placement: tmp17 };
                const obj4 = { placement: tmp17 };
              }
              c4 = 1;
              c5 = 1;
              const obj5 = { value: del(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            return { value, done: true };
          } else {
            const obj7 = { type: "ADS_CREATIVE_PREVIEW_DELIVERY_STATE_RESET", adCreativeId };
            obj = closure_131_1(closure_131_2[9]);
            obj.dispatch(obj7);
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp12) {
          c5 = 3;
          throw tmp12;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _resetPreviewDeliveryStateLookback() {
  let constants;
  obj = _asyncToGenerator(async (lookback_minutes) => {
    let c2 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let obj4;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              return { value, done: true };
            } else {
              closure_1 = tmp;
              const HTTP = HTTPUtils.HTTP;
              const request = { url: constants.ADS_CREATIVES_PREVIEW_DELIVERY_STATE_LOOKBACK, query: obj4, rejectWithError: false };
              c2 = 1;
              c3 = 1;
              obj4 = { lookback_minutes };
              const obj5 = { value: HTTP.del(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            return { value, done: true };
          } else {
            obj = closure_129_1(closure_129_2[9]);
            obj.dispatch({ type: "ADS_PREVIEW_DELIVERY_STATE_LOOKBACK_RESET" });
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          c3 = 3;
          throw tmp13;
        }
      }
    })();
  });
  return obj(...arguments);
};
({ EMPTY_AD_DECISION_DATA: metroImportAll, QuestsExperimentLocations: c9 } = QuestConstants);
const Endpoints = Constants.Endpoints;
let closure_11 = 15 * DurationsDefault.Millis.SECOND;
const tmp3 = new LoggerDefault("BountyActionCreators");
let closure_12 = tmp3;
let result = size.fileFinishedImporting("modules/quests/BountyActionCreators.tsx");

export function fetchQuestHomeBounties() {
  return obj(...arguments);
}
export function fetchBountyPreview() {
  return obj(...arguments);
}
export function fetchQuestBarCreativePreview() {
  return obj(...arguments);
}
export function setBountyVideoProgress(bountyId, arg1) {
  obj = SessionAdGenerator;
  if (null != obj.getCurrentAdSession()) {
    const tmpResult = SessionAdGenerator;
    const orRefreshAdSession = tmpResult.getOrRefreshAdSession(true);
    const obj2 = { type: "BOUNTIES_VIDEO_PROGRESS_UPDATE", bountyId, timestampSec: null, maxTimestampSec: null, duration: null };
    ({ timestampSec: obj4.timestampSec, maxTimestampSec: obj4.maxTimestampSec, duration: obj4.duration } = arg1);
    const obj3 = DispatcherDefault;
    obj3.dispatch(obj2);
  }
}
export function claimBountyReward() {
  return obj(...arguments);
}
export function dismissAdContent() {
  return obj(...arguments);
}
export function resetCreativePreviewDeliveryState() {
  return obj(...arguments);
}
export function resetPreviewDeliveryStateLookback() {
  return obj(...arguments);
}
