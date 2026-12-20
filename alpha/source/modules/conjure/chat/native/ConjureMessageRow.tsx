// Module ID: 19536
// Function ID: 19537
// Name: ConjureMessageRow
// Dependencies: [19, 17, 1391, 21, 5299, 19530, 19537, 575, 19538, 19475, 7878, 19507, 19445, 19459, 11017, 504, 19546, 19547, 19548, 19508, 19541, 19484, 11110, 19373, 19539, 5827, 1114, 19545, 19549, 19550, 19551, 19552, 19562, 4434, 19477, 19565, 19566, 11125, 19567, 19616, 10999, 19617, 19488, 19619, 19651, 19665, 19557, 19667, 19668, 19669, 19670, 19672, 19497, 19678, 2]

// Module 19536 (ConjureMessageRow)
import nativeDefault from "native" /* 575 */;
import conjureChatTurns from "conjureChatTurns" /* 7878 */;
import ConjureVersionRestoreConfirm from "ConjureVersionRestoreConfirm" /* 11110 */;
import ConjureNativeMarkdown from "ConjureNativeMarkdown" /* 11125 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 19445 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19475 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19497 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19507 */;
import ConjureNativeStatusLine from "ConjureNativeStatusLine" /* 19530 */;
import conjureNativeChatLayout from "conjureNativeChatLayout" /* 19537 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19538 */;
import ConjureMessageActionSheet from "ConjureMessageActionSheet" /* 19541 */;
import ConjureChatRestore from "ConjureChatRestore" /* 19546 */;
import ConjureActivityBox from "ConjureActivityBox" /* 19567 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1391 */;
import Fragment_mod from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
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
const conjureQueuedMessage = tmp(19484);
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
  let c25;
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
  let intl;
  let intl2;
  let isNewest;
  let items12;
  let items14;
  let items18;
  let obj15;
  let obj17;
  let obj19;
  let obj20;
  let obj21;
  let obj28;
  let obj32;
  let obj38;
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
  let result;
  let secretRequestStatus;
  let showsClosingMessage;
  let tmp12Result19;
  let tmp12Result20;
  let tmp19Result8;
  let tmp2;
  let tmp57;
  let tmp99;
  projectId = projectId.projectId;
  const message = projectId.message;
  const groupStart = projectId.groupStart;
  ({ isNewest, checklistSuperseded } = projectId);
  ({ secretRequestStatus, onToggleChecklist } = projectId);
  const planSuperseded = projectId.planSuperseded;
  const onTogglePlan = projectId.onTogglePlan;
  const replied = projectId.replied;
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
  c25 = undefined;
  let c26;
  let index;
  let closure_28;
  let open;
  ({ onApprovePlan, onPickIdea, onAnswerClarification, clarificationLive, clarificationDismissed, appBuildRequestDismissed } = projectId);
  let tmp = closure_10();
  const spoken = tmp;
  if (isNewest) {
    tmp2 = onCardInputFocusChange;
  }
  let obj = checklistSuperseded;
  const items = [message];
  memo = checklistSuperseded.useMemo(() => {
    let obj2;
    const obj = { turnActive: !obj2.turnSettled(message) };
    const buildTimelineTree = ConjureTimelineTree.buildTimelineTree;
    const steps = message.steps;
    ConjureTimelineTree;
    obj2 = conjureChatTurns;
    return buildTimelineTree(steps, obj);
  }, items);
  const items1 = [message];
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
  const items6 = [onJumpToReplied, replied];
  const callback1 = checklistSuperseded.useCallback(() => onTogglePlan(message.render_id, planSuperseded), items5);
  const callback2 = checklistSuperseded.useCallback(() => {
    if (null != replied) {
      if (onJumpToReplied != null) {
        tmp2(tmp.id);
      }
    }
  }, items6);
  const items7 = [message.content];
  const memo4 = checklistSuperseded.useMemo(() => {
    const obj = ConjureDesignFeedback;
    return obj.parseConjureDesignRemark(message.content);
  }, items7);
  let body;
  if (memo4 != null) {
    body = memo4.body;
  }
  if (body == null) {
    body = message.content;
  }
  trimmed = body.trim();
  const tmp13 = groupStart;
  let obj2 = projectId(groupStart[13]);
  const conjureMentionNames = obj2.useConjureMentionNames(trimmed);
  if ("user" === message.role) {
    const tmp12Result = projectId(tmp13[14]);
    result = tmp12Result.withoutInlineFileMentions(message.attachments, message.content);
  } else {
    result = message.attachments;
  }
  let tmp15 = null;
  if (null != result) {
    tmp15 = null;
    if (result.length > 0) {
      tmp15 = result;
    }
  }
  const items8 = [tmp.row, groupStart && !first && tmp.rowGroupStart, ];
  if (flag) {
    flag = tmp.rowReplying;
  }
  items8[2] = flag;
  user_id = undefined;
  if ("user" === message.role) {
    user_id = message.user_id;
  }
  const items9 = [onTogglePlan];
  const tmp12Result11 = projectId(tmp13[15]);
  stateFromStores = tmp12Result11.useStateFromStores(items9, () => {
    const currentUser = onTogglePlan.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const items10 = [message, onRestoreVersion];
  memo5 = obj.useMemo(() => {
    let turnRestoreEntryResult = null;
    if (null != onRestoreVersion) {
      const obj = ConjureChatRestore;
      turnRestoreEntryResult = obj.turnRestoreEntry(message);
    }
    return turnRestoreEntryResult;
  }, items10);
  const tmp19 = message;
  let tmp20 = message(tmp13[17])(projectId, message);
  closure_20 = tmp20;
  result1 = null != onReply;
  const tmp21 = message(tmp13[18])(projectId);
  if (result1) {
    const tmp12Result12 = projectId(tmp13[19]);
    result1 = tmp12Result12.canReplyToConjureMessage(message);
  }
  const items11 = [trimmed, user_id, result1, onReply, projectId, message, stateFromStores, memo5, onRestoreVersion, tmp20];
  const callback3 = obj.useCallback(() => {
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
  }, items11);
  if (!result1) {
    if ("" === trimmed) {
      if (null == user_id) {
        if ("user" === message.role) {
          let tmp101Result;
          let tmp103;
          let tmp94Result;
          if ("" === trimmed) {
            if (null == memo4) {
              if (null == tmp15) {
                return null;
              }
            }
          }
          let obj3 = { style: items8, onLongPress: tmp24, accessible: false, children: items12 };
          let tmp97Result = null;
          const tmp95 = onToggleChecklist;
          if (null != replied) {
            let obj4 = { replied, onJump: tmp99 };
            tmp99 = undefined;
            let tmp19Result = tmp19(tmp13[8]);
            const tmp97 = replied;
            if (null != onJumpToReplied) {
              tmp99 = callback2;
            }
            tmp97Result = tmp97(tmp19Result, obj4);
          }
          items12 = [tmp97Result, , , , , ];
          if (groupStart) {
            const items13 = [tmp.avatar, ];
            let avatarUserReplying = tmp93;
            const tmp102 = planSuperseded;
            if (null != replied) {
              avatarUserReplying = tmp.avatarUserReplying;
            }
            items13[1] = avatarUserReplying;
            const obj5 = { style: items13, children: replied(projectId(tmp13[24]).ConjureUserAvatar, obj6) };
            obj6 = { userId: message.user_id };
            tmp101Result = tmp101(tmp102, obj5);
          } else {
            tmp101Result = null;
          }
          items12[1] = tmp101Result;
          if (groupStart) {
            const obj7 = { style: tmp.header, children: replied(projectId(tmp13[24]).ConjureUserHeader, obj8) };
            obj8 = { userId: null, at: null };
            ({ user_id: obj56.userId, created_at: obj56.at } = message);
            tmp103 = replied(planSuperseded, obj7);
          } else {
            tmp103 = null;
          }
          items12[2] = tmp103;
          if ("" !== trimmed) {
            let combined;
            const Text3 = tmp12(tmp13[25]).Text;
            if (!groupStart) {
              const intl3 = tmp12(tmp13[26]).intl;
              const _HermesInternal = HermesInternal;
              combined = "" + intl3.string(tmp12(tmp13[26]).t.KD6OJJ) + ": " + conjureMentionNames;
            }
            let tmp110 = null;
            const obj9 = { variant: "body-md/normal", color: "text-default", accessibilityLabel: combined, children: items14 };
            if (null != memo4) {
              const obj10 = { label: memo4.label, variant: "body-md/medium" };
              tmp110 = replied(tmp19(tmp13[27]), obj10);
            }
            items14 = [tmp110, , ];
            let str9 = null;
            if (null != memo4) {
              str9 = null;
              if ("" !== trimmed) {
                str9 = " ";
              }
            }
            items14[1] = str9;
            const obj11 = { text: trimmed, variant: "body-md/normal" };
            items14[2] = replied(tmp19(tmp13[28]), obj11);
            tmp94Result = tmp94(Text3, obj9);
          } else {
            tmp94Result = null;
          }
          items12[3] = tmp94Result;
          let tmp113 = null;
          if (null != tmp15) {
            const obj12 = { projectId, attachments: tmp15 };
            tmp113 = replied(tmp19(tmp13[29]), obj12);
          }
          items12[4] = tmp113;
          let tmp115 = null;
          if (null != message.agentReaction) {
            const obj13 = { reaction: message.agentReaction };
            tmp115 = replied(tmp19(tmp13[30]), obj13);
          }
          items12[5] = tmp115;
          return onJumpToReplied(tmp95, obj3);
        } else {
          if ("project_event" === message.kind) {
            if (null != message.projectEvent) {
              const obj14 = { style: items8, children: replied(tmp19(tmp13[31]), obj15) };
              obj15 = { projectId, askId: null, event: null, onInputFocusChange: tmp2 };
              ({ id: obj50.askId, projectEvent: obj50.event } = message);
              return replied(planSuperseded, obj14);
            }
          }
          if ("publish_notice" === message.kind) {
            if (null != message.publishNotice) {
              const obj16 = { style: items8, children: replied(tmp19(tmp13[32]), obj17) };
              obj17 = { projectId, notice: message.publishNotice };
              return replied(planSuperseded, obj16);
            }
          }
          if (true === message.interrupted) {
            const obj18 = { style: items8, children: replied(planSuperseded, obj19) };
            obj19 = { style: tmp.activityBox, children: replied(tmp19Result8, obj20) };
            obj20 = { line: intl2.string(tmp19(tmp13[33]).oOmBdX), live: false, settled: true, inGutter: true, glyph: replied(StopIcon, obj21) };
            tmp19Result8 = tmp19(tmp13[5]);
            intl2 = tmp12(tmp13[26]).intl;
            obj21 = { size: "refresh_sm", color: tmp19(tmp13[7]).colors.TEXT_MUTED };
            StopIcon = tmp12(tmp13[34]).StopIcon;
            return replied(planSuperseded, obj18);
          } else {
            let provisionalTodo;
            let tmp58Result21;
            let proposal;
            if ("proposal" === message.kind) {
              proposal = message.proposal;
            }
            const tmp12Result13 = projectId(tmp13[10]);
            const turnSettledResult = tmp12Result13.turnSettled(message);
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
            let tmp28 = null;
            if (turnSettledResult) {
              let publishCta = message.publishCta;
              if (publishCta == null) {
                publishCta = null;
              }
              tmp28 = publishCta;
            }
            let tmp30 = null;
            if (turnSettledResult) {
              let secretRequest = message.secretRequest;
              if (secretRequest == null) {
                secretRequest = null;
              }
              tmp30 = secretRequest;
            }
            if ("open" === secretRequestStatus) {
              const tmp12Result14 = projectId(tmp13[35]);
              tmp12Result14.activeAwaitingUser(message, isNewest);
            }
            let tmp34 = null;
            if (turnSettledResult) {
              tmp34 = null;
              if (tmp21) {
                let settingsRequest = message.settingsRequest;
                if (settingsRequest == null) {
                  settingsRequest = null;
                }
                tmp34 = settingsRequest;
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
            let tmp38 = null;
            if (turnSettledResult) {
              let serverChange = message.serverChange;
              if (serverChange == null) {
                serverChange = null;
              }
              tmp38 = serverChange;
            }
            let tmp40 = null;
            if (turnSettledResult) {
              let discordAccessRequest = message.discordAccessRequest;
              if (discordAccessRequest == null) {
                discordAccessRequest = null;
              }
              tmp40 = discordAccessRequest;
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
            let tmp43 = null;
            if (isNewest) {
              tmp43 = null;
              if (turnSettledResult) {
                tmp43 = null;
                if (!appBuildRequestDismissed) {
                  appBuildRequest = message.appBuildRequest;
                  if (appBuildRequest == null) {
                    appBuildRequest = null;
                  }
                  tmp43 = appBuildRequest;
                }
              }
            }
            appBuildRequest = tmp43;
            let items19 = memo2;
            if (memo2 == null) {
              let todos = null;
              if (null != message.todos) {
                todos = null;
                if (message.todos.length > 0) {
                  todos = message.todos;
                }
              }
              items19 = todos;
            }
            if (null == items19) {
              if (null != message.provisionalTodo) {
                if ("" !== message.provisionalTodo) {
                  provisionalTodo = message.provisionalTodo;
                }
              }
            }
            const obj22 = { steps: message.steps, content: trimmed, hasProposal: null != proposal, hasLiveClarification: null != clarification, hasAttachments: null != tmp15 };
            const tmp12Result15 = projectId(tmp13[36]);
            const turnPresentation = tmp12Result15.resolveTurnPresentation(obj22);
            ({ showsClosingMessage, replyKey: c25 } = turnPresentation);
            let tmp47 = memo.steps.length > 0;
            const closingContent = turnPresentation.closingContent;
            if (!tmp47) {
              tmp47 = memo.tasks.length > 0;
            }
            if (!tmp47) {
              if (0 === turnPresentation.streamed.length) {
                if ("" === trimmed) {
                  if (null == proposal) {
                    if (null == ideas) {
                      if (null == items19) {
                        if (null == provisionalTodo) {
                          if (null == tmp30) {
                            if (null == tmp34) {
                              if (null == tmp15) {
                                if (null == clarification) {
                                  if (null == restoreProposal) {
                                    if (null == prop) {
                                      if (null == tmp38) {
                                        if (null == tmp40) {
                                          if (null == tmp43) {
                                            if (null == tmp28) {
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
            const tmp12Result16 = projectId(tmp13[36]);
            const turnLeadsWithStretchResult = tmp12Result16.turnLeadsWithStretch(tmp47, turnPresentation);
            c26 = turnLeadsWithStretchResult;
            const found = memo1.filter((hasWork) => hasWork.hasWork);
            const atResult = found.at(-1);
            index = undefined;
            if (atResult != null) {
              index = atResult.index;
            }
            const tmp12Result17 = projectId(tmp13[10]);
            const tmp51 = !tmp12Result17.turnSettled(message);
            closure_28 = tmp51;
            const obj23 = { turnActive: tmp51 };
            const tmp12Result18 = projectId(tmp13[9]);
            open = tmp12Result18.turnLifecycle(memo1, obj23).open;
            let avatarSpokenReplying = groupStart && null != replied;
            let tmp55Result = null;
            const tmp53 = onReply;
            if (avatarSpokenReplying) {
              const obj24 = { replied, onJump: tmp57 };
              tmp57 = undefined;
              const tmp19Result9 = tmp19(tmp13[8]);
              const tmp55 = replied;
              if (null != onJumpToReplied) {
                tmp57 = callback2;
              }
              tmp55Result = tmp55(tmp19Result9, obj24);
            }
            const items15 = [tmp55Result, , ];
            const items16 = [, , ];
            ({ avatar: arr17[0], avatarSpoken: arr17[1] } = tmp);
            if (avatarSpokenReplying) {
              avatarSpokenReplying = tmp.avatarSpokenReplying;
            }
            const obj25 = { children: items15 };
            items16[2] = avatarSpokenReplying;
            const obj26 = { style: items16, children: replied(projectId(tmp13[24]).ConjureAvatar, {}) };
            items15[1] = replied(planSuperseded, obj26);
            const obj27 = { style: tmp.header, children: replied(projectId(tmp13[24]).ConjureHeader, obj28) };
            obj28 = { at: message.created_at };
            items15[2] = replied(planSuperseded, obj27);
            const tmp52Result = onJumpToReplied(tmp53, obj25);
            const obj29 = { style: items8, onLongPress: tmp24, accessible: false, children: null };
            let tmp58Result = null;
            const tmp61 = onToggleChecklist;
            if (turnLeadsWithStretchResult) {
              tmp58Result = null;
              if (groupStart) {
                const obj30 = { style: tmp.spoken, children: tmp52Result };
                tmp58Result = tmp58(tmp59, obj30);
              }
            }
            const items17 = [
              tmp58Result,
              memo1.map((prose, index) => {
                          let ConjureRevealedMarkdown;
                          let obj2;
                          let obj4;
                          let tmp16;
                          let tmp5;
                          let tmp19Result = null;
                          const Fragment = react.Fragment;
                          const tmp = metroImportAll;
                          if (null != prose.prose) {
                            tmp19Result = null;
                            if (prose.prose.key !== c25) {
                              const obj3 = { style: spoken.spoken, children: metroImportDefault(ConjureRevealedMarkdown, obj4) };
                              obj4 = { source: prose.prose.content, streaming: tmp5 };
                              tmp5 = closure_28;
                              ConjureRevealedMarkdown = ConjureNativeMarkdown.ConjureRevealedMarkdown;
                              const tmp20 = hasOwnProperty;
                              if (closure_28) {
                                tmp5 = index === memo1.length - 1;
                              }
                              if (tmp5) {
                                tmp5 = !prose.hasWork;
                              }
                              tmp19Result = tmp19(tmp20, obj3);
                            }
                          }
                          const children = [tmp19Result, ];
                          let tmp7Result = null;
                          if (prose.hasWork) {
                            const obj = { projectId, tree: obj2.stretchOf(memo, prose.index, prose.index === index), turnActive: prose.index === open, besideAvatar: tmp16 };
                            const tmp10 = ConjureActivityBoxDefault;
                            tmp16 = c26 && groupStart;
                            obj2 = ConjureActivityBox;
                            const tmp7 = metroImportDefault;
                            if (tmp16) {
                              tmp16 = 0 === index;
                            }
                            if (tmp16) {
                              tmp16 = null == prose.prose || prose.prose.key === c25;
                              const tmp17 = null == prose.prose || prose.prose.key === c25;
                            }
                            tmp7Result = tmp7(tmp10, obj);
                          }
                          children[1] = tmp7Result;
                          return tmp(Fragment, { children }, prose.key);
                        }),
  ,

            ];
            if (!showsClosingMessage) {
              if (null == proposal) {
                if (null == clarification) {
                  if (null == restoreProposal) {
                    if (null == prop) {
                      if (null == tmp38) {
                        if (null == tmp40) {
                          if (null == tmp43) {
                            if (null == ideas) {
                              if (null == tmp30) {
                                if (null == tmp34) {
                                  if (null == tmp15) {
                                    if (null == items19) {
                                      let tmp52Result2;
                                      if (null == provisionalTodo) {
                                        tmp52Result2 = null;
                                      }
                                      items17[2] = tmp52Result2;
                                      let tmp58Result17 = null;
                                      if (null != tmp32) {
                                        const obj31 = { style: tmp.spoken, children: replied(Text2, obj32) };
                                        obj32 = { variant: "body-xs/normal", color: "text-muted", children: intl.string(tmp19(tmp13[33]).YR8A2v) };
                                        Text2 = tmp12(tmp13[25]).Text;
                                        intl = tmp12(tmp13[26]).intl;
                                        tmp58Result17 = tmp58(tmp59, obj31);
                                      }
                                      items17[3] = tmp58Result17;
                                      obj29.children = items17;
                                      return onJumpToReplied(tmp61, obj29);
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
            let tmp64 = null;
            const obj33 = { style: tmp.spoken, children: items18 };
            if (groupStart) {
              tmp64 = null;
              if (!turnLeadsWithStretchResult) {
                tmp64 = tmp52Result;
              }
            }
            items18 = [tmp64, , , , , , , , , , , , , , , ];
            let tmp58Result18 = null;
            if (showsClosingMessage) {
              const obj34 = { source: closingContent };
              tmp58Result18 = tmp58(tmp19(tmp13[37]), obj34);
            }
            items18[1] = tmp58Result18;
            let tmp58Result19 = null;
            if ("side_reply" === message.kind) {
              const obj35 = { variant: "body-xs/normal", color: "text-muted", children: tmp12Result19.midTurnCaption(message.acknowledges) };
              const Text = tmp12(tmp13[25]).Text;
              tmp12Result19 = projectId(tmp13[39]);
              tmp58Result19 = tmp58(Text, obj35);
            }
            items18[2] = tmp58Result19;
            let tmp58Result20 = null;
            if (null != tmp15) {
              const obj36 = { projectId, attachments: tmp15 };
              tmp58Result20 = tmp58(tmp19(tmp13[29]), obj36);
            }
            items18[3] = tmp58Result20;
            if (null != items19) {
              const tmp19Result10 = tmp19(tmp13[40]);
              const tmp19Result11 = tmp19(tmp13[41]);
              if (items19 == null) {
                items19 = [];
              }
              const obj37 = { children: replied(tmp19Result11, obj38) };
              obj38 = { todos: items19, provisional: provisionalTodo, agents: memo3, live: tmp12Result20.checklistLive(message), superseded: checklistSuperseded, expanded: checklistExpanded, onToggleExpanded: callback };
              tmp12Result20 = projectId(tmp13[42]);
              tmp58Result21 = tmp58(tmp19Result10, obj37);
            } else {
              tmp58Result21 = null;
            }
            items18[4] = tmp58Result21;
            let tmp58Result22 = null;
            if (null != proposal) {
              const obj39 = { projectId, proposal, version: planVersion, superseded: planSuperseded, expanded: planExpanded, onToggleExpanded: callback1, onApprove: onApprovePlan };
              tmp58Result22 = tmp58(tmp19(tmp13[43]), obj39);
            }
            items18[5] = tmp58Result22;
            let tmp58Result23 = null;
            if (null != clarification) {
              const obj40 = {
                projectId,
                clarification,
                onSubmit: onAnswerClarification,
                onDismiss() {
                              return closure_10(clarification.id);
                            },
                onInputFocusChange: onCardInputFocusChange
              };
              tmp58Result23 = tmp58(tmp19(tmp13[44]), obj40);
            }
            items18[6] = tmp58Result23;
            let tmp58Result24 = null;
            if (null != tmp43) {
              const obj41 = {
                projectId,
                request: tmp43,
                canSend,
                onDismiss() {
                              return closure_11(appBuildRequest.id);
                            },
                onInputFocusChange: onCardInputFocusChange
              };
              tmp58Result24 = tmp58(tmp19(tmp13[45]), obj41);
            }
            items18[7] = tmp58Result24;
            let tmp58Result25 = null;
            if (null != tmp30) {
              const obj42 = { projectId, kind: "keys", cardId: message.render_id, request: tmp30, status: secretRequestStatus, awaiting: tmp32 };
              tmp58Result25 = tmp58(tmp19(tmp13[46]), obj42);
            }
            items18[8] = tmp58Result25;
            let tmp58Result26 = null;
            if (null != tmp34) {
              const obj43 = { projectId, kind: "settings", request: tmp34, askId: message.id, onInputFocusChange: tmp2 };
              tmp58Result26 = tmp58(tmp19(tmp13[46]), obj43);
            }
            items18[9] = tmp58Result26;
            let tmp58Result27 = null;
            if (null != tmp28) {
              const obj44 = { projectId, cta: tmp28 };
              tmp58Result27 = tmp58(tmp19(tmp13[47]), obj44);
            }
            items18[10] = tmp58Result27;
            let tmp58Result28 = null;
            if (null != ideas) {
              const obj45 = { ideas, onPick: onPickIdea };
              tmp58Result28 = tmp58(tmp19(tmp13[48]), obj45);
            }
            items18[11] = tmp58Result28;
            let tmp58Result29 = null;
            if (null != restoreProposal) {
              const obj46 = { proposal: restoreProposal, onRestore: fn };
              fn = undefined;
              const tmp19Result12 = tmp19(tmp13[49]);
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
              tmp58Result29 = tmp58(tmp19Result12, obj46);
            }
            items18[12] = tmp58Result29;
            let tmp58Result30 = null;
            if (null != prop) {
              const obj47 = { projectId, proposal: prop, current: isNewest };
              tmp58Result30 = tmp58(tmp19(tmp13[50]), obj47);
            }
            items18[13] = tmp58Result30;
            let tmp58Result31 = null;
            if (null != tmp38) {
              const obj48 = { projectId, change: tmp38, current: isNewest, onReply: fn2 };
              fn2 = undefined;
              const tmp19Result13 = tmp19(tmp13[51]);
              if (canSend) {
                fn2 = (implementation_prompt) => {
                  const obj = conjureAttachmentDrafts;
                  return obj.sendConjureCardReply(projectId, implementation_prompt);
                };
              }
              tmp58Result31 = tmp58(tmp19Result13, obj48);
            }
            items18[14] = tmp58Result31;
            let tmp58Result32 = null;
            if (null != tmp40) {
              const obj49 = { projectId, request: tmp40, current: isNewest, onReply: fn3 };
              fn3 = undefined;
              const tmp19Result14 = tmp19(tmp13[53]);
              if (canSend) {
                fn3 = (implementation_prompt) => {
                  const obj = conjureAttachmentDrafts;
                  return obj.sendConjureCardReply(projectId, implementation_prompt);
                };
              }
              tmp58Result32 = tmp58(tmp19Result14, obj49);
            }
            items18[15] = tmp58Result32;
            tmp52Result2 = tmp52(tmp59, obj33);
          }
        }
      }
    }
  }
});
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureMessageRow.tsx");

export default memoResult;
