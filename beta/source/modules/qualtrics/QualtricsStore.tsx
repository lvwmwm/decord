// Module ID: 5772
// Function ID: 5773
// Name: QualtricsStore
// Dependencies: [504, 572, 2]

// Module 5772 (QualtricsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const obj = { surveys: new Map() };
new Map();
const Store = get_initializedDefault.Store;
class QualtricsStore extends Store {
  getSurvey(id) {
    const surveys = obj.surveys;
    let value = surveys.get(id);
    if (value == null) {
      value = null;
    }
    return value;
  }
}
const prototype = QualtricsStore.prototype;
QualtricsStore.displayName = "QualtricsStore";
const obj2 = {
  QUALTRICS_SURVEY_FETCH_SUCCESS: function handleSurveyFetchSuccess(surveyId) {
    const surveys = obj.surveys;
    const result = surveys.set(surveyId.surveyId, surveyId.surveyDetails);
  }
};
const qualtricsStore = new QualtricsStore(DispatcherDefault, obj2);
let result = size.fileFinishedImporting("modules/qualtrics/QualtricsStore.tsx");

export default qualtricsStore;
