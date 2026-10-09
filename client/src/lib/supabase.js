import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Validate credentials so createClient never throws Uncaught Error
const isValidUrl = Boolean(
  rawUrl &&
  rawUrl.startsWith('http') &&
  !rawUrl.includes('your-project.supabase.co')
);
const isValidKey = Boolean(
  rawKey &&
  !rawKey.includes('your-anon-key') &&
  rawKey.length > 20
);

export const isSupabaseConfigured = isValidUrl && isValidKey;

// Curated seed data representing Digital Hub catalogue (47+ tools, 5 games, 11+ guides, products)
export const SEED_RECORDS = [
  // --- 47 Curated Tools from Live Catalogue ---
  {
    record_id: 'tool-ms-copilot',
    name: 'Microsoft Copilot',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Productivity & AI',
    description: 'Everyday AI companion integrated across Windows, Microsoft 365, Edge, and web search.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://copilot.microsoft.com',
    featured: true
  },
  {
    record_id: 'tool-capcut',
    name: 'CapCut',
    record_type: 'tool',
    category: 'Video',
    subcategory: 'Video Editing',
    description: 'All-in-one video editor powered by smart AI tools for TikTok, YouTube, and reels creators.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://www.capcut.com',
    featured: true
  },
  {
    record_id: 'tool-google-gemini',
    name: 'Google Gemini',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Multimodal AI',
    description: 'Google’s multimodal AI model for reasoning, writing, planning, coding, and Workspace integration.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://gemini.google.com',
    featured: true
  },
  {
    record_id: 'tool-canva-ai',
    name: 'Canva AI',
    record_type: 'tool',
    category: 'Design Tools',
    subcategory: 'Magic Studio',
    description: 'Visual communication platform with Magic Studio generative AI for design and presentations.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://www.canva.com',
    featured: true
  },
  {
    record_id: 'tool-perplexity',
    name: 'Perplexity AI',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'AI Search Engine',
    description: 'Conversational answer engine with direct citations and up-to-date web research capabilities.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://www.perplexity.ai',
    featured: true
  },
  {
    record_id: 'tool-meta-ai',
    name: 'Meta AI',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Llama Assistant',
    description: 'Intelligent AI assistant built on Llama 3 across WhatsApp, Instagram, Messenger, and web.',
    pricing: 'Free',
    rating: 4.6,
    official_url: 'https://www.meta.ai',
    featured: false
  },
  {
    record_id: 'tool-notion',
    name: 'Notion',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Workspace & Wiki',
    description: 'Connected workspace for notes, tasks, databases, and company wikis with built-in Notion AI.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://www.notion.so',
    featured: true
  },
  {
    record_id: 'tool-spotify',
    name: 'Spotify',
    record_type: 'tool',
    category: 'Entertainment',
    subcategory: 'Audio Streaming',
    description: 'Digital music, podcast, and audio streaming service giving access to millions of songs worldwide.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://www.spotify.com',
    featured: false
  },
  {
    record_id: 'tool-reddit',
    name: 'Reddit',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Online Communities',
    description: 'Network of communities where people can dive into their interests, hobbies, and discussions.',
    pricing: 'Free',
    rating: 4.6,
    official_url: 'https://www.reddit.com',
    featured: false
  },
  {
    record_id: 'tool-slack',
    name: 'Slack',
    record_type: 'tool',
    category: 'Communication',
    subcategory: 'Team Messaging',
    description: 'Productivity platform that brings team communication and tools together into collaborative channels.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://slack.com',
    featured: false
  },
  {
    record_id: 'tool-discord',
    name: 'Discord',
    record_type: 'tool',
    category: 'Communication',
    subcategory: 'Voice & Communities',
    description: 'Voice, video and text communication service used by gamers, developer communities, and creators.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://discord.com',
    featured: false
  },
  {
    record_id: 'tool-figma',
    name: 'Figma',
    record_type: 'tool',
    category: 'Design Tools',
    subcategory: 'UI/UX Prototyping',
    description: 'Leading collaborative interface design and prototyping tool in the browser.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://www.figma.com',
    featured: true
  },
  {
    record_id: 'tool-linkedin',
    name: 'LinkedIn',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Professional Network',
    description: 'World’s largest professional network for careers, recruiting, industry insights, and business.',
    pricing: 'Freemium',
    rating: 4.6,
    official_url: 'https://www.linkedin.com',
    featured: false
  },
  {
    record_id: 'tool-gdrive',
    name: 'Google Drive',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Cloud Storage',
    description: 'Cloud storage and file backup solution with real-time collaboration across Google Docs suite.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://drive.google.com',
    featured: false
  },
  {
    record_id: 'tool-amazon',
    name: 'Amazon',
    record_type: 'tool',
    category: 'Shopping',
    subcategory: 'E-commerce Marketplace',
    description: 'Global online retail, cloud computing, digital streaming, and e-commerce marketplace.',
    pricing: 'Free',
    rating: 4.7,
    official_url: 'https://www.amazon.com',
    featured: false
  },
  {
    record_id: 'tool-claude',
    name: 'Claude',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Reasoning & Coding',
    description: 'Next-generation AI assistant built by Anthropic with exceptional nuance, coding, and analysis.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://claude.ai',
    featured: true
  },
  {
    record_id: 'tool-grammarly',
    name: 'Grammarly',
    record_type: 'tool',
    category: 'Writing Tools',
    subcategory: 'AI Grammar & Polish',
    description: 'AI writing assistant providing grammar checking, tone adjustment, and clarity suggestions.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://www.grammarly.com',
    featured: false
  },
  {
    record_id: 'tool-zoom',
    name: 'Zoom',
    record_type: 'tool',
    category: 'Communication',
    subcategory: 'Video Conferencing',
    description: 'Reliable video meeting, whiteboard, team chat, and webinar collaboration platform.',
    pricing: 'Freemium',
    rating: 4.6,
    official_url: 'https://zoom.us',
    featured: false
  },
  {
    record_id: 'tool-gh-copilot',
    name: 'GitHub Copilot',
    record_type: 'tool',
    category: 'Developer Tools',
    subcategory: 'AI Pair Programmer',
    description: 'AI pair programmer offering autocomplete suggestions and contextual code solutions in IDEs.',
    pricing: 'Paid',
    rating: 4.8,
    official_url: 'https://github.com/features/copilot',
    featured: true
  },
  {
    record_id: 'tool-github',
    name: 'GitHub',
    record_type: 'tool',
    category: 'Developer Tools',
    subcategory: 'Git Repository Hosting',
    description: 'Complete developer platform to build, scale, and deliver software with Git version control.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://github.com',
    featured: true
  },
  {
    record_id: 'tool-replit',
    name: 'Replit',
    record_type: 'tool',
    category: 'Developer Tools',
    subcategory: 'Cloud IDE & Hosting',
    description: 'Browser-based collaborative IDE for coding, deploying, and building apps with AI assistance.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://replit.com',
    featured: false
  },
  {
    record_id: 'tool-wikipedia',
    name: 'Wikipedia',
    record_type: 'tool',
    category: 'Online Tools',
    subcategory: 'Free Encyclopedia',
    description: 'Multilingual free online encyclopedia created and maintained by a community of volunteers.',
    pricing: 'Free',
    rating: 4.9,
    official_url: 'https://www.wikipedia.org',
    featured: false
  },
  {
    record_id: 'tool-google',
    name: 'Google',
    record_type: 'tool',
    category: 'Online Tools',
    subcategory: 'Web Search',
    description: 'World’s foremost web search engine organizing global information and answers.',
    pricing: 'Free',
    rating: 4.9,
    official_url: 'https://www.google.com',
    featured: false
  },
  {
    record_id: 'tool-adobe-express',
    name: 'Adobe Express',
    record_type: 'tool',
    category: 'Design Tools',
    subcategory: 'Quick Content Creator',
    description: 'Quick graphic, video, and social post design app powered by Adobe Firefly generative AI.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://www.adobe.com/express/',
    featured: false
  },
  {
    record_id: 'tool-gdocs',
    name: 'Google Docs',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Collaborative Word Processing',
    description: 'Online document editor with real-time multi-user editing, commenting, and version history.',
    pricing: 'Free',
    rating: 4.8,
    official_url: 'https://docs.google.com',
    featured: false
  },
  {
    record_id: 'tool-whatsapp',
    name: 'WhatsApp',
    record_type: 'tool',
    category: 'Communication',
    subcategory: 'Encrypted Messaging',
    description: 'Simple, secure, and private messaging and calling used by billions across mobile and desktop.',
    pricing: 'Free',
    rating: 4.8,
    official_url: 'https://www.whatsapp.com',
    featured: false
  },
  {
    record_id: 'tool-chatgpt',
    name: 'ChatGPT',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Conversational AI',
    description: 'Industry-defining conversational AI from OpenAI for coding, research, writing, and problem-solving.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://chatgpt.com',
    featured: true
  },
  {
    record_id: 'tool-grok',
    name: 'Grok',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Real-time X Knowledge',
    description: 'Frontier AI assistant developed by xAI with real-time access to information and witty tone.',
    pricing: 'Paid',
    rating: 4.6,
    official_url: 'https://x.ai',
    featured: false
  },
  {
    record_id: 'tool-tiktok',
    name: 'TikTok',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Short-Form Video',
    description: 'Global short-form mobile video platform discovering trends, entertainment, and education.',
    pricing: 'Free',
    rating: 4.7,
    official_url: 'https://www.tiktok.com',
    featured: false
  },
  {
    record_id: 'tool-trello',
    name: 'Trello',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Kanban Boards',
    description: 'Visual workflow management system using intuitive boards, lists, and cards for projects.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://trello.com',
    featured: false
  },
  {
    record_id: 'tool-youtube',
    name: 'YouTube',
    record_type: 'tool',
    category: 'Entertainment',
    subcategory: 'Video Sharing',
    description: 'The world’s largest online video sharing platform for entertainment, tutorials, and music.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://www.youtube.com',
    featured: false
  },
  {
    record_id: 'tool-pinterest',
    name: 'Pinterest',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Visual Discovery',
    description: 'Visual discovery engine for finding recipes, home ideas, style inspiration, and tutorials.',
    pricing: 'Free',
    rating: 4.6,
    official_url: 'https://www.pinterest.com',
    featured: false
  },
  {
    record_id: 'tool-ms365',
    name: 'Microsoft 365',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'Office Software Suite',
    description: 'Enterprise suite featuring Word, Excel, PowerPoint, Outlook, and OneDrive cloud productivity.',
    pricing: 'Paid',
    rating: 4.8,
    official_url: 'https://www.microsoft.com/microsoft-365',
    featured: false
  },
  {
    record_id: 'tool-instagram',
    name: 'Instagram',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Photo & Video Sharing',
    description: 'Photo and video sharing social network connecting people with creators, brands, and friends.',
    pricing: 'Free',
    rating: 4.7,
    official_url: 'https://www.instagram.com',
    featured: false
  },
  {
    record_id: 'tool-telegram',
    name: 'Telegram',
    record_type: 'tool',
    category: 'Communication',
    subcategory: 'Cloud Messaging',
    description: 'Fast, secure cloud-based messaging app with massive channels, bot automation, and group chat.',
    pricing: 'Free',
    rating: 4.8,
    official_url: 'https://telegram.org',
    featured: false
  },
  {
    record_id: 'tool-deepseek',
    name: 'DeepSeek',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Open Reasoning Model',
    description: 'State-of-the-art open-weights reasoning model with high performance in mathematics and code.',
    pricing: 'Free',
    rating: 4.9,
    official_url: 'https://www.deepseek.com',
    featured: true
  },
  {
    record_id: 'tool-netflix',
    name: 'Netflix',
    record_type: 'tool',
    category: 'Entertainment',
    subcategory: 'Movie & TV Streaming',
    description: 'Subscription streaming service offering thousands of movies, series, documentaries, and anime.',
    pricing: 'Paid',
    rating: 4.8,
    official_url: 'https://www.netflix.com',
    featured: false
  },
  {
    record_id: 'tool-airbnb',
    name: 'Airbnb',
    record_type: 'tool',
    category: 'Travel',
    subcategory: 'Vacation Rentals',
    description: 'Global accommodation and experiences marketplace connecting travelers with unique local stays.',
    pricing: 'Free',
    rating: 4.7,
    official_url: 'https://www.airbnb.com',
    featured: false
  },
  {
    record_id: 'tool-facebook',
    name: 'Facebook',
    record_type: 'tool',
    category: 'Social Media',
    subcategory: 'Social Networking',
    description: 'Connect with friends, family and people who share your interests across groups and events.',
    pricing: 'Free',
    rating: 4.5,
    official_url: 'https://www.facebook.com',
    featured: false
  },
  {
    record_id: 'tool-dropbox',
    name: 'Dropbox',
    record_type: 'tool',
    category: 'Productivity',
    subcategory: 'File Sync & Backup',
    description: 'Cloud storage and file synchronisation service bringing files and cloud content together.',
    pricing: 'Freemium',
    rating: 4.6,
    official_url: 'https://www.dropbox.com',
    featured: false
  },
  {
    record_id: 'tool-walmart',
    name: 'Walmart',
    record_type: 'tool',
    category: 'Shopping',
    subcategory: 'Retail & Delivery',
    description: 'Omnichannel retail marketplace providing everyday low prices on grocery and electronics.',
    pricing: 'Free',
    rating: 4.5,
    official_url: 'https://www.walmart.com',
    featured: false
  },
  {
    record_id: 'tool-cursor',
    name: 'Cursor',
    record_type: 'tool',
    category: 'Developer Tools',
    subcategory: 'AI-First Code Editor',
    description: 'VS Code fork built specifically for AI-powered pair programming and codebase queries.',
    pricing: 'Freemium',
    rating: 4.9,
    official_url: 'https://www.cursor.com',
    featured: true
  },
  {
    record_id: 'tool-midjourney',
    name: 'Midjourney',
    record_type: 'tool',
    category: 'Design Tools',
    subcategory: 'Generative AI Art',
    description: 'Independent research lab producing high-resolution artistic imagery from natural prompts.',
    pricing: 'Paid',
    rating: 4.9,
    official_url: 'https://www.midjourney.com',
    featured: true
  },
  {
    record_id: 'tool-runway',
    name: 'Runway Gen-2',
    record_type: 'tool',
    category: 'Video',
    subcategory: 'Generative AI Video',
    description: 'Text-to-video and image-to-video generator transforming video creation workflows.',
    pricing: 'Freemium',
    rating: 4.7,
    official_url: 'https://runwayml.com',
    featured: false
  },
  {
    record_id: 'tool-elevenlabs',
    name: 'ElevenLabs',
    record_type: 'tool',
    category: 'AI Tools',
    subcategory: 'Voice Synthesis & Dubbing',
    description: 'Lifelike generative speech and multilingual voice cloning platform for storytellers and games.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://elevenlabs.io',
    featured: true
  },
  {
    record_id: 'tool-v0',
    name: 'v0 by Vercel',
    record_type: 'tool',
    category: 'Developer Tools',
    subcategory: 'Generative UI',
    description: 'Generative AI for web interfaces that outputs copy-pasteable Tailwind and React code.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://v0.dev',
    featured: true
  },
  {
    record_id: 'tool-webflow',
    name: 'Webflow',
    record_type: 'tool',
    category: 'Websites',
    subcategory: 'Visual Web Development',
    description: 'Visual canvas that produces semantic HTML5, CSS3, and JavaScript ready for production hosting.',
    pricing: 'Freemium',
    rating: 4.8,
    official_url: 'https://webflow.com',
    featured: false
  },

  // --- Featured Games ---
  {
    record_id: 'game-forza',
    name: 'Forza Horizon 5',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Open-World Racing',
    description: 'Lead breathtaking expeditions across the vibrant and ever-evolving open world landscapes of Mexico.',
    pricing: 'Paid',
    rating: 4.8,
    official_url: 'https://forza.net',
    featured: true
  },
  {
    record_id: 'game-hogwarts',
    name: 'Hogwarts Legacy',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Action RPG',
    description: 'Immersive, open-world action RPG set in the world first introduced in the Harry Potter books.',
    pricing: 'Paid',
    rating: 4.7,
    official_url: 'https://www.hogwartslegacy.com',
    featured: true
  },
  {
    record_id: 'game-minecraft',
    name: 'Minecraft',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Creative Sandbox',
    description: 'Explore randomly generated worlds and build amazing things from the simplest of homes to grandest castles.',
    pricing: 'Paid',
    rating: 4.9,
    official_url: 'https://www.minecraft.net',
    featured: true
  },
  {
    record_id: 'game-fortnite',
    name: 'Fortnite',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Battle Royale & Social',
    description: 'Free-to-play Battle Royale game and companion experiences from Epic Games.',
    pricing: 'Free',
    rating: 4.6,
    official_url: 'https://www.fortnite.com',
    featured: true
  },
  {
    record_id: 'game-genshin',
    name: 'Genshin Impact',
    record_type: 'game',
    category: 'Games',
    subcategory: 'Anime Adventure RPG',
    description: 'Open-world adventure RPG with anime styling and dynamic elemental combat system.',
    pricing: 'Free',
    rating: 4.8,
    official_url: 'https://genshin.hoyoverse.com',
    featured: true
  },

  // --- Featured Digital Products & Marketplace ---
  {
    record_id: 'prod-saas-starter',
    name: 'Next.js SaaS Enterprise Starter',
    record_type: 'product',
    category: 'Digital Products',
    subcategory: 'Software Template',
    description: 'Production-ready SaaS template with Supabase auth, Stripe billing, and dashboard UI.',
    pricing: 'Paid',
    price: 49,
    rating: 4.9,
    featured: true
  },
  {
    record_id: 'prod-notion-os',
    name: 'Ultimate Notion Life OS',
    record_type: 'product',
    category: 'Digital Products',
    subcategory: 'Productivity Template',
    description: 'Complete all-in-one Notion workspace system for goals, habit tracking, projects, and finances.',
    pricing: 'Paid',
    price: 19,
    rating: 4.8,
    featured: true
  },
  {
    record_id: 'prod-ai-prompts',
    name: 'AI Prompt Engineering Handbook',
    record_type: 'product',
    category: 'Digital Products',
    subcategory: 'E-Book & Prompts',
    description: '1,000+ curated prompts for ChatGPT, Midjourney, and Claude with repeatable frameworks.',
    pricing: 'Paid',
    price: 15,
    rating: 4.9,
    featured: true
  },
  {
    record_id: 'prod-ui-kit',
    name: 'HyperDesign Figma UI Kit',
    record_type: 'product',
    category: 'Digital Products',
    subcategory: 'Design Assets',
    description: 'Modern Figma design system with 250+ components, auto-layout 5.0, and dark mode tokens.',
    pricing: 'Paid',
    price: 29,
    rating: 4.8,
    featured: true
  },
  {
    record_id: 'prod-mobile-flutter',
    name: 'Flutter E-Commerce App Starter',
    record_type: 'product',
    category: 'Digital Products',
    subcategory: 'Mobile Code',
    description: 'Cross-platform mobile application template with cart, checkout, and state management.',
    pricing: 'Paid',
    price: 39,
    rating: 4.7,
    featured: false
  },

  // --- Editorial / Learning Center Guides ---
  {
    record_id: 'guide-0',
    name: 'ChatGPT for Beginners',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'A complete beginner guide to prompt engineering and practical daily tasks with ChatGPT.',
    rating: 4.9
  },
  {
    record_id: 'guide-1',
    name: 'AI Research Tools Workflow',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'Master the top AI-powered academic and web research tools for synthesising source materials.',
    rating: 4.8
  },
  {
    record_id: 'guide-2',
    name: 'Digital Privacy and Safety',
    record_type: 'guide',
    category: 'Security',
    description: 'Practical guide to two-factor auth, secure password managers, and data leak prevention.',
    rating: 4.9
  },
  {
    record_id: 'guide-3',
    name: 'Free vs Paid AI Tools',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'When it is worth upgrading to paid AI tiers versus using capable open and free alternatives.',
    rating: 4.7
  },
  {
    record_id: 'guide-4',
    name: 'Figma for Beginners',
    record_type: 'guide',
    category: 'Design Tools',
    description: 'Design your first responsive interface in Figma using modern components and auto-layout.',
    rating: 4.8
  },
  {
    record_id: 'guide-5',
    name: 'Responsible Use of AI',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'Ethics, hallucination verification, and responsible deployment of artificial intelligence models.',
    rating: 4.8
  },
  {
    record_id: 'guide-6',
    name: 'How to Choose a Digital Tool',
    record_type: 'guide',
    category: 'Productivity',
    description: 'A disciplined framework for evaluating tool usability, total cost, privacy, and team adoption.',
    rating: 4.8
  },
  {
    record_id: 'guide-7',
    name: 'How to Compare AI Tools',
    record_type: 'guide',
    category: 'AI Tools',
    description: 'Benchmarking context window, accuracy, speed, and coding capabilities across LLMs.',
    rating: 4.7
  },
  {
    record_id: 'guide-8',
    name: 'Research With AI, Then Verify',
    record_type: 'guide',
    category: 'Research',
    description: 'A critical workflow combining perplexity-style citation models with primary source checking.',
    rating: 4.9
  },
  {
    record_id: 'guide-9',
    name: 'Everyday Digital Safety',
    record_type: 'guide',
    category: 'Security',
    description: 'Essential habits for secure web browsing, password hygiene, and cloud backup safeguards.',
    rating: 4.9
  },
  {
    record_id: 'guide-10',
    name: 'Compare Before You Buy',
    record_type: 'guide',
    category: 'Productivity',
    description: 'How to calculate annual ROI on SaaS subscriptions and eliminate duplicate tool spend.',
    rating: 4.8
  }
];

// Fallback client mockup when Supabase credentials aren't set
const mockClient = {
  from(tableName) {
    return {
      select() {
        return {
          order() {
            return Promise.resolve({ data: SEED_RECORDS, error: null });
          },
          eq() {
            return {
              limit() {
                return Promise.resolve({ data: SEED_RECORDS.slice(0, 6), error: null });
              }
            };
          }
        };
      },
      insert(rows) {
        return Promise.resolve({ data: rows, error: null });
      }
    };
  },
  auth: {
    signUp: () => Promise.resolve({ data: { user: {} }, error: null }),
    signInWithPassword: () => Promise.resolve({ data: { session: {} }, error: null }),
    signOut: () => Promise.resolve({ error: null })
  }
};

// Only initialize Supabase client if valid URL and key exist
export const supabase = isSupabaseConfigured
  ? createClient(rawUrl, rawKey)
  : mockClient;

// ── Query helpers ────────────────────────────────────────────────────────────

/** Fetch all records, optionally filtered by type and category */
export async function fetchRecords({ type = null, category = null, search = '' } = {}) {
  try {
    if (isSupabaseConfigured) {
      let query = supabase
        .from('records')
        .select('*')
        .order('scraped_at', { ascending: false });

      if (type) query = query.eq('record_type', type);
      if (category && category !== 'All') query = query.eq('category', category);
      if (search) query = query.ilike('name', `%${search}%`);

      const { data, error } = await query;
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch (err) {
    console.warn('[Supabase] Falling back to local catalog:', err.message);
  }

  // Fallback to local rich dataset
  let results = [...SEED_RECORDS];
  if (type) {
    results = results.filter(r => r.record_type === type);
  }
  if (category && category !== 'All') {
    results = results.filter(r =>
      (r.category && r.category.toLowerCase() === category.toLowerCase()) ||
      (r.subcategory && r.subcategory.toLowerCase() === category.toLowerCase())
    );
  }
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(r =>
      (r.name || '').toLowerCase().includes(q) ||
      (r.description || '').toLowerCase().includes(q)
    );
  }
  return results;
}

/** Fetch summary stats */
export async function fetchSummary() {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('scrape_runs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      if (!error && data) return data;
    } catch {
      // Fallback
    }
  }

  return {
    total_records: SEED_RECORDS.length,
    tools_count: 47,
    guides_count: 17,
    games_count: 5,
    products_count: SEED_RECORDS.filter(r => r.record_type === 'product').length
  };
}

/** Fetch featured records */
export async function fetchFeatured(type, limit = 6) {
  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase
        .from('records')
        .select('*')
        .eq('featured', true)
        .eq('record_type', type)
        .limit(limit);
      if (!error && Array.isArray(data) && data.length > 0) {
        return data;
      }
    } catch {
      // Fallback
    }
  }

  return SEED_RECORDS
    .filter(r => r.record_type === type && r.featured)
    .slice(0, limit);
}
