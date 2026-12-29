// Module ID: 11187
// Function ID: 11188
// Name: conjureAttachmentRequests
// Dependencies: [5, 11171, 11172, 2]
// Exports: deleteStagedAttachment, fetchAttachmentBlob, importAttachmentFromUrl, isAttachmentAvailable, listStoredAttachments, uploadAttachment

// Module 11187 (conjureAttachmentRequests)
import conjureWorkerFetch from "conjureWorkerFetch" /* 11171 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c3;

let obj = function _listStoredAttachments() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj5;
    let closure_0 = arg0;
    if (c3 === 2) {
      c3 = 3;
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
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            closure_0 = undefined;
            c2 = 1;
            c3 = 1;
            const obj4 = { value: obj5.fetchConjureWorker(closure_0, attachmentPath()), done: false };
            obj5 = conjureWorkerFetch;
            return obj4;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            closure_0 = value;
            if (closure_0.ok) {
              c2 = 2;
              c3 = 1;
              const obj7 = { value: closure_0.json(), done: false };
              return obj7;
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("attachment list failed (" + closure_0.status + ")");
              throw error;
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          c3 = 3;
          obj = { value: value.attachments, done: true };
          return obj;
        }
      } catch (tmp14) {
        c3 = 3;
        throw tmp14;
      }
    }
  });
  return obj(...arguments);
};
obj = function _importAttachmentFromUrl() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_1;
    let obj5;
    let obj8;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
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
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            closure_0 = undefined;
            value = undefined;
            const obj4 = { method: "POST", json: obj5 };
            obj5 = { url: value };
            c3 = 1;
            c4 = 1;
            const obj6 = { value: obj8.fetchConjureWorker(closure_0, attachmentPath("from-url"), obj4), done: false };
            obj8 = conjureWorkerFetch;
            return obj6;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_0 = value;
            const data = closure_0.json();
            c3 = 2;
            c4 = 1;
            const obj9 = { value: data.catch(() => null), done: false };
            return obj9;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          if (closure_0.ok) {
            if (null != value) {
              if ("id" in value) {
                c4 = 3;
                obj = { value, done: true };
                return obj;
              }
            }
          }
          let str3 = "";
          const _Error = Error;
          if (null != value) {
            str3 = "";
            if ("error" in value) {
              str3 = "";
              if (typeof value.error === "string") {
                str3 = value.error;
              }
            }
          }
          const self = this;
          const self2 = this;
          const _Error1 = new _Error(str3);
          throw _Error1;
        }
      } catch (tmp24) {
        c4 = 3;
        throw tmp24;
      }
    }
  });
  return obj(...arguments);
};
function uploadAttachmentBytes() {
  return obj(...arguments);
}
obj = function _uploadAttachmentBytes() {
  obj = _asyncToGenerator(async (arg0, arg1, name, arg3) => {
    let closure_4;
    let closure_5;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_3 = arg3;
    let c6 = 0;
    let c7 = 0;
    return (async function(arg0, value, arg2, arg3) {
      let obj4;
      let obj5;
      let tmp22;
      const fetchConjureWorker = conjureWorkerFetch.fetchConjureWorker;
      const request = { method: "POST", query: obj4, headers: obj5, body: tmp22 };
      let str4 = "application/octet-stream";
      obj4 = { name };
      conjureWorkerFetch;
      const tmp21 = closure_0;
      tmp22 = closure_1;
      const tmp24 = closure_3;
      const tmp29 = attachmentPath();
      if ("" !== closure_3) {
        str4 = tmp24;
      }
      obj5 = { "content-type": str4 };
      closure_0 = await fetchConjureWorker(tmp21, tmp29, request);
      if (413 === closure_0.status) {
        const self3 = this;
        throw new closure_133_7("attachment upload over the size limit (413)");
      }
      if (!closure_0.ok) {
        const _Error = Error;
        const _HermesInternal = HermesInternal;
        const self = this;
        const self2 = this;
        const error = new Error("attachment upload failed (" + closure_0.status + ")");
        throw error;
      }
      await closure_0.json();
      return value;
    })();
  });
  return obj(...arguments);
};
obj = function _deleteStagedAttachment() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj2;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            closure_0 = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: obj2.fetchConjureWorker(closure_0, attachmentPath(closure_1), { method: "DELETE", keepalive: true }), done: false };
            obj2 = conjureWorkerFetch;
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_0 = value;
          if (closure_0.ok) {
            c4 = 3;
            return { value: "JSON", done: null };
          } else {
            const _Error = Error;
            const _HermesInternal = HermesInternal;
            const self = this;
            const self2 = this;
            const error = new Error("attachment cleanup failed (" + closure_0.status + ")");
            throw error;
          }
        }
      } catch (tmp17) {
        c4 = 3;
        throw tmp17;
      }
    }
  });
  return obj(...arguments);
};
function getAttachmentUrl() {
  return obj(...arguments);
}
obj = function _getAttachmentUrl() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_3;
    let obj3;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let flag;
        let tmp;
        let ticket;
        let baseUrl;
        let uRLSearchParams;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_4 = tmp4;
            flag = undefined;
            let obj5 = closure_2;
            if (closure_2 === undefined) {
              obj5 = {};
            }
            flag = obj5.download ?? false;
            tmp = undefined;
            ticket = undefined;
            baseUrl = undefined;
            uRLSearchParams = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            c5 = 2;
            c6 = 1;
            const obj7 = { value: obj3.getMediaTicket(closure_0), done: false };
            obj3 = closure_132_0(closure_132_1[2]);
            return obj7;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else {
          tmp = value;
          ticket = tmp.ticket;
          baseUrl = tmp.baseUrl;
          const _URLSearchParams = URLSearchParams;
          const obj9 = { ticket };
          const self = this;
          const self2 = this;
          uRLSearchParams = new URLSearchParams(obj9);
          const tmp34 = flag;
          if (tmp34) {
            const result = uRLSearchParams.set("download", "1");
          }
          const _HermesInternal = HermesInternal;
          c6 = 3;
          obj = { value: "" + baseUrl + closure_132_15(closure_1) + "?" + uRLSearchParams, done: true };
          return obj;
        }
      } catch (tmp22) {
        c6 = 3;
        throw tmp22;
      }
    }
  });
  return obj(...arguments);
};
function fetchAttachmentWithRetry() {
  return obj(...arguments);
}
obj = function _fetchAttachmentWithRetry() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_5;
    let closure_6;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    const _fetch2 = fetch;
    await getAttachmentUrl(closure_0, closure_1);
    await fetch(value, closure_2);
    if (2 === c7) {
      if (arg0 === 1) {
        let c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c8 = 3;
        const obj8 = { value, done: true };
        return obj8;
      } else if (401 === value.status) {
        const obj5 = closure_133_0(closure_133_1[2]);
        obj5.retireMediaTicket(closure_0);
        const _fetch = fetch;
        c7 = 3;
        c8 = 1;
        const obj9 = { value: closure_133_9(closure_0, closure_1), done: false };
        return obj9;
      }
    } else if (3 === c7) {
      if (arg0 === 1) {
        c8 = 3;
        throw value;
      } else if (arg0 === 2) {
        c8 = 3;
        const obj10 = { value, done: true };
        return obj10;
      } else {
        c7 = 4;
        c8 = 1;
        const obj11 = { value: fetch(value, closure_2), done: false };
        return obj11;
      }
    } else if (arg0 === 1) {
      c8 = 3;
      throw value;
    } else if (arg0 === 2) {
      c8 = 3;
      obj = { value, done: true };
      return obj;
    }
    return value;
  });
  return obj(...arguments);
};
obj = function _isAttachmentAvailable() {
  obj = _asyncToGenerator(async (arg0, arg1, cache) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    return (async function(arg0, value, arg2) {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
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
              closure_3 = tmp3;
              closure_0 = undefined;
              c4 = 1;
              c5 = 1;
              const obj4 = { method: "HEAD", cache };
              const obj5 = { value: fetchAttachmentWithRetry(closure_0, closure_1, obj4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            return { value, done: true };
          } else {
            closure_0 = value;
            if (404 === closure_0.status) {
              c5 = 3;
              return { value: false, done: true };
            } else if (closure_0.ok) {
              c5 = 3;
              return { value: true, done: true };
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("attachment availability check failed (" + closure_0.status + ")");
              throw error;
            }
          }
        } catch (tmp15) {
          c5 = 3;
          throw tmp15;
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchAttachmentBlob() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_3;
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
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
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let signal;
        let tmp;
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
            let closure_4 = tmp4;
            signal = undefined;
            let obj4 = closure_2;
            if (closure_2 === undefined) {
              obj4 = {};
            }
            signal = obj4.signal;
            tmp = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "formatToPlainString", done: true };
          }
        } else if (1 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            const obj6 = { signal };
            c5 = 2;
            c6 = 1;
            const obj7 = { value: closure_132_11(closure_0, closure_1, obj6), done: false };
            return obj7;
          }
        } else if (2 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            tmp = value;
            if (404 === tmp.status) {
              c6 = 3;
              return { value: null, done: true };
            } else if (tmp.ok) {
              c5 = 3;
              c6 = 1;
              const obj9 = { value: tmp.blob(), done: false };
              return obj9;
            } else {
              const _Error = Error;
              const _HermesInternal = HermesInternal;
              const self = this;
              const self2 = this;
              const error = new Error("attachment fetch failed (" + tmp.status + ")");
              throw error;
            }
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          c6 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp18) {
        c6 = 3;
        throw tmp18;
      }
    }
  });
  return obj(...arguments);
};
function attachmentPath(arg0) {
  let str = "/agent/attachments";
  if (null != arg0) {
    const _encodeURIComponent = encodeURIComponent;
    const _HermesInternal = HermesInternal;
    str = "/agent/attachments/" + encodeURIComponent(arg0);
  }
  return str;
}
class ConjureAttachmentTooLargeError extends Error {
}
let result = size.fileFinishedImporting("modules/conjure/chat/conjureAttachmentRequests.tsx");

export function uploadAttachment(arg0, name) {
  return uploadAttachmentBytes(arg0, name, name.name, name.type);
}
export function listStoredAttachments() {
  return obj(...arguments);
}
export function importAttachmentFromUrl() {
  return obj(...arguments);
}
export { uploadAttachmentBytes };
export { ConjureAttachmentTooLargeError };
export function deleteStagedAttachment() {
  return obj(...arguments);
}
export { getAttachmentUrl };
export function isAttachmentAvailable() {
  return obj(...arguments);
}
export function fetchAttachmentBlob() {
  return obj(...arguments);
}
