// Module ID: 15024
// Function ID: 15025
// Name: NoteStore
// Dependencies: [4965, 4973, 4976, 2]

// Module 15024 (NoteStore)
import LibdiscoreStore2 from "LibdiscoreStore" /* 4973 */;
import libdiscoreExperiments from "libdiscoreExperiments" /* 4976 */;
import PlainRecord from "PlainRecord" /* 4965 */;
import size from "module_2" /* 2 */;

let TypeTag;
let _window;
({ TypeTag, constructInPlace: _window } = PlainRecord);
const LibdiscoreStore = LibdiscoreStore2.LibdiscoreStore;
const Note = "Note";
class NoteStore extends LibdiscoreStore {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.database = applyArgumentsResult.addKVDatabase("notes");
    return applyArgumentsResult;
  }
  getNote(arg0) {
    const database = this.database;
    return database.get(arg0);
  }
  stateWrapper() {
    return this.database;
  }
}
const prototype = NoteStore.prototype;
NoteStore.displayName = "NoteStore";
let obj = {
  LOGOUT(arg0, clear) {
    return clear.clear();
  },
  RESET_SOCKET(arg0, clear) {
    return clear.clear();
  },
  CONNECTION_OPEN(arg0, clear) {
    return clear.clear();
  },
  OVERLAY_INITIALIZE(arg0, clear) {
    return clear.clear();
  },
  USER_NOTE_UPDATE(note, set) {
    const obj = { loading: false, note: note.note };
    const result = set.set(note.id, React(Note, obj));
  },
  USER_NOTE_LOAD_START(userId, set) {
    const result = set.set(userId.userId, React(Note, { loading: true, note: null }));
  }
};
const LibdiscoreBatchStoreRefactorExperiment = libdiscoreExperiments.LibdiscoreBatchStoreRefactorExperiment;
const noteStore = new NoteStore(obj, LibdiscoreBatchStoreRefactorExperiment.getCachedBridgedStoreMode());
let result = size.fileFinishedImporting("modules/user_profile/notes/NoteStore.tsx");

export default noteStore;
export const NoteRecordTypeTag = "Note";
