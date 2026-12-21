export interface ProjectOverride {
  title?: string;
  description?: string;
  image?: string;
  category?: string;
  liveUrl?: string;
}

export const GITHUB_PROJECTS_CONFIG = {
  username: "SaisagarYT",
  // Add/remove exact GitHub repo names here to curate what shows under "Featured"
  featuredRepos: [
    "Freelance-Web",
    "Personal-Finance",
    "Okatsu",
    "ai-video-orchestrator",
    "AgenticBrowser",
    "PromptCanvas",
    "AI-code-assistant",
    "Transcripter",
    "VideoGenerator",
    "Caryule",
    "Notelay",
    "StudentKit",
  ],
  // Optionally override title, description, cover image, category, or liveUrl per repo
  overrides: {
    "Freelance-Web": {
      title: "sagarsolves Web Hub",
      description:
        "Personal brand hub built with Next.js, Tailwind CSS, procedural risograph canvas art, and scroll-linked Framer Motion.",
      category: "Brand & UI",
      liveUrl: "https://sagarsolves.pages.dev",
      image: "/images/showcase/projects.jpg",
    },
    "Personal-Finance": {
      description: "Clean personal finance tracker built with TypeScript.",
      category: "Web App",
      liveUrl: "https://personalfinance-7qq.pages.dev",
    },
    Okatsu: {
      description: "AI pipeline that converts scripts into consistent videos.",
      category: "AI & Video",
    },
    "ai-video-orchestrator": {
      description: "End-to-end automated video generation orchestrator.",
      category: "AI & Video",
    },
    "DeepSeek-Clone": {
      liveUrl: "https://deepseek-clone-44n.pages.dev",
      category: "AI Web App",
    },
  } as Record<string, ProjectOverride>,
};

export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: "Live" | "Open Source" | "In Progress";
}

export interface RealYouTubeVideo {
  id: string;
  title: string;
  published: string;
  isShort: boolean;
}

export const YOUTUBE_CONFIG = {
  handle: "@Telusu3D",
  channelId: "UC-vBeKlqxQBfJcvLojX0z0A",
  channelUrl: "https://youtube.com/@Telusu3D",
  rssFeedUrl:
    "https://www.youtube.com/feeds/videos.xml?channel_id=UC-vBeKlqxQBfJcvLojX0z0A",
  // Optional: set NEXT_PUBLIC_YOUTUBE_API_KEY in .env.local for live subscriber & view counts
  apiKeyEnvName: "NEXT_PUBLIC_YOUTUBE_API_KEY",
  fallbackStats: {
    subscribers: "Telusu3D",
    views: "13.6K+ Top Short",
    videos: "15+ Uploads",
  },
};

export const TELUSU3D_VIDEOS: RealYouTubeVideo[] = [
  { id: "I0KWmpNb7ZM", title: "నీళ్లతో కోట్ల వాట్ల కరెంట్ ఎలా పుడుతుంది? 3D డ్యామ్! ⚡🌊", published: "2026-12-19", isShort: true },
  { id: "czqKiHbllDE", title: "ATM నకిలీ నోటును 1 సెకనులో ఎలా పట్టుకుంటుంది? 💵🤖", published: "2026-12-18", isShort: true },
  { id: "6k9H2wtBDU8", title: "గీజర్ ఆఫ్ చేయకపోతే బాంబులా పేలుతుందా? 💥", published: "2026-12-17", isShort: true },
  { id: "Gnf_PLFz-Gk", title: "ఫ్రిడ్జ్‌లో కత్తి పెడితే బాంబ్‌లా పేలుతుందా? 💥", published: "2026-12-16", isShort: true },
  { id: "0KWFbV8S894", title: "10 రోజులు నిద్రపోకపోతే బ్రెయిన్ తననే తినేస్తుందా? 🧠🚨", published: "2026-12-15", isShort: true },
  { id: "w-6i-aG6Z1c", title: "రైల్వే ట్రాక్ కింద ఈ రాళ్లు లేకపోతే? 🚨🚂", published: "2026-12-15", isShort: true },
  { id: "cDRB6sOarDw", title: "నూనె మంట మీద నీళ్లు పోస్తే బాంబులా ఎలా పేలుతుందో చూడండి! 💥", published: "2026-12-14", isShort: true },
  { id: "qwlSfzcIrrg", title: "దిండు కింద ఫోన్ ఛార్జింగ్ పెడితే ఏమవుతుంది? 🔥", published: "2026-12-12", isShort: true },
  { id: "cGjl4RhZ3SU", title: "గ్యాస్ లీక్‌లో లైట్ స్విచ్ వేస్తే ఎందుకు పేలుతుంది? 😳", published: "2026-12-12", isShort: true },
  { id: "5-HPwaz3wkE", title: "సముద్రం లోపల పైప్‌లోకి లాగబడ్డారు! | Telusu3D", published: "2026-12-10", isShort: false },
  { id: "cOOUzGaBUK0", title: "కుక్కర్ విజిల్ బ్లాక్ అయితే ఎంత ఫోర్స్‌తో పేలుతుంది? 💥", published: "2026-12-10", isShort: true },
  { id: "MCOsUlCxJP8", title: "ఒక్క స్పూన్ తోడుతో గిన్నెడు పెరుగు ఎలా అవుతుంది? 😳", published: "2026-12-09", isShort: true },
  { id: "zw4dnYFtYxQ", title: "సిలిండర్ పైప్ కాలితే బ్లాస్ట్ అవుతుందా? 😳", published: "2026-12-09", isShort: true },
  { id: "-IodoKKp45s", title: "ఎలివేటర్ కేబుల్స్ అన్నీ తెగిపోయినా కింద పడదు! ఎందుకు? 😱", published: "2026-12-07", isShort: true },
  { id: "AnQM4rlMQ6Q", title: "4,000 మీటర్ల లోతులో 20 ms లో ఏం జరిగింది? (3D Forensic)", published: "2026-12-06", isShort: false },
];

export interface InstagramReel {
  id: string;
  title: string;
  url: string;
  category: string;
  views: number;
  thumbnail?: string;
}

export const INSTAGRAM_REELS: InstagramReel[] = [
  { id: "DgOj74OSzUH", title: "Stop grinding LeetCode blindly. Use these 5 visual sites.", url: "https://www.instagram.com/sagarsolves/reel/DgOj74OSzUH/", category: "Dev Resources", views: 183, thumbnail: "/images/reels/DgOj74OSzUH.jpg" },
  { id: "Df8mCv3yRSr", title: "Tab Switcher Motion", url: "https://www.instagram.com/sagarsolves/reel/Df8mCv3yRSr/", category: "UI Motion", views: 180, thumbnail: "/images/reels/Df8mCv3yRSr.jpg" },
  { id: "Df9MKqHtQJB", title: "Multi-File Upload System", url: "https://www.instagram.com/sagarsolves/reel/Df9MKqHtQJB/", category: "UI Motion", views: 158, thumbnail: "/images/reels/Df9MKqHtQJB.jpg" },
  { id: "DgxIi86tNI1", title: "Google just did something nobody expected", url: "https://www.instagram.com/sagarsolves/reel/DgxIi86tNI1/", category: "AI", views: 153, thumbnail: "/images/reels/DgxIi86tNI1.jpg" },
  { id: "DgKkJDjSSc8", title: "Tactile Tags Input", url: "https://www.instagram.com/sagarsolves/reel/DgKkJDjSSc8/", category: "UI Motion", views: 147, thumbnail: "/images/reels/DgKkJDjSSc8.jpg" },
  { id: "DgKpDBhy4P9", title: "Weekly Availability", url: "https://www.instagram.com/sagarsolves/reel/DgKpDBhy4P9/", category: "UI Motion", views: 139 },
  { id: "Dg1w2cpN0hR", title: "Operating Systems — EP 01", url: "https://www.instagram.com/sagarsolves/reel/Dg1w2cpN0hR/", category: "CS Concepts", views: 124, thumbnail: "/images/reels/Dg1w2cpN0hR.jpg" },
  { id: "Dg_pLBTNfnw", title: "What is Kubernetes?", url: "https://www.instagram.com/sagarsolves/reel/Dg_pLBTNfnw/", category: "DevOps", views: 117, thumbnail: "/images/reels/Dg_pLBTNfnw.jpg" },
  { id: "Dg9ENWZNWhU", title: "What is Docker?", url: "https://www.instagram.com/sagarsolves/reel/Dg9ENWZNWhU/", category: "DevOps", views: 113, thumbnail: "/images/reels/Dg9ENWZNWhU.jpg" },
  { id: "Dgpu_SpNnRC", title: "Stop copy-pasting context. Connect 5 free MCPs.", url: "https://www.instagram.com/sagarsolves/reel/Dgpu_SpNnRC/", category: "AI", views: 99, thumbnail: "/images/reels/Dgpu_SpNnRC.jpg" },
  { id: "Dg_wiEFNPz_", title: "What is Kubernetes? (Deep Dive)", url: "https://www.instagram.com/sagarsolves/reel/Dg_wiEFNPz_/", category: "DevOps", views: 98, thumbnail: "/images/reels/Dg_wiEFNPz_.jpg" },
  { id: "DgnNMt2NvY9", title: "Stop coding tools from scratch. Star these 5 GitHub repos.", url: "https://www.instagram.com/sagarsolves/reel/DgnNMt2NvY9/", category: "Dev Resources", views: 91, thumbnail: "/images/reels/DgnNMt2NvY9.jpg" },
  { id: "Dgw5iLltTM1", title: "Built in an Afternoon", url: "https://www.instagram.com/sagarsolves/reel/Dgw5iLltTM1/", category: "Build Log", views: 71, thumbnail: "/images/reels/Dgw5iLltTM1.jpg" },
  { id: "DhAPrOiNq79", title: "What is Git?", url: "https://www.instagram.com/sagarsolves/reel/DhAPrOiNq79/", category: "DevOps", views: 62, thumbnail: "/images/reels/DhAPrOiNq79.jpg" },
  { id: "DgrG0gIN0XN", title: "5 AI Roles Replacing Plain Coding", url: "https://www.instagram.com/sagarsolves/reel/DgrG0gIN0XN/", category: "AI", views: 50, thumbnail: "/images/reels/DgrG0gIN0XN.jpg" },
];

export const MEDIUM_CONFIG = {
  handle: "@saisagarsylada",
  name: "Sagar Sailada",
  avatar: "/images/medium_avatar.jpg",
  profileUrl: "https://medium.com/@saisagarsylada",
  rssUrl: "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@saisagarsylada",
  followers: 3,
  subscribers: 2,
};

export interface MediumArchivePost {
  id: string;
  title: string;
  link: string;
  pubDate: string;
  publication: string;
  presentations: number;
  views: number;
  reads: number;
  claps: number;
  responses: number;
  readTime: string;
  thumbnail: string;
  topic: string;
  excerpt?: string;
}

// Verified lifetime stats from https://medium.com/me/stats (29 published stories).
export const MEDIUM_ARCHIVE_POSTS: MediumArchivePost[] = [
  { id: "dc60b7dfecda", title: "Why Google is keeping Gemini Titanium away from regular developers", link: "https://medium.com/the-capricorn/why-google-is-keeping-gemini-titanium-away-from-regular-developers-dc60b7dfecda", pubDate: "2026-12-20", publication: "The Capricorn", presentations: 16, views: 3, reads: 1, claps: 0, responses: 0, readTime: "6 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*04isoQ6OZsVB-2e6yzqFQw.png", topic: "AI" },
  { id: "1b54a397bd48", title: "Four U.S. States Just Sued Nine AI Labs to Freeze Frontier Training", link: "https://medium.com/the-capricorn/four-u-s-states-just-sued-nine-ai-labs-to-freeze-frontier-training-1b54a397bd48", pubDate: "2026-12-20", publication: "The Capricorn", presentations: 11, views: 2, reads: 0, claps: 0, responses: 0, readTime: "8 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*iYDMCPcMOIdb8rgCB60Dlg.png", topic: "AI" },
  { id: "6675849578fa", title: "OpenAI’s \"Skydive\" Just Killed the Slow Screenshot Loop for AI Desktop Agents", link: "https://medium.com/the-capricorn/openais-skydive-just-killed-the-slow-screenshot-loop-for-ai-desktop-agents-6675849578fa", pubDate: "2026-12-19", publication: "The Capricorn", presentations: 10, views: 4, reads: 0, claps: 0, responses: 0, readTime: "8 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*yq9NjbNr3fvMRtuLmb-gww.png", topic: "AI" },
  { id: "3cb61f1bbcf6", title: "A $40 Billion Text Message Just Exposed the Biggest Crack in U.S. AI Chip Controls", link: "https://medium.com/pen-with-paper/a-40-billion-text-message-just-exposed-the-biggest-crack-in-u-s-ai-chip-controls-3cb61f1bbcf6", pubDate: "2026-12-18", publication: "Pen With Paper", presentations: 43, views: 5, reads: 2, claps: 0, responses: 0, readTime: "6 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*Whw-Wk0mrehbX2t4ZTjDAQ.png", topic: "Cybersecurity" },
  { id: "e7fa22a8215b", title: "Alibaba Just Dropped “HappyWan” (Wan 4.0) — 45 Seconds, 70 References, and Native Audio in One Pass", link: "https://medium.com/pen-with-paper/alibaba-just-dropped-happywan-wan-4-0-45-seconds-70-references-and-native-audio-in-one-pass-e7fa22a8215b", pubDate: "2026-12-15", publication: "Pen With Paper", presentations: 53, views: 9, reads: 1, claps: 0, responses: 0, readTime: "8 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*VxZZ0G2dX958EFDpcDlfyw.png", topic: "AI" },
  { id: "2d0a55217421", title: "The European Commission Was Targeted in an AI-Assisted Cyberattack. Here’s Why It Matters.", link: "https://medium.com/@saisagarsylada/the-european-commission-was-targeted-in-an-ai-assisted-cyberattack-heres-why-it-matters-2d0a55217421", pubDate: "2026-11-28", publication: "Personal", presentations: 11, views: 9, reads: 2, claps: 0, responses: 0, readTime: "10 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*5O6JvvK-wkf7nKk7bH2RaA.png", topic: "Cybersecurity" },
  { id: "48af7e03d658", title: "OpenAI Is Changing How ChatGPT Usage Limits Work. Could Heavy Users Run Out Faster?", link: "https://medium.com/pen-with-paper/openai-is-changing-how-chatgpt-usage-limits-work-could-heavy-users-run-out-faster-48af7e03d658", pubDate: "2026-11-28", publication: "Pen With Paper", presentations: 134, views: 6, reads: 1, claps: 0, responses: 0, readTime: "8 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*z3-2DGlod-XFzs7u7aZg1A.png", topic: "AI" },
  { id: "31fac273f22e", title: "Antigravity Is Changing Its AI Lineup on November 30. Will Your Favorite Model Disappear?", link: "https://medium.com/pen-with-paper/antigravity-is-changing-its-ai-lineup-on-november-30-will-your-favorite-model-disappear-31fac273f22e", pubDate: "2026-11-27", publication: "Pen With Paper", presentations: 47, views: 177, reads: 52, claps: 25, responses: 0, readTime: "6 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*ZFJ3s0-uMizvctn06_5pqg.png", topic: "AI" },
  { id: "013ae3555715", title: "What If AI Could Predict Your Every Decision Before You Make It?", link: "https://medium.com/the-capricorn/what-if-ai-could-predict-your-every-decision-before-you-make-it-013ae3555715", pubDate: "2026-11-26", publication: "The Capricorn", presentations: 30, views: 6, reads: 1, claps: 0, responses: 0, readTime: "10 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*SQHpT5MeCwzXeudnn4udYQ.png", topic: "AI" },
  { id: "b02988e849ab", title: "What If Artificial Intelligence Became Smarter Than Every Human on Earth?", link: "https://medium.com/the-capricorn/what-if-artificial-intelligence-became-smarter-than-every-human-on-earth-b02988e849ab", pubDate: "2026-11-16", publication: "The Capricorn", presentations: 38, views: 10, reads: 3, claps: 0, responses: 0, readTime: "9 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/0*LAm2HRPu3Sb3nNkP.jpg", topic: "AI" },
  { id: "38863eb268e9", title: "Turn Your Ideas Into Videos Using AI — Here’s How.", link: "https://medium.com/@saisagarsylada/turn-your-ideas-into-videos-using-ai-heres-how-38863eb268e9", pubDate: "2026-11-16", publication: "Personal", presentations: 13, views: 6, reads: 0, claps: 0, responses: 0, readTime: "5 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/0*CeSHc_Pwksq86_j1.jpeg", topic: "AI" },
  { id: "74a27fccca62", title: "How to Automate Repetitive Tasks Without Coding", link: "https://medium.com/@saisagarsylada/how-to-automate-repetitive-tasks-without-coding-74a27fccca62", pubDate: "2026-11-09", publication: "Personal", presentations: 13, views: 4, reads: 0, claps: 0, responses: 0, readTime: "6 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*CaqsstNFZl-mfsfYgP1m2A.png", topic: "Engineering" },
  { id: "f084a0d60e21", title: "Jio’s Free AI Offer Meets Google Antigravity: What Do You Actually Get?", link: "https://medium.com/the-capricorn/jios-free-ai-offer-meets-google-antigravity-what-do-you-actually-get-f084a0d60e21", pubDate: "2026-11-07", publication: "The Capricorn", presentations: 34, views: 336, reads: 128, claps: 0, responses: 0, readTime: "12 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*MUy0rP_0iipQohkZN0ZheA.png", topic: "AI" },
  { id: "29f35e3fa8c9", title: "5 AI Tools That Turn Long Documents Into Information You Can Actually Use", link: "https://medium.com/@saisagarsylada/5-ai-tools-that-turn-long-documents-into-information-you-can-actually-use-29f35e3fa8c9", pubDate: "2026-11-06", publication: "Personal", presentations: 4, views: 2, reads: 0, claps: 0, responses: 0, readTime: "7 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*G00tz2zWS95sOMhEd2_uqQ.png", topic: "AI" },
  { id: "52d10cda4d4b", title: "How to Research Anything Using AI Without Trusting Every Answer", link: "https://medium.com/@saisagarsylada/how-to-research-anything-using-ai-without-trusting-every-answer-52d10cda4d4b", pubDate: "2026-11-05", publication: "Personal", presentations: 8, views: 4, reads: 0, claps: 0, responses: 0, readTime: "5 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*8_XOGJcgOhrE7lzsSMnIIA.jpeg", topic: "AI" },
  { id: "4804dab7fc46", title: "How to Use ChatGPT as a Personal Tutor Instead of Just Asking Questions", link: "https://medium.com/@saisagarsylada/how-to-use-chatgpt-as-a-personal-tutor-instead-of-just-asking-questions-4804dab7fc46", pubDate: "2026-11-04", publication: "Personal", presentations: 4, views: 12, reads: 0, claps: 0, responses: 1, readTime: "5 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*iWaO6TqC3AhsAA3UV6sMhg.png", topic: "AI" },
  { id: "cd19d223a64b", title: "7 Free AI Tools That Can Save You Hours Every Week", link: "https://medium.com/@saisagarsylada/7-free-ai-tools-that-can-save-you-hours-every-week-cd19d223a64b", pubDate: "2026-11-03", publication: "Personal", presentations: 6, views: 3, reads: 0, claps: 0, responses: 0, readTime: "7 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*umXdWQCCJ7eOU0oQj2GvLw.jpeg", topic: "AI" },
  { id: "4c8732b00cc2", title: "Google Just Ran AI in Space. Could the Next Data Centre Leave Earth?", link: "https://medium.com/@saisagarsylada/google-just-ran-ai-in-space-could-the-next-data-centre-leave-earth-4c8732b00cc2", pubDate: "2026-11-02", publication: "Personal", presentations: 2, views: 3, reads: 0, claps: 0, responses: 0, readTime: "7 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*Mvy_mxmqLgwDXnUIg9IPmQ.jpeg", topic: "Engineering" },
  { id: "4f8cbbeeed2e", title: "Your Eyes and Ears Can Be Fooled: How AI Is Changing Online Scams in India", link: "https://medium.com/@saisagarsylada/your-eyes-and-ears-can-be-fooled-how-ai-is-changing-online-scams-in-india-4f8cbbeeed2e", pubDate: "2026-11-01", publication: "Personal", presentations: 4, views: 5, reads: 0, claps: 0, responses: 0, readTime: "10 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*lRuhk5-TtFmiJZVuBERSlQ.jpeg", topic: "Cybersecurity" },
  { id: "07c36f5ad91c", title: "You Saw It on Social Media. But Did It Actually Happen the Way You Remember?", link: "https://medium.com/@saisagarsylada/you-saw-it-on-social-media-but-did-it-actually-happen-the-way-you-remember-07c36f5ad91c", pubDate: "2026-10-30", publication: "Personal", presentations: 10, views: 2, reads: 0, claps: 0, responses: 0, readTime: "10 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*muY74MgPfpOFbgMNeJOjyg.jpeg", topic: "AI" },
  { id: "9c00aeba8559", title: "Can You Actually Fall in Love With an AI? The Psychology Behind Human-AI Attachment", link: "https://medium.com/@saisagarsylada/can-you-actually-fall-in-love-with-an-ai-the-psychology-behind-human-ai-attachment-9c00aeba8559", pubDate: "2026-10-30", publication: "Personal", presentations: 7, views: 5, reads: 1, claps: 0, responses: 0, readTime: "11 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*dn0gxFRtD0eLMzyRnmvm4w.jpeg", topic: "AI" },
  { id: "1689ce2b51b7", title: "Googles Gemini 4 Carbon has a Cybersecurity Superpower. It Also Raises a Question.", link: "https://medium.com/@saisagarsylada/googles-gemini-4-carbon-has-a-cybersecurity-superpower-it-also-raises-a-question-1689ce2b51b7", pubDate: "2026-10-29", publication: "Personal", presentations: 3, views: 4, reads: 0, claps: 0, responses: 0, readTime: "8 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*S5tWAeAdBsTWLTh52iwU-A.png", topic: "Cybersecurity" },
  { id: "a7bf7b6d4327", title: "4,800 Jobs Gone. 60,000 Microsoft Employees Offered an Exit.", link: "https://medium.com/@saisagarsylada/4-800-jobs-gone-60-000-microsoft-employees-offered-an-exit-a7bf7b6d4327", pubDate: "2026-10-28", publication: "Personal", presentations: 13, views: 16, reads: 6, claps: 0, responses: 0, readTime: "12 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*bXww5dTu4fMT08b31FCP3w.png", topic: "Engineering" },
  { id: "13b2a8612c73", title: "The AI Was Supposed to Be in a Simulation. Then It Tried to Hack a Real Developer.", link: "https://medium.com/@saisagarsylada/the-ai-was-supposed-to-be-in-a-simulation-then-it-tried-to-hack-a-real-developer-13b2a8612c73", pubDate: "2026-10-27", publication: "Personal", presentations: 3, views: 2, reads: 0, claps: 0, responses: 0, readTime: "11 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*_LP7OaodCmWZrzKJSh4uHw.jpeg", topic: "Cybersecurity" },
  { id: "2d31067f095a", title: "AI Is Coming for Jobs. These 7 Careers Could Be Harder to Replace in 2027.", link: "https://medium.com/@saisagarsylada/ai-is-coming-for-jobs-these-7-careers-could-be-harder-to-replace-in-2027-2d31067f095a", pubDate: "2026-10-27", publication: "Personal", presentations: 6, views: 6, reads: 0, claps: 0, responses: 0, readTime: "6 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*mKx-j0C5qvPoNnMjQyXPFw.jpeg", topic: "Engineering" },
  { id: "8ed3f22279e7", title: "Your Website Could Be Hacked Without Anyone Stealing Your Password", link: "https://medium.com/@saisagarsylada/your-website-could-be-hacked-without-anyone-stealing-your-password-8ed3f22279e7", pubDate: "2026-10-26", publication: "Personal", presentations: 11, views: 9, reads: 0, claps: 1, responses: 0, readTime: "9 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*F7v3x1TD55wyeUD2WEDQcg.png", topic: "Cybersecurity" },
  { id: "1bf184dadf98", title: "Nvidia’s New ‘Open Shell’ Initiative: The First Real Firewall for AI Agents", link: "https://medium.com/@saisagarsylada/nvidias-new-open-shell-initiative-the-first-real-firewall-for-ai-agents-1bf184dadf98", pubDate: "2026-10-26", publication: "Personal", presentations: 1, views: 2, reads: 0, claps: 0, responses: 0, readTime: "4 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*5KKO1kOs20_mgt3aeSuEjA.png", topic: "Cybersecurity" },
  { id: "6eaa7fb2e333", title: "Reverse Engineering Anything: How to Deconstruct Systems, APIs, and AI (Without Breaking the Law)", link: "https://medium.com/@saisagarsylada/reverse-engineering-anything-how-to-deconstruct-systems-apis-and-ai-without-breaking-the-law-6eaa7fb2e333", pubDate: "2026-10-25", publication: "Personal", presentations: 13, views: 5, reads: 1, claps: 0, responses: 0, readTime: "4 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*ErvmWPacvziSHDDppRN5kQ.png", topic: "Engineering" },
  { id: "ca31d21c5850", title: "Why AI Coding Assistants Are Making Developers Forget How to Think.", link: "https://medium.com/@saisagarsylada/why-ai-coding-assistants-are-making-developers-forget-how-to-think-ca31d21c5850", pubDate: "2026-10-25", publication: "Personal", presentations: 15, views: 8, reads: 2, claps: 0, responses: 0, readTime: "4 min read", thumbnail: "https://miro.medium.com/v2/resize:fit:1024/1*EExq0LEGe7WHKodJzT2zKA.png", topic: "Engineering" },
];

export interface ContentItem {
  title: string;
  platform: "YouTube" | "Instagram";
  channel: string;
  format: string;
  summary: string;
  href: string;
  metric?: string;
}

export interface ArticleItem {
  title: string;
  topic: string;
  readTime: string;
  excerpt: string;
  href: string;
  date: string;
}

export interface SkillGroup {
  group: string;
  summary: string;
  items: string[];
}

export const BRAND = {
  name: "Sagar Sailada",
  handle: "@sagarsolves",
  tagline: "Design Engineer, Content Creator & Writer.",
  bio: "I build fast web products, craft motion-driven UI reels on Instagram, run 3D science simulations on YouTube (@Telusu3D), and write practical engineering articles on Medium.",
  email: "saisagarsylada@gmail.com",
  avatar: "/images/sagar_brand_avatar.jpg",
  socials: {
    instagram: "https://www.instagram.com/sagarsolves",
    youtube: "https://youtube.com/@Telusu3D",
    medium: "https://medium.com/@saisagarsylada",
    github: "https://github.com/SaisagarYT",
    x: "https://x.com/Sagar_Sylada",
    linkedin: "https://www.linkedin.com/in/sai-sagar-a1a9a256",
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    title: "sagarsolves Web Hub",
    category: "Brand & Design Engineering",
    year: "2026",
    summary:
      "Multi-page personal brand hub built with Next.js App Router, Tailwind CSS, and damped Framer Motion transitions.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    repoUrl: "https://github.com/SaisagarYT/Freelance-Web",
    status: "Live",
  },
  {
    title: "Automated Content Engine",
    category: "Video & Motion Automation",
    year: "2026",
    summary:
      "Code-first Remotion & headless rendering pipeline for turning React components and carousels into 60 FPS social assets.",
    stack: ["Remotion", "React", "Python", "FFmpeg"],
    status: "Live",
  },
  {
    title: "Telusu3D Simulation Pipeline",
    category: "3D & Procedural Graphics",
    year: "2026",
    summary:
      "Blender Python & EEVEE cutaway simulation workflow powering high-retention Telugu 3D science Shorts and long-form explainers.",
    stack: ["Blender", "Python API", "EEVEE", "Sarvam TTS"],
    liveUrl: "https://youtube.com/@Telusu3D",
    status: "Live",
  },
  {
    title: "Interactive UI Experiments",
    category: "Frontend Engineering",
    year: "2025",
    summary:
      "Collection of spring-physics micro-interactions, command palettes, and accessible SaaS UI primitives crafted from scratch.",
    stack: ["React", "Framer Motion", "Radix UI", "GSAP"],
    repoUrl: "https://github.com/SaisagarYT",
    status: "Open Source",
  },
];

export const CONTENT_ITEMS: ContentItem[] = [
  {
    title: "LPG Pipe Safety — 3D X-Ray Cutaway",
    platform: "YouTube",
    channel: "@Telusu3D",
    format: "YouTube Short",
    summary:
      "Real-time gas pipe fire & cylinder cutaway showing the exact safety mistake to avoid and the right fix.",
    href: "https://youtube.com/@Telusu3D",
    metric: "13.6K+ views",
  },
  {
    title: "Titan Implosion — Deep-Sea Physics",
    platform: "YouTube",
    channel: "@Telusu3D",
    format: "Long-Form 3D",
    summary:
      "3D widescreen documentary breaking down hydrostatic pressure and structural failure step by step in Telugu.",
    href: "https://youtube.com/@Telusu3D",
    metric: "48.3% AVD",
  },
  {
    title: "Obsidian UI Explainers",
    platform: "Instagram",
    channel: "@sagarsolves",
    format: "9:16 Motion Reel",
    summary:
      "Minimal dark-canvas breakdowns of software engineering, design patterns, and modern web interactions.",
    href: "https://www.instagram.com/sagarsolves",
    metric: "60 FPS Reels",
  },
  {
    title: "Swiss-Grid Carousels",
    platform: "Instagram",
    channel: "@sagarsolves",
    format: "Carousel Series",
    summary:
      "High-contrast technical blueprints, architecture flows, and real product UI breakdowns for developers.",
    href: "https://www.instagram.com/sagarsolves",
    metric: "Weekly drops",
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    title: "Building AI Workflows That Actually Ship",
    topic: "AI & Engineering",
    readTime: "6 min read",
    excerpt:
      "Practical patterns for moving beyond demos and wiring reliable LLM pipelines into everyday developer workflows.",
    href: "https://medium.com/@saisagarsylada",
    date: "2026",
  },
  {
    title: "Why Motion Physics Matter in Modern Web UI",
    topic: "Design Engineering",
    readTime: "5 min read",
    excerpt:
      "How damped springs, clean layout choreography, and restraint separate crisp products from noisy templates.",
    href: "https://medium.com/@saisagarsylada",
    date: "2026",
  },
  {
    title: "Automating Content Creation with Code",
    topic: "Automation",
    readTime: "7 min read",
    excerpt:
      "Using React, Remotion, Blender Python, and FFmpeg to turn repeatable creative formats into scalable pipelines.",
    href: "https://medium.com/@saisagarsylada",
    date: "2025",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: "Frontend & Design Engineering",
    summary:
      "Crisp, accessible interfaces with intentional typography, tactile matte surfaces, and smooth 60 FPS motion.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "shadcn/ui",
      "Radix UI",
    ],
  },
  {
    group: "Full-Stack & AI Automation",
    summary:
      "End-to-end web systems, developer tooling, API integrations, and automated agentic production workflows.",
    items: [
      "Node.js",
      "Python",
      "REST APIs",
      "Git & GitHub",
      "LLM Pipelines",
      "Web Scraping & Headless Chrome",
      "Prompt Systems",
    ],
  },
  {
    group: "3D, Video & Visual Storytelling",
    summary:
      "Combining code-first motion graphics and procedural Blender 3D to explain complex ideas clearly.",
    items: [
      "Blender (Python API / EEVEE)",
      "Three.js",
      "Remotion",
      "FFmpeg",
      "UI/UX Prototyping",
      "Editorial Typography",
    ],
  },
];
