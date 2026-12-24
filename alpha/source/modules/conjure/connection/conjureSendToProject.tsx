// Module ID: 11325
// Function ID: 11326
// Name: conjureSendToProject
// Dependencies: [5, 7996, 11326, 2]
// Exports: publishConjureProjectOnSocket, sendConjureCopyConversionToProject, sendConjureMessageToProject

// Module 11325 (conjureSendToProject)
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7996 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c7, c8;

function sendMessageOnShortLivedSocket() {
  return obj(...arguments);
}
let obj = function _sendMessageOnShortLivedSocket() {
  obj = _asyncToGenerator(async function(arg0, value, arg2) {
    let closure_4;
    let closure_5;
    let obj4;
    let url;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c6;
      try {
        let c2;
        let closure_3;
        let conjureWebSocket;
        c8 = 2;
        let tmp4 = c7;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_0 = closure_1;
            closure_1 = closure_2;
            c2 = undefined;
            closure_3 = undefined;
            let ticket;
            let baseUrl;
            conjureWebSocket = undefined;
            c7 = 1;
            c8 = 1;
            const obj5 = { value: obj4.mintWorkerTicket(closure_0), done: false };
            obj4 = ConjureWorkerTickets;
            return obj5;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_3 = value;
            ticket = closure_3.ticket;
            baseUrl = closure_3.baseUrl;
            let self = this;
            let self2 = this;
            conjureWebSocket = new closure_132_0(closure_132_1[2]).ConjureWebSocket();
            c6 = 1;
            const self3 = this;
            const self4 = this;
            const promise = new Promise((arg0, arg1) => {
              closure_0 = arg0;
              closure_1 = arg1;
              const timeout = setTimeout(() => {
                const error = new Error("Timed out sending the message");
                return closure_1(error);
              }, 20000);
              obj = {
                url,
                ticket,
                onEvent(type) {
                  if ("hello" === type.type) {
                    const tmp14 = closure_2_1(type);
                    if (null == tmp14) {
                      closure_0();
                    } else {
                      try {
                        closure_2_6.sendUserMessage(tmp14, closure_2_0);
                      } catch (tmp19) {
                        closure_1(tmp19);
                      }
                    }
                  } else {
                    if ("user_message" === type.type) {
                      if (type.nonce === closure_2_0) {
                        closure_0();
                      }
                    }
                    const tmp2 = "step" === type.type && "turn_result" === type.kind && "error" === type.result && null == type.turn_id;
                    if (tmp2) {
                      let str4 = type.summary;
                      const _Error = Error;
                      const tmp4 = closure_1;
                      if (str4 == null) {
                        str4 = "The message was refused";
                      }
                      const self = this;
                      const self2 = this;
                      const _Error1 = new _Error(str4);
                      tmp4(_Error1);
                    }
                  }
                },
                onClose() {
                  const error = new Error("Connection closed before the message was stored");
                  return closure_1(error);
                }
              };
              closure_6.open(obj);
            });
            c7 = 3;
            c8 = 1;
            const obj7 = { value: promise, done: false };
            return obj7;
          }
        } else if (2 === tmp4) {
          c6 = 0;
          const _clearTimeout3 = clearTimeout;
          clearTimeout(c2);
          conjureWebSocket.close();
          throw url;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          const _clearTimeout2 = clearTimeout;
          clearTimeout(c2);
          conjureWebSocket.close();
          c8 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c6 = 0;
          const _clearTimeout = clearTimeout;
          clearTimeout(c2);
          conjureWebSocket.close();
          c8 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp28) {
        url = tmp28;
        if (0 === c6) {
          c8 = 3;
          throw tmp28;
        } else {
          c7 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _publishConjureProjectOnSocket() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj5;
    let tmp;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c5;
      try {
        let c1;
        let closure_2;
        let conjureWebSocket;
        c7 = 2;
        const tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            closure_0 = closure_1;
            c1 = undefined;
            closure_2 = undefined;
            let ticket;
            let baseUrl;
            conjureWebSocket = undefined;
            c6 = 1;
            c7 = 1;
            const obj4 = { value: obj5.mintWorkerTicket(closure_0), done: false };
            obj5 = ConjureWorkerTickets;
            return obj4;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_2 = value;
            ticket = closure_2.ticket;
            baseUrl = closure_2.baseUrl;
            const self = this;
            const self2 = this;
            conjureWebSocket = new closure_131_0(closure_131_1[2]).ConjureWebSocket();
            c5 = 2;
            const self3 = this;
            const self4 = this;
            const promise = new Promise((arg0) => {
              closure_0 = arg0;
              function finish(arg0) {
                const tmp = c1;
                if (!tmp) {
                  c1 = true;
                  closure_0("failed");
                }
              }
              function sendPublishOnce() {
                const tmp = c2;
                if (!tmp) {
                  c2 = true;
                  try {
                    closure_2_5.sendPublish();
                  } catch (err) {
                    finish("failed");
                  }
                }
              }
              let c2 = false;
              const timeout = setTimeout(() => {
                const tmp = c1;
                if (!tmp) {
                  c1 = true;
                  closure_0("failed");
                }
              }, 300000);
              obj = {
                url: sendPublishOnce,
                ticket: finish,
                onEvent(type) {
                  if ("hello" === type.type) {
                    if (null == closure_2_0) {
                      sendPublishOnce();
                    }
                  }
                  if ("history" === type.type) {
                    if (null != closure_2_0) {
                      const tmp25 = c2;
                      if (!tmp25) {
                        const messages = type.messages;
                        let diff = messages.length - 1;
                        let num4 = -1;
                        const active_turn_id = type.active_turn_id;
                        if (0 <= diff) {
                          while (true) {
                            let tmp6 = messages[diff];
                            if ("user" !== tmp6.role) {
                              diff = diff - 1;
                              num4 = -1;
                              if (0 > diff) {
                                break;
                              }
                            } else {
                              let str4 = tmp6.content;
                              let trimmed = str4.trim();
                              let _HermesInternal = HermesInternal;
                              num4 = diff;
                              if (trimmed.endsWith("(project " + tmp3 + ").")) {
                                break;
                              }
                            }
                            break;
                          }
                        }
                        let str5 = "pending";
                        let str6 = "pending";
                        if (num4 >= 0) {
                          let sum = num4 + 1;
                          let flag2 = false;
                          let flag3 = false;
                          if (sum < messages.length) {
                            while (true) {
                              let tmp8 = messages[sum];
                              let flag = flag2;
                              if ("assistant" === tmp8.role) {
                                flag = true;
                                if (null != tmp8.source_sha) {
                                  flag = true;
                                  if (null == tmp8.clarification) {
                                    flag = true;
                                    str6 = "deployed";
                                    if (null == tmp8.proposal) {
                                      break;
                                    }
                                  }
                                  break;
                                }
                              }
                              sum = sum + 1;
                              flag2 = flag;
                              flag3 = flag;
                              break;
                            }
                          }
                          let tmp11 = str5;
                          if (null == active_turn_id) {
                            if (flag3) {
                              str5 = "not_deployed";
                            }
                            tmp11 = str5;
                          }
                          str6 = tmp11;
                        }
                        if ("deployed" === str6) {
                          sendPublishOnce();
                        } else {
                          const tmp12 = c1;
                          if (!tmp12) {
                            c1 = true;
                            closure_0(str6);
                          }
                        }
                      }
                    }
                  }
                  const tmp17 = "step" === type.type && "publish_result" === type.kind;
                  if (tmp17) {
                    let str9 = "failed";
                    if (true === type.ok) {
                      str9 = "published";
                    }
                    const tmp18 = c1;
                    if (!tmp18) {
                      c1 = true;
                      closure_0(str9);
                    }
                  }
                },
                onClose() {
                  const tmp = c1;
                  if (!tmp) {
                    c1 = true;
                    closure_0("failed");
                  }
                }
              };
              closure_5.open(obj);
            });
            c6 = 4;
            c7 = 1;
            const obj7 = { value: promise, done: false };
            return obj7;
          }
        } else if (2 === tmp4) {
          c5 = 0;
          const _clearTimeout4 = clearTimeout;
          clearTimeout(c1);
          let tmp25 = conjureWebSocket;
          conjureWebSocket.close();
          throw closure_4;
        } else if (3 === tmp4) {
          c5 = 0;
          const _clearTimeout3 = clearTimeout;
          clearTimeout(c1);
          let tmp18 = conjureWebSocket;
          conjureWebSocket.close();
          c7 = 3;
          return { value: "failed", done: true };
        } else if (arg0 === 1) {
          let num4 = 3;
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          const _clearTimeout2 = clearTimeout;
          let tmp11 = c1;
          clearTimeout(c1);
          conjureWebSocket.close();
          c7 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          c5 = 0;
          const _clearTimeout = clearTimeout;
          let tmp6 = c1;
          clearTimeout(c1);
          let tmp8 = conjureWebSocket;
          conjureWebSocket.close();
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp32) {
        closure_4 = tmp32;
        if (0 === c5) {
          c7 = 3;
          throw tmp32;
        } else if (1 === tmp34) {
          c6 = 2;
        } else {
          c6 = 3;
        }
      }
    }
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/connection/conjureSendToProject.tsx");

export function sendConjureMessageToProject(id, stringResult1, nonce) {
  let closure_0 = stringResult1;
  return sendMessageOnShortLivedSocket(id, nonce, () => closure_0);
}
export function sendConjureCopyConversionToProject(id, nonce) {
  let closure_129_0;
  let closure_129_1;
  ({ changes: closure_129_0, fallbackContent: closure_129_1 } = nonce);
  return sendMessageOnShortLivedSocket(id, nonce.nonce, (copy_conversion_wake) => {
    let tmp;
    if (true === copy_conversion_wake.copy_conversion_wake) {
      let tmp2 = null;
      if ("" !== closure_1_0) {
        tmp2 = closure_1_0;
      }
      tmp = tmp2;
    } else {
      tmp = closure_1_1;
    }
    return tmp;
  });
}
export function publishConjureProjectOnSocket() {
  return obj(...arguments);
}
