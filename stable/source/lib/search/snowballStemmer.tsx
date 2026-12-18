// Module ID: 19659
// Function ID: 19660
// Name: snowballStemmer
// Dependencies: [19660, 2]
// Exports: snowballStem

// Module 19659 (snowballStemmer)
import stem from "stem" /* 19660 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
