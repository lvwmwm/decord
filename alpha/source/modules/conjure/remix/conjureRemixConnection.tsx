// Module ID: 10903
// Function ID: 10904
// Name: conjureRemixConnection
// Dependencies: [32, 5, 572, 7894, 1482, 1483, 7893, 2]
// Exports: acceptRemix, sendRetryRemix

// Module 10903 (conjureRemixConnection)
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureProjectSockets from "conjureProjectSockets" /* 7893 */;
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7894 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c1, c2, c4, c7, closure_9;

let obj = function _acceptRemix() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let tmp37;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c7 === 2) {
      c7 = 3;
      const str3 = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const tmp22 = globalThis;
      const str4 = "unreachable";
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c5;
        try {
          let closure_4;
          let closure_3;
          let closure_5;
          let ticket;
          let num = 2;
          c7 = 2;
          const tmp4 = c6;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              let flag = closure_2;
              if (closure_2 === undefined) {
                flag = false;
              }
              closure_3 = undefined;
              closure_4 = undefined;
              closure_5 = undefined;
              ticket = undefined;
              let uRLSearchParams;
              let c9;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: true };
            }
          } else if (1 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj4 = { value, done: true };
              return obj4;
            } else {
              const items = [closure_0, ];
              let obj5 = closure_132_0(closure_132_2[3]);
              items[1] = obj5.mintWorkerTicket(closure_1);
              c6 = 2;
              c7 = 1;
              let obj6 = { value: all(items), done: false };
              return obj6;
            }
          } else if (2 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              let obj7 = { value, done: true };
              return obj7;
            } else {
              closure_4 = value;
              closure_5 = closure_132_3(closure_4, 2);
              ticket = closure_5[1];
              const _URLSearchParams = URLSearchParams;
              const obj8 = { ticket: ticket.ticket };
              let self = this;
              let self2 = this;
              uRLSearchParams = new URLSearchParams(obj8);
              c9 = 0;
              c5 = 1;
              const obj9 = {
                maxAttempts: 3,
                delayMs() {
                            let num = 0;
                            obj = closure_1_1(closure_1_2[5]);
                            if (obj.isOnline()) {
                              num = 1000;
                            }
                            return num;
                          },
                onRetry() {
                            closure_9 = Date.now() + 1000;
                          },
                onlineTimeoutMs() {
                            return Math.max(0, closure_9 - Date.now());
                          },
                onUserChange: "ignore"
              };
              c6 = 4;
              c7 = 1;
              const obj10 = {
                value: tmp37(closure_132_4(async function(arg0, value) {
                            let _fetchResult;
                            let obj4;
                            let stringify;
                            if (c2 === 2) {
                              c2 = 3;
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
                                c2 = 2;
                                if (0 === c1) {
                                  if (arg0 === 1) {
                                    c2 = 3;
                                    throw value;
                                  } else if (arg0 === 2) {
                                    c2 = 3;
                                    const obj3 = { value, done: true };
                                    return obj3;
                                  } else {
                                    let obj5;
                                    value = undefined;
                                    const _HermesInternal2 = HermesInternal;
                                    const _fetch = fetch;
                                    const request = { method: "POST", headers: { "content-type": "application/json" }, body: stringify(obj4) };
                                    obj4 = { dest_ticket: ticket.ticket };
                                    const combined = "" + baseUrl.baseUrl + "/agent/fork?" + closure_2_8;
                                    const _JSON = JSON;
                                    stringify = JSON.stringify;
                                    if (closure_2_2) {
                                      obj5 = { copy: true };
                                    } else {
                                      obj5 = {};
                                    }
                                    const merged = Object.assign(obj5);
                                    c1 = 1;
                                    c2 = 1;
                                    const obj6 = { value: _fetchResult.then((status) => status.status, () => null), done: false };
                                    _fetchResult = _fetch(combined, request);
                                    return obj6;
                                  }
                                } else if (arg0 === 1) {
                                  c2 = 3;
                                  throw value;
                                } else if (arg0 === 2) {
                                  c2 = 3;
                                  const obj7 = { value, done: true };
                                  return obj7;
                                } else {
                                  if (null != value) {
                                    if (value < 500) {
                                      if (429 !== value) {
                                        c2 = 3;
                                        obj = { value, done: true };
                                        return obj;
                                      }
                                    }
                                  }
                                  const _Error = Error;
                                  const _HermesInternal = HermesInternal;
                                  const self = this;
                                  const self2 = this;
                                  const error = new Error("Remix accept failed with status " + value);
                                  throw error;
                                }
                              } catch (tmp17) {
                                c2 = 3;
                                throw tmp17;
                              }
                            }
                          }), obj9),
                done: false
              };
              tmp37 = closure_132_1(closure_132_2[4]);
              return obj10;
            }
          } else if (3 === tmp4) {
            c5 = 0;
            c7 = 3;
            return { value: "unreachable", done: true };
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            closure_3 = value;
            c5 = 0;
            let str = "accepted";
            if (closure_3 >= 300) {
              let str2 = "rejected";
              if (409 === closure_3) {
                str2 = "unreachable";
              }
              str = str2;
            }
            c7 = 3;
            obj = { value: str, done: true };
            return obj;
          }
        } catch (tmp17) {
          if (0 === c5) {
            c7 = 3;
            throw tmp17;
          } else {
            c6 = 3;
          }
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _mintUpstreamTicket() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let obj2;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c6;
      let status;
      try {
        let ticket;
        c7 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp3;
            ticket = undefined;
            status = undefined;
            c6 = 1;
            c4 = 2;
            c7 = 1;
            const obj5 = { value: obj2.mintRemixTicket(closure_2), done: false };
            obj2 = ConjureWorkerTickets;
            return obj5;
          }
        } else {
          if (1 === c4) {
            c6 = 0;
            status = undefined;
            if (status != null) {
              status = status.status;
            }
            let str = "failed";
            const sendUpstreamTicketAck = closure_0.sendUpstreamTicketAck;
            const tmp13 = closure_1;
            if (403 === status) {
              str = "forbidden";
            }
            const result = sendUpstreamTicketAck(tmp13, undefined, str);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            ticket = value.ticket;
            const result1 = closure_0.sendUpstreamTicketAck(closure_1, ticket);
            c6 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp21) {
        status = tmp21;
        if (0 === c6) {
          c7 = 3;
          throw tmp21;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = {
  request_upstream_ticket(id, ws) {
    function mintUpstreamTicket() {
      return obj(...arguments);
    }
    !mintUpstreamTicket(ws.ws, id.id, id.project_id);
  },
  remix_state(pending, projectId) {
    projectId = projectId.projectId;
    obj = DispatcherDefault;
    const obj2 = { type: "CONJURE_REMIX_STATE_SET", projectId, pending: pending.pending, failed: pending.failed, stage: pending.stage };
    obj.dispatch(obj2);
  }
};
let result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixConnection.tsx");

export const remixFrameHandlers = obj;
export function acceptRemix() {
  return obj(...arguments);
}
export function sendRetryRemix(projectId) {
  obj = conjureProjectSockets;
  return obj.sendOnConjureSocket(projectId, "retry remix", (sendRetryRemix) => sendRetryRemix.sendRetryRemix());
}
