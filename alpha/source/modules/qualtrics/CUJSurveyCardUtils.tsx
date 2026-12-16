// Module ID: 18900
// Function ID: 18901
// Name: CUJSurveyCardUtils
// Dependencies: [32, 8103, 2]
// Exports: getCUJSurveyCardTemplate

// Module 18900 (CUJSurveyCardUtils)
import _slicedToArray from "_slicedToArray" /* 32 */;
import QualtricsConstants from "QualtricsConstants" /* 8103 */;
import size from "module_2" /* 2 */;

let set;

let c2;
let map;
({ QuestionTypeEnum: map, QuestionSelectorEnum: c2 } = QualtricsConstants);
const result = size.fileFinishedImporting("modules/qualtrics/CUJSurveyCardUtils.tsx");

export function getCUJSurveyCardTemplate(SurveyFlow) {
  let closure_0 = SurveyFlow;
  SurveyFlow = SurveyFlow.SurveyFlow;
  let Flow;
  if (SurveyFlow != null) {
    Flow = SurveyFlow.Flow;
  }
  if (null != Flow) {
    if (0 !== Flow.length) {
      let Questions = SurveyFlow.Questions;
      const _Object2 = Object;
      const keys2 = Object.keys;
      if (Questions == null) {
        Questions = {};
      }
      if (2 === keys2(Questions).length) {
        const items = [];
        const iter = Flow[Symbol.iterator]();
        const nextResult = iter.next();
        let tmp4 = iter;
        while (iter !== undefined) {
          let tmp5 = nextResult;
          if ("Block" !== nextResult.Type) {
            let tmp6 = nextResult;
            if ("Standard" !== tmp5.Type) {
              iter.return();
              return null;
            }
          }
          let tmp8 = null;
          if (null != tmp5.ID) {
            let Blocks = SurveyFlow.Blocks;
            let tmp9;
            if (Blocks != null) {
              tmp9 = Blocks[tmp5.ID];
            }
            tmp8 = tmp9;
          }
          let tmp11 = tmp8;
          if (null != tmp8) {
            let _Array = Array;
            if (Array.isArray(tmp11.BlockElements)) {
              let BlockElements = tmp11.BlockElements;
              if (BlockElements.some((Type) => {
                let tmp = "Question" !== Type.Type && "Page Break" !== Type.Type;
                if (!tmp) {
                  tmp = null != Type.SkipLogic && Type.SkipLogic.length > 0;
                  const tmp3 = null != Type.SkipLogic && Type.SkipLogic.length > 0;
                }
                if (!tmp) {
                  let tmp4 = "Question" === Type.Type;
                  if (tmp4) {
                    tmp4 = null == Type.QuestionID || null == Questions.Questions[Type.QuestionID];
                    const tmp6 = null == Type.QuestionID || null == Questions.Questions[Type.QuestionID];
                  }
                  tmp = tmp4;
                }
                return tmp;
              })) {
                iter.return();
                return null;
              } else {
                let items1 = [];
                let BlockElements2 = tmp11.BlockElements;
                for (const item10044 of BlockElements2) {
                  let tmp16 = item10044;
                  if ("Question" === item10044.Type) {
                    if (null != tmp16.QuestionID) {
                      let arr = items1.push(tmp16.QuestionID);
                      continue;
                    }
                  }
                  if (items1.length > 0) {
                    let arr2 = items.push(items1);
                    items1 = [];
                  }
                }
                if (items1.length > 0) {
                  let arr3 = items.push(items1);
                }
                continue;
              }
            }
          }
          iter.return();
          return null;
        }
        if (2 === items.length) {
          if (1 === items[0].length) {
            if (1 === items[1].length) {
              const first = _slicedToArray(items[0], 1)[0];
              const first1 = _slicedToArray(items[1], 1)[0];
              if (null != SurveyFlow.Questions[first]) {
                if (null != SurveyFlow.Questions[first1]) {
                  if (first !== first1) {
                    if (SurveyFlow.Questions[first].QuestionType === map.MULTIPLE_CHOICE) {
                      const tmp55 = constants2;
                      if (SurveyFlow.Questions[first].Selector === constants2.SINGLE_ANSWER) {
                        const Validation2 = tmp52.Validation;
                        let ForceResponse;
                        if (Validation2 != null) {
                          const Settings = Validation2.Settings;
                          if (Settings != null) {
                            ForceResponse = Settings.ForceResponse;
                          }
                        }
                        if ("ON" === ForceResponse) {
                          if (SurveyFlow.Questions[first1].QuestionType === tmp54.TEXT_ENTRY) {
                            const items2 = [, , ];
                            ({ SINGLE_LINE: arr5[0], MULTI_LINE: arr5[1], ESSAY: arr5[2] } = tmp55);
                            if (items2.includes(SurveyFlow.Questions[first1].Selector)) {
                              const Validation = tmp53.Validation;
                              let ForceResponse1;
                              if (Validation != null) {
                                const Settings2 = Validation.Settings;
                                if (Settings2 != null) {
                                  ForceResponse1 = Settings2.ForceResponse;
                                }
                              }
                              if ("ON" !== ForceResponse1) {
                                if (null == SurveyFlow.Questions[first].DisplayLogic) {
                                  if (null == SurveyFlow.Questions[first1].DisplayLogic) {
                                    let ChoiceOrder = tmp52.ChoiceOrder;
                                    if (ChoiceOrder == null) {
                                      let Choices1 = tmp52.Choices;
                                      const _Object = Object;
                                      if (Choices1 == null) {
                                        Choices1 = {};
                                      }
                                      ChoiceOrder = keys(Choices1);
                                    }
                                    const _String = String;
                                    const mapped = ChoiceOrder.map(String);
                                    if (5 === mapped.length) {
                                      const _Set = Set;
                                      const self = this;
                                      const self2 = this;
                                      set = new Set(mapped);
                                      if (5 === set.size) {
                                        let Choices2 = tmp52.Choices;
                                        const _Object3 = Object;
                                        const keys3 = Object.keys;
                                        if (Choices2 == null) {
                                          Choices2 = {};
                                        }
                                        if (5 === keys3(Choices2).length) {
                                          const items3 = [];
                                          const iter2 = mapped[Symbol.iterator]();
                                          const nextResult1 = iter2.next();
                                          while (iter2 !== undefined) {
                                            let tmp35 = nextResult1;
                                            let Choices = tmp52.Choices;
                                            let tmp36;
                                            if (Choices != null) {
                                              tmp36 = Choices[tmp35];
                                            }
                                            let tmp38 = tmp36;
                                            let obj4 = /^\d+$/;
                                            if (obj4.test(tmp35)) {
                                              if (null != tmp38) {
                                                if ("true" !== tmp38.TextEntry) {
                                                  let obj = { id: tmp35, label: tmp38.Display };
                                                  let arr4 = items3.push(obj);
                                                  continue;
                                                }
                                              }
                                            }
                                            iter2.return();
                                            return null;
                                          }
                                          return { ratingId: first, rating: SurveyFlow.Questions[first], textId: first1, text: SurveyFlow.Questions[first1], choices: items3 };
                                        }
                                      }
                                    }
                                    return null;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    return null;
                  }
                }
              }
              return null;
            }
          }
        }
        return null;
      }
    }
  }
  return null;
}
