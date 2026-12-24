// Module ID: 19671
// Function ID: 19672
// Name: ConjureMessageRow
// Dependencies: [19, 17, 1392, 21, 5398, 19665, 19672, 575, 19673, 7982, 7979, 19645, 19583, 19597, 11179, 504, 19681, 19682, 19683, 19646, 19676, 19622, 11272, 19511, 19674, 5925, 1114, 19680, 19684, 19685, 19686, 19687, 19697, 4499, 19614, 19700, 19701, 11287, 19702, 19751, 11161, 19752, 19626, 19754, 19786, 19800, 19692, 19802, 19803, 19804, 19805, 19807, 19635, 19813, 2]

// Module 19671 (ConjureMessageRow)
import nativeDefault from "native" /* 575 */;
import conjureChatTurns from "conjureChatTurns" /* 7979 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 7982 */;
import ConjureVersionRestoreConfirm from "ConjureVersionRestoreConfirm" /* 11272 */;
import ConjureNativeMarkdown from "ConjureNativeMarkdown" /* 11287 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 19583 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19635 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19645 */;
import ConjureNativeStatusLine from "ConjureNativeStatusLine" /* 19665 */;
import conjureNativeChatLayout from "conjureNativeChatLayout" /* 19672 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19673 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19676 */;
import ConjureChatRestore from "ConjureChatRestore" /* 19681 */;
import ConjureActivityBox from "ConjureActivityBox" /* 19702 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const ConjureActivityBoxDefault = ConjureActivityBox;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let rect1;
let sum;
let tmp;
const conjureQueuedMessage = tmp(19622);
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
let Fragment = Fragment_mod;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { row: obj2, rowGroupStart: obj3, rowReplying: obj4, avatar: rect, avatarUserReplying: obj5, spoken: obj6, avatarSpoken: rect1, avatarSpokenReplying: obj7, header: obj8, activityBox: obj9 };
obj2 = { position: "relative", paddingLeft: ConjureNativeStatusLine.MESSAGE_CONTENT_INSET, paddingRight: ConjureNativeStatusLine.MESSAGE_EDGE_INSET, paddingVertical: conjureNativeChatLayout.ROW_PAD, gap: conjureNativeChatLayout.BLOCK_GAP };
createStyles = createStyles.createStyles;
obj3 = { marginTop: conjureNativeChatLayout.GROUP_GAP };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
rect = { position: "absolute", left: ConjureNativeStatusLine.MESSAGE_EDGE_INSET, top: conjureNativeChatLayout.ROW_PAD };
obj5 = { top: sum + conjureNativeChatLayout.BLOCK_GAP };
sum = conjureNativeChatLayout.ROW_PAD + ConjureRepliedMessage.REPLY_PREVIEW_HEIGHT;
obj6 = { position: "relative", gap: conjureNativeChatLayout.BLOCK_GAP };
rect1 = { left: ConjureNativeStatusLine.MESSAGE_EDGE_INSET - ConjureNativeStatusLine.MESSAGE_CONTENT_INSET, top: 0 };
obj7 = { top: ConjureRepliedMessage.REPLY_PREVIEW_HEIGHT + conjureNativeChatLayout.BLOCK_GAP };
obj8 = { marginBottom: -nativeDefault.space.PX_4 };
obj9 = { marginLeft: -conjureNativeChatLayout.RAIL_INDENT };
let closure_10 = createStyles(obj);
const memoResult = react.memo(function ConjureMessageRow(projectId) {
  let StopIcon;
  let Text2;
  let appBuildRequestDismissed;
  let canSend;
  let checklistExpanded;
  let checklistSuperseded;
  let clarificationDismissed;
  let clarificationLive;
  let closure_11;
  let first;
  let fn;
  let fn2;
  let fn3;
  let fn4;
  let intl;
  let intl2;
  let isNewest;
  let items11;
  let items13;
  let obj15;
  let obj17;
  let obj19;
  let obj20;
  let obj21;
  let obj27;
  let obj33;
  let obj6;
  let obj8;
  let onAnswerClarification;
  let onApprovePlan;
  let onCardInputFocusChange;
  let onPickIdea;
  let onRestoreVersion;
  let onToggleChecklist;
  let planExpanded;
  let planVersion;
  let replyKey;
  let result;
  let secretRequestStatus;
  let showsClosingMessage;
  let tmp11Result19;
  let tmp11Result20;
  let tmp18Result7;
  let tmp2;
  let tmp23;
  projectId = projectId.projectId;
  const message = projectId.message;
  const groupStart = projectId.groupStart;
  ({ isNewest, checklistSuperseded } = projectId);
  ({ secretRequestStatus, onToggleChecklist } = projectId);
  const planSuperseded = projectId.planSuperseded;
  const onTogglePlan = projectId.onTogglePlan;
  const replies = projectId.replies;
  const onJumpToReplied = projectId.onJumpToReplied;
  const onReply = projectId.onReply;
  let flag = projectId.isReplyTarget;
  ({ first, checklistExpanded, planVersion, planExpanded } = projectId);
  if (flag === undefined) {
    flag = false;
  }
  ({ onDismissClarification: closure_10, onCardInputFocusChange, canSend, onDismissAppBuildRequest: closure_11, onRestoreVersion } = projectId);
  let memo;
  let memo1;
  let trimmed;
  let user_id;
  let stateFromStores;
  let memo5;
  let closure_20;
  let result1;
  let restoreProposal;
  let clarification;
  let appBuildRequest;
  replyKey = undefined;
  let c26;
  let index;
  let closure_28;
  let open;
  function attribution(direct) {
    let fn;
    let obj5;
    let avatarSpokenReplying = null != direct;
    let tmp4Result = null;
    const tmp = onJumpToReplied;
    const tmp2 = onReply;
    if (avatarSpokenReplying) {
      const obj = { replied: direct, onJump: fn };
      fn = undefined;
      const tmp4 = replies;
      const tmp7 = message(groupStart[8]);
      if (null != onJumpToReplied) {
        fn = () => onJumpToReplied(direct.id);
      }
      tmp4Result = tmp4(tmp7, obj);
    }
    const items = [tmp4Result, , ];
    const items1 = [, , ];
    ({ avatar: arr2[0], avatarSpoken: arr2[1] } = spoken);
    if (avatarSpokenReplying) {
      avatarSpokenReplying = tmp11.avatarSpokenReplying;
    }
    const obj2 = { children: items };
    items1[2] = avatarSpokenReplying;
    const obj3 = { style: items1, children: replies(projectId(groupStart[24]).ConjureAvatar, {}) };
    items[1] = replies(planSuperseded, obj3);
    const obj4 = { style: spoken.header, children: replies(projectId(groupStart[24]).ConjureHeader, obj5) };
    obj5 = { at: message.created_at };
    items[2] = replies(planSuperseded, obj4);
    return tmp(tmp2, obj2);
  }
  ({ onApprovePlan, onPickIdea, onAnswerClarification, clarificationLive, clarificationDismissed, appBuildRequestDismissed } = projectId);
  let tmp = closure_10();
  const spoken = tmp;
  if (isNewest) {
    tmp2 = onCardInputFocusChange;
  }
  let obj = checklistSuperseded;
  let items = [message];
  memo = checklistSuperseded.useMemo(() => {
    let obj2;
    const obj = { turnActive: !obj2.turnSettled(message) };
    const buildTimelineTree = ConjureTimelineTree.buildTimelineTree;
    const steps = message.steps;
    ConjureTimelineTree;
    obj2 = conjureChatTurns;
    return buildTimelineTree(steps, obj);
  }, items);
  let items1 = [message];
  memo1 = checklistSuperseded.useMemo(() => {
    let obj2;
    const obj = { turnActive: !obj2.turnSettled(message) };
    const turnSegments = ConjureTimelineTree.turnSegments;
    const steps = message.steps;
    ConjureTimelineTree;
    obj2 = conjureChatTurns;
    return turnSegments(steps, obj);
  }, items1);
  const items2 = [message];
  const memo2 = checklistSuperseded.useMemo(() => {
    const obj = ConjureTimelineTree;
    return obj.latestTodos(message.steps);
  }, items2);
  const items3 = [memo];
  const items4 = [onToggleChecklist, message.render_id, checklistSuperseded];
  const memo3 = checklistSuperseded.useMemo(() => {
    const obj = ConjureTodoAgents;
    return obj.runningTodoAgents(memo.tasks);
  }, items3);
  const items5 = [onTogglePlan, message.render_id, planSuperseded];
  const callback = checklistSuperseded.useCallback(() => onToggleChecklist(message.render_id, checklistSuperseded), items4);
  const items6 = [message.content];
  const callback1 = checklistSuperseded.useCallback(() => onTogglePlan(message.render_id, planSuperseded), items5);
  const memo4 = checklistSuperseded.useMemo(() => {
    const obj = ConjureDesignFeedback;
    return obj.parseConjureDesignRemark(message.content);
  }, items6);
  let body;
  if (memo4 != null) {
    body = memo4.body;
  }
  if (body == null) {
    body = message.content;
  }
  trimmed = body.trim();
  let tmp11 = projectId;
  const tmp12 = groupStart;
  let obj2 = projectId(groupStart[13]);
  const conjureMentionNames = obj2.useConjureMentionNames(trimmed);
  if ("user" === message.role) {
    const tmp11Result = tmp11(tmp12[14]);
    result = tmp11Result.withoutInlineFileMentions(message.attachments, message.content);
  } else {
    result = message.attachments;
  }
  let tmp14 = null;
  if (null != result) {
    tmp14 = null;
    if (result.length > 0) {
      tmp14 = result;
    }
  }
  const items7 = [tmp.row, groupStart && !first && tmp.rowGroupStart, ];
  if (flag) {
    flag = tmp.rowReplying;
  }
  items7[2] = flag;
  user_id = undefined;
  if ("user" === message.role) {
    user_id = message.user_id;
  }
  const items8 = [onTogglePlan];
  const tmp11Result11 = tmp11(tmp12[15]);
  stateFromStores = tmp11Result11.useStateFromStores(items8, () => {
    const currentUser = onTogglePlan.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items9 = [message, onRestoreVersion];
  memo5 = obj.useMemo(() => {
    let turnRestoreEntryResult = null;
    if (null != onRestoreVersion) {
      const obj = ConjureChatRestore;
      turnRestoreEntryResult = obj.turnRestoreEntry(message);
    }
    return turnRestoreEntryResult;
  }, items9);
  const tmp19 = message(tmp12[17])(projectId, message);
  closure_20 = tmp19;
  result1 = null != onReply;
  const tmp20 = message(tmp12[18])(projectId);
  if (result1) {
    const tmp11Result12 = tmp11(tmp12[19]);
    result1 = tmp11Result12.canReplyToConjureMessage(message);
  }
  const items10 = [trimmed, user_id, result1, onReply, projectId, message, stateFromStores, memo5, onRestoreVersion, tmp19];
  const callback2 = obj.useCallback(() => {
    let fn;
    let fn2;
    let fn3;
    let tmpResult;
    let obj = { content: trimmed, userId: user_id, onReply: fn, onQueuedAction: tmpResult.queuedMessageActionHandler(projectId, message, stateFromStores), onRestoreVersion: fn2, onViewTrace: fn3 };
    fn = undefined;
    const showConjureMessageActions = ConjureMessageActionSheet.showConjureMessageActions;
    ConjureMessageActionSheet;
    if (result1) {
      fn = () => {
        const obj = projectId(groupStart[19]);
        return onReply(obj.repliedMessageFromChatMessage(message));
      };
    }
    fn2 = undefined;
    tmpResult = conjureQueuedMessage;
    if (null != memo5) {
      if (null != onRestoreVersion) {
        fn2 = () => {
          const obj = projectId(groupStart[22]);
          const obj2 = {
            onConfirm() {
              return closure_1_12(closure_1_19);
            }
          };
          return obj.confirmRestoreVersion(obj2);
        };
      }
    }
    fn3 = undefined;
    if (null != closure_20) {
      fn3 = () => {
        const obj = projectId(groupStart[23]);
        return obj.requestConjureTrace(closure_1_0, closure_1_20);
      };
    }
    return showConjureMessageActions(obj);
  }, items10);
  if (!result1) {
    if ("" === trimmed) {
      if (null == user_id) {
        if ("user" === message.role) {
          let tmp115Result;
          let tmp117;
          let tmp109Result;
          if ("" === trimmed) {
            if (null == memo4) {
              if (null == tmp14) {
                return null;
              }
            }
          }
          let direct1;
          if (replies != null) {
            direct1 = replies.direct;
          }
          let obj3 = { style: items7, onLongPress: tmp23, accessible: false, children: items11 };
          let tmp112Result = null;
          const tmp110 = onToggleChecklist;
          if (null != direct1) {
            let obj4 = { replied: direct1, onJump: fn4 };
            fn4 = undefined;
            const tmp112 = replies;
            const tmp18Result = message(tmp12[8]);
            if (null != onJumpToReplied) {
              fn4 = () => onJumpToReplied(direct.id);
            }
            tmp112Result = tmp112(tmp18Result, obj4);
          }
          items11 = [tmp112Result, , , , , ];
          if (groupStart) {
            const items12 = [tmp.avatar, ];
            let avatarUserReplying = tmp108;
            const tmp116 = planSuperseded;
            if (null != direct1) {
              avatarUserReplying = tmp.avatarUserReplying;
            }
            let obj5 = { style: items12, children: replies(tmp11(tmp12[24]).ConjureUserAvatar, obj6) };
            items12[1] = avatarUserReplying;
            obj6 = { userId: message.user_id };
            tmp115Result = tmp115(tmp116, obj5);
          } else {
            tmp115Result = null;
          }
          items11[1] = tmp115Result;
          if (groupStart) {
            const obj7 = { style: tmp.header, children: replies(tmp11(tmp12[24]).ConjureUserHeader, obj8) };
            obj8 = { userId: null, at: null };
            ({ user_id: obj51.userId, created_at: obj51.at } = message);
            tmp117 = replies(planSuperseded, obj7);
          } else {
            tmp117 = null;
          }
          items11[2] = tmp117;
          if ("" !== trimmed) {
            let combined;
            const Text3 = tmp11(tmp12[25]).Text;
            if (!groupStart) {
              const intl3 = tmp11(tmp12[26]).intl;
              const _HermesInternal = HermesInternal;
              combined = "" + intl3.string(tmp11(tmp12[26]).t.KD6OJJ) + ": " + conjureMentionNames;
            }
            let tmp124 = null;
            const obj9 = { variant: "body-md/normal", color: "text-default", accessibilityLabel: combined, children: items13 };
            if (null != memo4) {
              const obj10 = { label: memo4.label, variant: "body-md/medium" };
              tmp124 = replies(tmp18(tmp12[27]), obj10);
            }
            items13 = [tmp124, , ];
            let str9 = null;
            if (null != memo4) {
              str9 = null;
              if ("" !== trimmed) {
                str9 = " ";
              }
            }
            items13[1] = str9;
            const obj11 = { text: trimmed, variant: "body-md/normal" };
            items13[2] = replies(message(tmp12[28]), obj11);
            tmp109Result = tmp109(Text3, obj9);
          } else {
            tmp109Result = null;
          }
          items11[3] = tmp109Result;
          let tmp127 = null;
          if (null != tmp14) {
            const obj12 = { projectId, attachments: tmp14 };
            tmp127 = replies(tmp18(tmp12[29]), obj12);
          }
          items11[4] = tmp127;
          let tmp129 = null;
          if (null != message.agentReaction) {
            const obj13 = { reaction: message.agentReaction };
            tmp129 = replies(tmp18(tmp12[30]), obj13);
          }
          items11[5] = tmp129;
          return onJumpToReplied(tmp110, obj3);
        } else {
          if ("project_event" === message.kind) {
            if (null != message.projectEvent) {
              const obj14 = { style: items7, children: replies(message(tmp12[31]), obj15) };
              obj15 = { projectId, askId: null, event: null, canSend, onInputFocusChange: tmp2 };
              ({ id: obj45.askId, projectEvent: obj45.event } = message);
              return replies(planSuperseded, obj14);
            }
          }
          if ("publish_notice" === message.kind) {
            if (null != message.publishNotice) {
              const obj16 = { style: items7, children: replies(message(tmp12[32]), obj17) };
              obj17 = { projectId, notice: message.publishNotice };
              return replies(planSuperseded, obj16);
            }
          }
          if (true === message.interrupted) {
            const obj18 = { style: items7, children: replies(planSuperseded, obj19) };
            obj19 = { style: tmp.activityBox, children: replies(tmp18Result7, obj20) };
            obj20 = { line: intl2.string(message(tmp12[33]).oOmBdX), live: false, settled: true, inGutter: true, glyph: replies(StopIcon, obj21) };
            tmp18Result7 = message(tmp12[5]);
            intl2 = tmp11(tmp12[26]).intl;
            obj21 = { size: "refresh_sm", color: message(tmp12[7]).colors.TEXT_MUTED };
            StopIcon = tmp11(tmp12[34]).StopIcon;
            return replies(planSuperseded, obj18);
          } else {
            let provisionalTodo;
            let direct;
            let tmp52Result;
            let proposal;
            if ("proposal" === message.kind) {
              proposal = message.proposal;
            }
            const tmp11Result13 = tmp11(tmp12[10]);
            const turnSettledResult = tmp11Result13.turnSettled(message);
            let ideas = null;
            if (turnSettledResult) {
              ideas = null;
              if (null != message.ideas) {
                ideas = null;
                if (message.ideas.length > 0) {
                  ideas = message.ideas;
                }
              }
            }
            let tmp27 = null;
            if (turnSettledResult) {
              let publishCta = message.publishCta;
              if (publishCta == null) {
                publishCta = null;
              }
              tmp27 = publishCta;
            }
            let tmp29 = null;
            if (turnSettledResult) {
              let secretRequest = message.secretRequest;
              if (secretRequest == null) {
                secretRequest = null;
              }
              tmp29 = secretRequest;
            }
            if ("open" === secretRequestStatus) {
              const tmp11Result14 = tmp11(tmp12[35]);
              tmp11Result14.activeAwaitingUser(message, isNewest);
            }
            let tmp33 = null;
            if (turnSettledResult) {
              tmp33 = null;
              if (tmp20) {
                let settingsRequest = message.settingsRequest;
                if (settingsRequest == null) {
                  settingsRequest = null;
                }
                tmp33 = settingsRequest;
              }
            }
            restoreProposal = message.restoreProposal;
            if (restoreProposal == null) {
              restoreProposal = null;
            }
            let prop = message.publishScheduleProposal;
            if (prop == null) {
              prop = null;
            }
            let tmp37 = null;
            if (turnSettledResult) {
              let serverChange = message.serverChange;
              if (serverChange == null) {
                serverChange = null;
              }
              tmp37 = serverChange;
            }
            let tmp39 = null;
            if (turnSettledResult) {
              let discordAccessRequest = message.discordAccessRequest;
              if (discordAccessRequest == null) {
                discordAccessRequest = null;
              }
              tmp39 = discordAccessRequest;
            }
            clarification = null;
            if (clarificationLive) {
              clarification = null;
              if (!clarificationDismissed) {
                clarification = null;
                if (null != message.clarification) {
                  clarification = message.clarification;
                }
              }
            }
            let tmp42 = null;
            if (isNewest) {
              tmp42 = null;
              if (turnSettledResult) {
                tmp42 = null;
                if (!appBuildRequestDismissed) {
                  appBuildRequest = message.appBuildRequest;
                  if (appBuildRequest == null) {
                    appBuildRequest = null;
                  }
                  tmp42 = appBuildRequest;
                }
              }
            }
            appBuildRequest = tmp42;
            let items16 = memo2;
            if (memo2 == null) {
              let todos = null;
              if (null != message.todos) {
                todos = null;
                if (message.todos.length > 0) {
                  todos = message.todos;
                }
              }
              items16 = todos;
            }
            if (null == items16) {
              if (null != message.provisionalTodo) {
                if ("" !== message.provisionalTodo) {
                  provisionalTodo = message.provisionalTodo;
                }
              }
            }
            const obj22 = { steps: message.steps, content: trimmed, hasProposal: null != proposal, hasLiveClarification: null != clarification, hasAttachments: null != tmp14 };
            const tmp11Result15 = tmp11(tmp12[36]);
            const turnPresentation = tmp11Result15.resolveTurnPresentation(obj22);
            ({ showsClosingMessage, replyKey } = turnPresentation);
            let tmp46 = memo.steps.length > 0;
            const closingContent = turnPresentation.closingContent;
            if (!tmp46) {
              tmp46 = memo.tasks.length > 0;
            }
            if (!tmp46) {
              if (0 === turnPresentation.streamed.length) {
                if ("" === trimmed) {
                  if (null == proposal) {
                    if (null == ideas) {
                      if (null == items16) {
                        if (null == provisionalTodo) {
                          if (null == tmp29) {
                            if (null == tmp33) {
                              if (null == tmp14) {
                                if (null == clarification) {
                                  if (null == restoreProposal) {
                                    if (null == prop) {
                                      if (null == tmp37) {
                                        if (null == tmp39) {
                                          if (null == tmp42) {
                                            if (null == tmp27) {
                                              return null;
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            const tmp11Result16 = tmp11(tmp12[36]);
            const turnLeadsWithStretchResult = tmp11Result16.turnLeadsWithStretch(tmp46, turnPresentation);
            c26 = turnLeadsWithStretchResult;
            const found = memo1.filter((hasWork) => hasWork.hasWork);
            const atResult = found.at(-1);
            index = undefined;
            if (atResult != null) {
              index = atResult.index;
            }
            const tmp11Result17 = tmp11(tmp12[10]);
            const tmp50 = !tmp11Result17.turnSettled(message);
            closure_28 = tmp50;
            const obj23 = { turnActive: tmp50 };
            const tmp11Result18 = tmp11(tmp12[9]);
            open = tmp11Result18.turnLifecycle(memo1, obj23).open;
            if (null != replyKey) {
              let value;
              if (replies != null) {
                let prose = replies.prose;
                if (prose != null) {
                  value = prose.get(replyKey);
                }
              }
              direct = value;
            } else if (replies != null) {
              direct = replies.direct;
            }
            const obj24 = { style: items7, onLongPress: tmp23, accessible: false, children: null };
            let tmp54 = null;
            const tmp53 = onToggleChecklist;
            if (turnLeadsWithStretchResult) {
              tmp54 = null;
              if (groupStart) {
                const first1 = memo1[0];
                let prose1;
                if (first1 != null) {
                  prose1 = first1.prose;
                }
                if (null == prose1) {
                  const obj25 = { style: tmp.spoken, children: attribution() };
                  tmp54 = replies(planSuperseded, obj25);
                } else {
                  tmp54 = null;
                }
              }
            }
            const items14 = [
              tmp54,
              memo1.map((key, index) => {
                          let obj3;
                          let tmp11;
                          let tmp23;
                          let value;
                          if (replies != null) {
                            const prose = replies.prose;
                            if (prose != null) {
                              value = prose.get(key.key);
                            }
                          }
                          let tmp2Result = null;
                          const Fragment = react.Fragment;
                          if (null != key.prose) {
                            tmp2Result = null;
                            if (key.prose.key !== replyKey) {
                              const obj2 = { style: spoken.spoken, children: null };
                              if (0 !== index) {
                                let tmp6 = null;
                                const items = [tmp6, ];
                                const obj = { source: key.prose.content, streaming: tmp11 };
                                tmp11 = closure_28;
                                const ConjureRevealedMarkdown = ConjureNativeMarkdown.ConjureRevealedMarkdown;
                                const tmp8 = metroImportDefault;
                                if (closure_28) {
                                  tmp11 = index === memo1.length - 1;
                                }
                                if (tmp11) {
                                  tmp11 = !key.hasWork;
                                }
                                items[1] = tmp8(ConjureRevealedMarkdown, obj);
                                obj2.children = items;
                                tmp2Result = tmp2(tmp26, obj2);
                              }
                              tmp6 = attribution(value);
                            }
                          }
                          const children = [tmp2Result, ];
                          let tmp14Result = null;
                          if (key.hasWork) {
                            const obj4 = { projectId, tree: obj3.stretchOf(memo, key.index, key.index === index), turnActive: key.index === open, besideAvatar: tmp23 };
                            const tmp17 = ConjureActivityBoxDefault;
                            tmp23 = c26 && groupStart;
                            obj3 = ConjureActivityBox;
                            const tmp14 = metroImportDefault;
                            if (tmp23) {
                              tmp23 = 0 === index;
                            }
                            if (tmp23) {
                              tmp23 = null == key.prose || key.prose.key === replyKey;
                              const tmp24 = null == key.prose || key.prose.key === replyKey;
                            }
                            tmp14Result = tmp14(tmp17, obj4);
                          }
                          children[1] = tmp14Result;
                          return metroImportAll(Fragment, { children }, key.key);
                        }),
  ,

            ];
            if (!showsClosingMessage) {
              if (null == proposal) {
                if (null == clarification) {
                  if (null == restoreProposal) {
                    if (null == prop) {
                      if (null == tmp37) {
                        if (null == tmp39) {
                          if (null == tmp42) {
                            if (null == ideas) {
                              if (null == tmp29) {
                                if (null == tmp33) {
                                  if (null == tmp14) {
                                    if (null == items16) {
                                      if (null == provisionalTodo) {
                                        tmp52Result = null;
                                      }
                                      items14[2] = tmp52Result;
                                      let tmp97 = null;
                                      if (null != tmp31) {
                                        const obj26 = { style: tmp.spoken, children: replies(Text2, obj27) };
                                        obj27 = { variant: "body-xs/normal", color: "text-muted", children: intl.string(message(tmp12[33]).YR8A2v) };
                                        Text2 = tmp11(tmp12[25]).Text;
                                        intl = tmp11(tmp12[26]).intl;
                                        tmp97 = replies(planSuperseded, obj26);
                                      }
                                      items14[3] = tmp97;
                                      obj24.children = items14;
                                      return onJumpToReplied(tmp53, obj24);
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            const obj28 = { style: tmp.spoken, children: null };
            if (!groupStart) {
              let tmp69Result;
              let attributionResult = null;
              const items15 = [attributionResult, , , , , , , , , , , , , , , ];
              let tmp62 = null;
              if (showsClosingMessage) {
                const obj29 = { source: closingContent };
                tmp62 = replies(tmp18(tmp12[37]), obj29);
              }
              items15[1] = tmp62;
              let tmp64 = null;
              if ("side_reply" === message.kind) {
                tmp64 = null;
                if (null == message.in_reply_to) {
                  const obj30 = { variant: "body-xs/normal", color: "text-muted", children: tmp11Result19.midTurnCaption(message.acknowledges) };
                  const Text = tmp11(tmp12[25]).Text;
                  tmp11Result19 = tmp11(tmp12[39]);
                  tmp64 = replies(Text, obj30);
                }
              }
              items15[2] = tmp64;
              let tmp66 = null;
              if (null != tmp14) {
                const obj31 = { projectId, attachments: tmp14 };
                tmp66 = replies(tmp18(tmp12[29]), obj31);
              }
              items15[3] = tmp66;
              if (null != items16) {
                const tmp18Result8 = message(tmp12[40]);
                const tmp18Result9 = message(tmp12[41]);
                if (items16 == null) {
                  items16 = [];
                }
                const obj32 = { children: replies(tmp18Result9, obj33) };
                obj33 = { todos: items16, provisional: provisionalTodo, agents: memo3, live: tmp11Result20.checklistLive(message), superseded: checklistSuperseded, expanded: checklistExpanded, onToggleExpanded: callback };
                tmp11Result20 = tmp11(tmp12[42]);
                tmp69Result = tmp69(tmp18Result8, obj32);
              } else {
                tmp69Result = null;
              }
              items15[4] = tmp69Result;
              let tmp72 = null;
              if (null != proposal) {
                const obj34 = { projectId, proposal, version: planVersion, superseded: planSuperseded, expanded: planExpanded, onToggleExpanded: callback1, onApprove: onApprovePlan };
                tmp72 = replies(tmp18(tmp12[43]), obj34);
              }
              items15[5] = tmp72;
              let tmp74 = null;
              if (null != clarification) {
                const obj35 = {
                  projectId,
                  clarification,
                  onSubmit: onAnswerClarification,
                  onDismiss() {
                                  return closure_10(clarification.id);
                                },
                  onInputFocusChange: onCardInputFocusChange
                };
                tmp74 = replies(tmp18(tmp12[44]), obj35);
              }
              items15[6] = tmp74;
              let tmp76 = null;
              if (null != tmp42) {
                const obj36 = {
                  projectId,
                  request: tmp42,
                  canSend,
                  onDismiss() {
                                  return closure_11(appBuildRequest.id);
                                },
                  onInputFocusChange: onCardInputFocusChange
                };
                tmp76 = replies(tmp18(tmp12[45]), obj36);
              }
              items15[7] = tmp76;
              let tmp78 = null;
              if (null != tmp29) {
                const obj37 = { projectId, kind: "keys", cardId: message.render_id, request: tmp29, status: secretRequestStatus, awaiting: tmp31 };
                tmp78 = replies(tmp18(tmp12[46]), obj37);
              }
              items15[8] = tmp78;
              let tmp80 = null;
              if (null != tmp33) {
                const obj38 = { projectId, kind: "settings", request: tmp33, askId: message.id, onInputFocusChange: tmp2 };
                tmp80 = replies(tmp18(tmp12[46]), obj38);
              }
              items15[9] = tmp80;
              let tmp82 = null;
              if (null != tmp27) {
                const obj39 = { projectId, cta: tmp27 };
                tmp82 = replies(tmp18(tmp12[47]), obj39);
              }
              items15[10] = tmp82;
              let tmp84 = null;
              if (null != ideas) {
                const obj40 = { ideas, onPick: onPickIdea };
                tmp84 = replies(tmp18(tmp12[48]), obj40);
              }
              items15[11] = tmp84;
              let tmp87Result = null;
              if (null != restoreProposal) {
                const obj41 = { proposal: restoreProposal, onRestore: fn };
                fn = undefined;
                const tmp18Result10 = message(tmp12[49]);
                const tmp87 = replies;
                if (isNewest) {
                  if (null != onRestoreVersion) {
                    fn = () => {
                      let obj = ConjureVersionRestoreConfirm;
                      const obj2 = {
                        onConfirm() {
                          const obj = projectId(groupStart[16]);
                          return onRestoreVersion(obj.proposalRestoreEntry(restoreProposal));
                        }
                      };
                      return obj.confirmRestoreVersion(obj2);
                    };
                  }
                }
                tmp87Result = tmp87(tmp18Result10, obj41);
              }
              items15[12] = tmp87Result;
              let tmp89 = null;
              if (null != prop) {
                const obj42 = { projectId, proposal: prop, current: isNewest };
                tmp89 = replies(tmp18(tmp12[50]), obj42);
              }
              items15[13] = tmp89;
              let tmp92Result = null;
              if (null != tmp37) {
                const obj43 = { projectId, change: tmp37, current: isNewest, onReply: fn2 };
                fn2 = undefined;
                const tmp18Result11 = message(tmp12[51]);
                const tmp92 = replies;
                if (canSend) {
                  fn2 = (implementation_prompt) => {
                    const obj = conjureAttachmentDrafts;
                    return obj.sendConjureCardReply(projectId, implementation_prompt);
                  };
                }
                tmp92Result = tmp92(tmp18Result11, obj43);
              }
              items15[14] = tmp92Result;
              let tmp95Result = null;
              if (null != tmp39) {
                const obj44 = { projectId, request: tmp39, current: isNewest, onReply: fn3 };
                fn3 = undefined;
                const tmp18Result12 = message(tmp12[53]);
                const tmp95 = replies;
                if (canSend) {
                  fn3 = (implementation_prompt) => {
                    const obj = conjureAttachmentDrafts;
                    return obj.sendConjureCardReply(projectId, implementation_prompt);
                  };
                }
                tmp95Result = tmp95(tmp18Result12, obj44);
              }
              items15[15] = tmp95Result;
              obj28.children = items15;
              tmp52Result = tmp52(tmp60, obj28);
            }
            attributionResult = attribution(direct);
          }
        }
      }
    }
  }
  tmp23 = callback2;
});
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default memoResult;
