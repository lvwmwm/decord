// Module ID: 19253
// Function ID: 19254
// Name: conjureTipTurn
// Dependencies: [7807, 2]
// Exports: countSettledTurns, entryActivityAt, hasBlockingAsk, hasOpenAsk, hasRunningTurn, newestSettledTurn

// Module 19253 (conjureTipTurn)
import conjureChatTurns from "conjureChatTurns" /* 7807 */;
import size from "module_2" /* 2 */;

let set;

function isTranscriptNote(kind) {
  return "publish_notice" === kind.kind || "project_event" === kind.kind;
}
function endsOnAsk(proposal) {
  return null != proposal.proposal || null != proposal.clarification || null != proposal.intake;
}
const result = size.fileFinishedImporting("modules/conjure/tips/conjureTipTurn.tsx");

export function newestSettledTurn(arr) {
  let diff = arr.length - 1;
  if (0 <= diff) {
    while (true) {
      let tmp2 = arr[diff];
      let tmp3 = "publish_notice" === tmp2.kind;
      if (!tmp3) {
        tmp3 = "project_event" === tmp2.kind;
      }
      if (!tmp3) {
        if ("user" === tmp2.role) {
          break;
        } else {
          let tmp5 = require;
          let obj = conjureChatTurns;
          if (obj.turnSettled(tmp2)) {
            return tmp2;
          } else {
            let tmp5Result = tmp5(7807);
            if (!tmp5Result.isStrandedSegment(arr, diff)) {
              return null;
            }
          }
        }
      }
      diff = diff - 1;
    }
    return null;
  }
  return null;
}
export function countSettledTurns(arg0) {
  set = new Set();
  const set1 = new Set();
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if ("assistant" === nextResult.role) {
      if (!isTranscriptNote(tmp2)) {
        if ("side_reply" !== tmp2.kind) {
          let id = tmp2.turn_id;
          if (id == null) {
            id = tmp2.id;
          }
          let tmp6 = id;
          if (endsOnAsk(tmp2)) {
            let addResult = set1.add(tmp6);
          } else {
            let obj3 = conjureChatTurns;
            if (obj3.turnSettled(tmp2)) {
              let addResult1 = set.add(tmp6);
            }
          }
        }
      }
    }
    continue;
  }
  const items = [...set];
  return items.filter((item) => !set1.has(item)).length;
}
export function hasRunningTurn(arr) {
  const obj = conjureChatTurns;
  const findOpenTurnResult = obj.findOpenTurn(arr);
  let tmp4 = null != findOpenTurnResult;
  if (tmp4) {
    const tmpResult = conjureChatTurns;
    tmp4 = !tmpResult.isStrandedSegment(arr, arr.lastIndexOf(findOpenTurnResult));
  }
  return tmp4;
}
export function hasBlockingAsk(newestSettledTurnResult) {
  const intake = newestSettledTurnResult.intake;
  let num;
  if (intake != null) {
    num = intake.questions.length;
  }
  if (num == null) {
    num = 0;
  }
  return num > 0 || null != newestSettledTurnResult.clarification || null != newestSettledTurnResult.appBuildRequest || null != newestSettledTurnResult.restoreProposal || null != newestSettledTurnResult.serverChange || null != newestSettledTurnResult.discordAccessRequest || null != newestSettledTurnResult.publishScheduleProposal;
}
export function hasOpenAsk(newestSettledTurnResult) {
  const intake = newestSettledTurnResult.intake;
  let num;
  if (intake != null) {
    num = intake.questions.length;
  }
  if (num == null) {
    num = 0;
  }
  return num > 0 || null != newestSettledTurnResult.clarification || null != newestSettledTurnResult.appBuildRequest || null != newestSettledTurnResult.restoreProposal || null != newestSettledTurnResult.serverChange || null != newestSettledTurnResult.discordAccessRequest || null != newestSettledTurnResult.publishScheduleProposal || null != newestSettledTurnResult.awaitingUser || null != newestSettledTurnResult.secretRequest || null != newestSettledTurnResult.settingsRequest;
}
export function entryActivityAt(atResult) {
  let num = atResult.finished_at;
  const _Math = Math;
  const created_at = atResult.created_at;
  if (num == null) {
    num = 0;
  }
  let num2 = atResult.settled_at;
  if (num2 == null) {
    num2 = 0;
  }
  return max(created_at, num, num2);
}
