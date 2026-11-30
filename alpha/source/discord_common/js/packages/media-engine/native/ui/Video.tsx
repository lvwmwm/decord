// Module ID: 5873
// Function ID: 5874
// Name: Video
// Dependencies: [5874, 2]

// Module 5873 (Video)
import DirectVideoDefault from "DirectVideo" /* 5874 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
