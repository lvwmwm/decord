// Module ID: 19605
// Function ID: 19606
// Name: conjurePublishCard
// Dependencies: [4497, 2]
// Exports: isConjurePublishCtaVisible, isPublishCardLive, livePublishCardMessageId, publishNoticeMessage, withLivePublishCard

// Module 19605 (conjurePublishCard)
import _modDef4497 from "module_4497" /* 4497 */;
import size from "module_2" /* 2 */;

const weakMap = new WeakMap();
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishCard.tsx");

export function isPublishCardLive(reason, safetyHold) {
  let tmp = null != safetyHold && true !== safetyHold.safetyHold;
  if (tmp) {
    let tmp3;
    if ("new_ui" === reason.reason) {
      tmp3 = true === safetyHold.newUiUnpublished;
    } else {
      tmp3 = "not_live" === safetyHold.publishState;
    }
    tmp = tmp3;
  }
  return tmp;
}
export function isConjurePublishCtaVisible(publish, cta) {
  let state;
  if (publish != null) {
    state = publish.state;
  }
  let tmp2 = "action_needed" === state;
  if (!tmp2) {
    let state1;
    if (publish != null) {
      state1 = publish.state;
    }
    tmp2 = "publishing" === state1;
  }
  if (tmp2) {
    const status = publish.status;
    let tmp4 = null != status && true !== status.safetyHold;
    if (tmp4) {
      let tmp6;
      if ("new_ui" === cta.reason) {
        tmp6 = true === status.newUiUnpublished;
      } else {
        tmp6 = "not_live" === status.publishState;
      }
      tmp4 = tmp6;
    }
    tmp2 = tmp4;
  }
  return tmp2;
}
export function livePublishCardMessageId(arg0, safetyHold) {
  let diff = arg0.length - 1;
  if (0 <= diff) {
    const publishCta = arg0[diff].publishCta;
    while (null == publishCta) {
      diff = diff - 1;
    }
    let tmp4 = null != safetyHold && true !== safetyHold.safetyHold;
    if (tmp4) {
      let tmp5;
      if ("new_ui" === publishCta.reason) {
        tmp5 = true === safetyHold.newUiUnpublished;
      } else {
        tmp5 = "not_live" === safetyHold.publishState;
      }
      tmp4 = tmp5;
    }
    let id = null;
    if (tmp4) {
      id = arg0[diff].id;
    }
    return id;
  }
  return null;
}
export function publishNoticeMessage(notice, name, automod) {
  let KORRGl;
  if (true === notice.commands_failed) {
    const tmp11 = _modDef4497;
    KORRGl = tmp ? tmp11.ESu5eZ : tmp11["PrQg+B"];
  } else if (true === notice.channel_skipped) {
    const tmp8 = _modDef4497;
    KORRGl = tmp ? tmp8.ZnQW4S : tmp8.ev23Cw;
  } else {
    const update = notice.update;
    const tmp4 = _modDef4497;
    if (update) {
      KORRGl = tmp ? tmp4["LuS8a/"] : tmp4.gQzuLC;
    } else {
      const tmp5 = automod;
      if (tmp5) {
        KORRGl = tmp4.KORRGl;
      } else {
        KORRGl = tmp ? tmp4["/npn7F"] : tmp4.MOrR29;
      }
    }
  }
  return KORRGl;
}
export function withLivePublishCard(stateFromStores2, stateFromStores3) {
  let diff = stateFromStores2.length - 1;
  let tmp2 = null;
  if (0 <= diff) {
    const publishCta = stateFromStores2[diff].publishCta;
    while (null == publishCta) {
      diff = diff - 1;
      tmp2 = null;
    }
    let tmp5 = null != stateFromStores3 && true !== stateFromStores3.safetyHold;
    if (tmp5) {
      let tmp6;
      if ("new_ui" === publishCta.reason) {
        tmp6 = true === stateFromStores3.newUiUnpublished;
      } else {
        tmp6 = "not_live" === stateFromStores3.publishState;
      }
      tmp5 = tmp6;
    }
    let id = null;
    if (tmp5) {
      id = stateFromStores2[diff].id;
    }
    tmp2 = id;
  }
  id = tmp2;
  let mapped = stateFromStores2;
  if (!stateFromStores2.every((publishCta) => null == publishCta.publishCta || publishCta.id === id)) {
    mapped = stateFromStores2.map((publishCta) => {
      if (null != publishCta.publishCta) {
        if (publishCta.id !== id) {
          let value = weakMap.get(publishCta);
          const obj = weakMap;
          if (null == value) {
            const obj2 = { publishCta: null };
            const merged = Object.assign(publishCta);
            const result = obj.set(publishCta, obj2);
            value = obj2;
          }
          return value;
        }
      }
      return publishCta;
    });
  }
  return mapped;
}
