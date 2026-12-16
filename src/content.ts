export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const asset = (name: string) => `${base}/media/${name}`;
interface Example {
  id: string;
  title: string;
  description: string;
}
export type Media = Example &
  (
    | { kind: 'image' }
    | { kind: 'video'; duration: string; audio: 'With sound' | 'Silent' }
  );
const image = (id: string, title: string, description: string): Media => ({
  id,
  title,
  description,
  kind: 'image',
});
const video = (
  id: string,
  title: string,
  description: string,
  duration: string,
  audio: 'With sound' | 'Silent',
): Media => ({ id, title, description, kind: 'video', duration, audio });
export const categories = [
  {
    slug: 'voice',
    title: 'Multimodal Interaction',
    subtitle: 'See, hear, and talk in real time.',
    description:
      'Press and hold the eyes to start a conversation. Watch captions appear as you speak and see how the Assistant responds with speech and expressions. Interruption support depends on the audio route and model.',
    cover: 'hello',
    galleryGif: { item: 'start-listening-demo', file: 'start-listening-demo' },
    media: [
      video(
        'hello',
        'Hello, Jarvis',
        'Watch the Assistant change expressions and take a photo on request. Captions show the conversation, and the recording includes a chime and the camera shutter.',
        '0:49',
        'With sound',
      ),
      video(
        'start-listening-demo',
        'Start Listening',
        'Press and hold the companion’s eyes to enable listening.',
        '0:16',
        'Silent',
      ),
      image(
        'everyday-voice-interaction',
        'Conversation in Context',
        'Voice interaction with captions, expressive eyes and visual pose overlays.',
      ),
    ],
  },
  {
    slug: 'robotics',
    title: 'Embodied Robotics',
    subtitle: 'Give your phone a physical body.',
    description:
      'Connect an iPhone to a supported NexArm robotic arm. See the mounted phone move during a conversation. Device commands require explicit authorization.',
    cover: 'arm-conversation',
    galleryGif: { item: 'nexarm-motion-demo', file: 'nexarm-motion-demo' },
    media: [
      video(
        'arm-follow',
        'Following Movement',
        'Watch the mounted iPhone turn and tilt as the person filming moves around the desk.',
        '0:45',
        'With sound',
      ),
      video(
        'arm-conversation',
        'A Conversation With NexArm',
        'From mounting the phone to talking with the Assistant, see how the arm moves as the conversation unfolds.',
        '8:14',
        'With sound',
      ),
      video(
        'nexarm-motion-demo',
        'From Intent to Motion',
        'NexArm moves the mounted phone. Supported hardware and explicit device authorization are required.',
        '0:11',
        'Silent',
      ),
      video(
        'nexarm-control-demo',
        'NexArm Control',
        'A phone mounted on NexArm during an Assistant interaction.',
        '0:07',
        'Silent',
      ),
    ],
  },
  {
    slug: 'interaction',
    title: 'Interactive Apps',
    subtitle: 'Control apps through conversation.',
    description:
      'Ask the Assistant to take a photo, review it in the album, or browse the web. See how the Assistant handles a request to move and minimize four windows.',
    cover: 'window-control',
    galleryGif: { item: 'interactive-multiwindow', file: 'interactive-apps' },
    media: [
      video(
        'window-control',
        'Managing Four Windows',
        'Follow the on-screen conversation as the Assistant rearranges windows, minimizes them and opens a news site.',
        '4:13',
        'Silent',
      ),
      image(
        'interactive-multiwindow',
        'A Connected Workspace',
        'Browser and Writer windows displayed together.',
      ),
      image(
        'interactive-minimized-windows',
        'Control the Workspace',
        'Windows minimized after a voice request.',
      ),
      image(
        'photography-camera',
        'Camera Workspace',
        'Camera controls and recent-photo thumbnails during a photography task.',
      ),
      image(
        'photography-album',
        'Your Captured Media',
        'Browse saved photos in the app album.',
      ),
      image(
        'web-browsing',
        'Browse with the Assistant',
        'Search results displayed in the native app’s browser window.',
      ),
    ],
  },
  {
    slug: 'creation',
    title: 'Coding & Creation',
    subtitle: 'Turn ideas into code, documents, and visuals.',
    description:
      'Watch Writer build and revise two games, illustrate an article and turn a process into a flowchart. For code, Vim supports file searches, split windows and edits within the workspace.',
    cover: 'geometry-ninja',
    galleryGif: { item: 'writer-drawing-demo', file: 'writer-drawing-demo' },
    media: [
      video(
        'geometry-ninja',
        'Geometry Ninja',
        'Watch Writer revise the game after a playtest, then follow a full round of slicing shapes through to the final score.',
        '2:19',
        'With sound',
      ),
      video(
        'bubble-tap',
        'Bubble Tap',
        'A request for colorful bubbles sends Writer back to the code. See the revised game in the second playtest.',
        '3:14',
        'With sound',
      ),
      video(
        'writer-drawing-demo',
        'Ideas Taking Shape',
        'Watch an illustration take shape in the Writer preview.',
        '0:20',
        'Silent',
      ),
      image(
        'writer-illustrated-article',
        'Illustrated Writing',
        'A Writer-created article explaining the banker algorithm.',
      ),
      image(
        'writer-visual-flowchart',
        'Visual Explanations',
        'A generated processing flowchart reopened from saved work.',
      ),
    ],
  },
];
export const citation = `@misc{mobileharness2026,
  author = {devilyouwei},
  title = {MobileHarness: A Mobile Harness for Embodied Agents},
  year = {2026},
  howpublished = {Software project},
  url = {https://github.com/devilyouwei/MobileHarness}
}`;
