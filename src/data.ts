import { Article, Author, StandingsRow, WeatherCity, VideoItem } from './types';

export const mockAuthors: Author[] = [
  {
    id: 'author-1',
    name: 'Louis Hoebregts',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Marketing',
    followers: '27 post',
    articlesCount: 27
  },
  {
    id: 'author-2',
    name: 'Maria Gonzales',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Programmer',
    followers: '34 post',
    articlesCount: 34
  },
  {
    id: 'author-3',
    name: 'Kenji Takahashi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Designer',
    followers: '15 post',
    articlesCount: 15
  },
  {
    id: 'author-4',
    name: 'Amina El-Sayed',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Financial',
    followers: '42 post',
    articlesCount: 42
  },
  {
    id: 'author-5',
    name: 'Carlos Mendoza',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Administrative',
    followers: '19 post',
    articlesCount: 19
  },
  {
    id: 'author-6',
    name: 'Sofia Petrov',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'CEO',
    followers: '28 post',
    articlesCount: 28
  },
  {
    id: 'author-7',
    name: 'Nina Johansson',
    avatar: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Content Lead',
    followers: '33 post',
    articlesCount: 33
  },
  {
    id: 'author-8',
    name: 'Ethan Nguyen',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80',
    role: 'Editor',
    followers: '21 post',
    articlesCount: 21
  }
];

export const teamMembers = [
  {
    name: 'Behzad Pashaei',
    role: 'Designer',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Cassie Evans',
    role: 'Programmer',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Louis Hoebregts',
    role: 'Marketing',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Patricia',
    role: 'Administrative',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'James Hoebregts',
    role: 'CEO',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&h=300&q=80'
  },
  {
    name: 'Jon Kantner',
    role: 'Financial',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&h=300&q=80'
  }
];

export const mockArticles: Article[] = [
  {
    id: 'art-1',
    title: 'The Impact of Technology on the Workplace: How Technology is Changing',
    category: 'Technology',
    author: 'Jason Francisco',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 20, 2022',
    readTime: '20 Mins',
    views: 1420,
    commentsCount: 35,
    bookmarks: 82,
    tags: ['Technology', 'Workplace', 'Innovation', 'Future'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Digital cybersecurity futuristic coding layout',
    subtitle: 'From remote collaboration platforms to automation, discover how modern work structures are adapting to high-speed advancements.',
    pullQuote: 'The physical workplace is no longer defined by geographic walls, but by the efficiency of our connected platforms.',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl nisi. Arcu cursus vitae congue mauris rhoncus aenean vel elit scelerisque. In egestas erat imperdiet sed euismod nisi porta lorem mollis. Morbi tristique senectus et netus.',
      'Mattis pellentesque id nibh tortor id aliquet lectus proin. Sapien faucibus et molestie ac feugiat sed lectus vestibulum. Ullamcorper velit sed ullamcorper morbi tincidunt ornare massa eget. Dictum varius duis at consectetur lorem. Nisi vitae suscipit tellus mauris a diam maecenas sed enim.',
      'Velit ut tortor pretium viverra suspendisse potenti nullam. Et molestie ac feugiat sed lectus. Non nisi est sit amet facilisis magna. Dignissim diam quis enim lobortis scelerisque fermentum. Odio ut enim blandit volutpat maecenas volutpat. Ornare lectus sit amet est placerat in egestas erat.'
    ],
    comments: [
      {
        id: 'c-1',
        author: 'Jon Kantner',
        authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
        date: '2022-07-15T09:30:00Z',
        content: 'This is an outstanding analysis. Remote work completely changed my perspective on team collaboration. Technology is indeed the catalyst!'
      }
    ]
  },
  {
    id: 'art-2',
    title: 'How to Spend the Perfect Day on Croatia\'s Most Magical Island',
    category: 'Sport',
    author: 'Isabella Rossi',
    authorRole: 'Travel Expert',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '15 Mins',
    views: 3450,
    commentsCount: 35,
    bookmarks: 112,
    tags: ['Travel', 'Croatia', 'Islands', 'Guide'],
    image: 'https://images.unsplash.com/photo-1505080856163-267d49b302cd?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Croatia coast line with clear turquoise ocean',
    subtitle: 'From pristine beaches to standard historical trails, find your ultimate paradise blueprint.',
    pullQuote: 'To travel is to discover that everyone is wrong about other countries.',
    content: [
      'Upon arrival, your senses will be rewarded with the pleasant scent of lemongrass oil used to clean the natural wood found throughout the room, creating a relaxing atmosphere within the space. A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine.',
      'Not How Long, But How Well You Have Lived Is The Main Thing. When you are ready to indulge your sense of excitement, check out the range of water-sports opportunities at the resort\'s on-site water-sports center. Want to leave your stress on the water? The resort has kayaks, paddleboards, or the low-key pedal boats. Snorkeling equipment is available as well, so you can experience the ever-changing undersea environment.',
      'Not only do visitors to a bed and breakfast get a unique perspective on the place they are visiting, they have options for special packages not available in other hotel settings. Bed and breakfasts can partner easily with local businesses for a smoothly organized and highly personalized vacation experience.'
    ],
    comments: [
      {
        id: 'c-2-1',
        author: 'Jon Kantner',
        authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80',
        date: '2022-07-16T10:15:00Z',
        content: 'When You Are Ready To Indulge Your Sense Of Excitement, Check Out The Range Of Water-Sports Opportunities At The Resort\'s On-Site Water-Sports Center. Want To Leave Your Stress On The Water? The Resort Has Kayaks, Paddleboards, Or The Low-Key Pedal Boats.',
        replies: [
          {
            id: 'c-2-1-1',
            author: 'Cassie Evans',
            authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80',
            date: '2022-07-16T11:00:00Z',
            content: 'A River Or A Lake Island May Be Called An Eyot Or Ait, And A Small Island Off The Coast May Be Called A Holm. Sedimentary Islands In The Ganges Delta Are Called Chars. A Grouping Of Geographically Or Geologically Related Islands, Such As The Philippines, Is Referred To As An Archipelago.'
          },
          {
            id: 'c-2-1-2',
            author: 'Behzad Pashaei',
            authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80',
            date: '2022-07-16T12:30:00Z',
            content: 'Oceanic Islands Are Often Considered To Be Islands That Do Not Sit On Continental Shelves. Other Definitions Limit The Term To Only Refer To Islands With No Past Geological Connections To A Continental Landmass. The Vast Majority Are Volcanic In Origin, Such As Saint Helena In The South Atlantic Ocean.'
          }
        ]
      },
      {
        id: 'c-2-2',
        author: 'Patricia',
        authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&h=80&q=80',
        date: '2022-07-17T09:00:00Z',
        content: 'An Island (Or Isle) Is An Isolated Piece Of Habitat That Is Surrounded By A Dramatically Different Habitat, Such As Water. Very Small Islands Such As Emergent Land Features On Atolls Can Be Called Islets, Skerries, Cays Or Keys.'
      }
    ]
  },
  {
    id: 'art-3',
    title: '12 Mobile UX Design Trends For 2018',
    category: 'Technology',
    author: 'Jon Kantner',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '12 Mins',
    views: 920,
    commentsCount: 18,
    bookmarks: 45,
    tags: ['UX', 'Mobile', 'Design', 'Trends'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A person holding a mobile smartphone in hands',
    content: [
      'Things Move Quickly In The Mobile App Universe. To Succeed In The Field of Mobile UX Design, designers need to look ahead and predict trends rather than just following existing guidelines.',
      'Gesture-driven interactions, card-based layouts, and conversational interfaces are reshaping the core ways users interact with smaller screens.'
    ],
    comments: []
  },
  {
    id: 'art-4',
    title: 'What A Disabled Squirrel Taught Me About Life, Empathy And Acceptance',
    category: 'Featured',
    author: 'James',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 12, 2022',
    readTime: '8 Mins',
    views: 1820,
    commentsCount: 22,
    bookmarks: 90,
    tags: ['Life', 'Empathy', 'Inspiration', 'Nature'],
    image: 'https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A small cute squirrel in nature',
    content: [
      'Why It Helps To Know What It\'s Like, And The Exquisite Beauty Of Empathy. Sometimes the smallest encounters in the natural world can teach us the most profound lessons about acceptance.',
      'Our little patio guest became a reminder that limitations are purely physical, and adaptability is a beautiful, universal constant.'
    ],
    comments: []
  },
  {
    id: 'art-5',
    title: 'How To Become A Master Designer',
    category: 'Culture',
    author: 'Linda',
    authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 10, 2022',
    readTime: '15 Mins',
    views: 2930,
    commentsCount: 42,
    bookmarks: 135,
    tags: ['Design', 'Art', 'Career', 'Mastery'],
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Creative workstation with color swatches and sketchbook',
    content: [
      'Many Outsiders Believe That Designers Are Unicorns, Gifted Or Special in some way. But the reality is that design is a structured discipline that is refined through constant, deliberate practice and analytical study.',
      'By focusing on layout, hierarchy, scale, contrast, and alignment, anyone can unlock the core strategies of beautiful graphic outputs.'
    ],
    comments: []
  },
  {
    id: 'art-6',
    title: 'No Boat Bottomfish: Jetty Fishing On The Washington Coast',
    category: 'Sport',
    author: 'Louis Hoebregts',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 13, 2022',
    readTime: '11 Mins',
    views: 750,
    commentsCount: 9,
    bookmarks: 14,
    tags: ['Fishing', 'Sport', 'Outdoor', 'Adventure'],
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A person fishing near ocean rocks during sunset',
    content: [
      'Cast From The Rocks To Bring Home Fresh Fish Tacos. Jetty fishing offers a cost-effective, high-yield way to experience coastal angling without expensive equipment.',
      'Washington\'s rocky shores hold rich stocks of black rockfish, greenling, and lingcod waiting for structured setups.'
    ],
    comments: []
  },
  {
    id: 'art-7',
    title: 'Becoming A Self-Driving Car & Machine Learning Engineer',
    category: 'Technology',
    author: 'Cassie Evans',
    authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 12, 2022',
    readTime: '18 Mins',
    views: 2210,
    commentsCount: 31,
    bookmarks: 104,
    tags: ['AI', 'ML', 'Cars', 'Autonomous'],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Car dashboard with interactive display navigation and AI sensors',
    content: [
      'How I Left My Full-Time Job, Studied At Udacity, And Landed A Job At BMW within a single year. It is challenging, but artificial intelligence is rewriting future mobility.',
      'From computer vision algorithms to convolutional neural networks, this career path requires deep logical and algebraic commitments.'
    ],
    comments: []
  },
  {
    id: 'art-8',
    title: 'This Free Course Can Teach You Music Programming In Javascript',
    category: 'Music',
    author: 'Patricia',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 09, 2022',
    readTime: '14 Mins',
    views: 1100,
    commentsCount: 12,
    bookmarks: 28,
    tags: ['Music', 'Coding', 'WebAudio', 'JS'],
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Sound mixer board with audio wavelengths',
    content: [
      'A Berlin-Based Music Software Company, Just Released A Free Interactive Music Course that runs right in your browser. Perfect for coders looking to synthesize their own synths.',
      'Using the native Web Audio API, learn how to build oscillators, filters, gain nodes, and dynamic step-sequencers.'
    ],
    comments: []
  },
  {
    id: 'art-9',
    title: 'How to Protect Your App With Threat Model Based On JSONDIFF',
    category: 'Business',
    author: 'Robert',
    authorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '20 Mins',
    views: 940,
    commentsCount: 6,
    bookmarks: 40,
    tags: ['Threat Model', 'JSONDIFF', 'Security'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Code on dark monitor screens representing security diffs',
    content: [
      'Browned Butter And Brown Sugar Caramel Odorless Crispy Edgesthick And Soft Centers And Metty Little Puddles Of Chocolate Y First Favorite Browned Butter Brown Sugar Caramelly Oodness.',
      'Using structural JSON analysis allows engineers to quickly flag deep configuration deltas and trace authorization drift across microservices.'
    ],
    comments: []
  },
  {
    id: 'art-10',
    title: 'Using Instagram Tawo Promote Your Brand Effectively',
    category: 'Technology',
    author: 'Admin',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '10 Mins',
    views: 520,
    commentsCount: 2,
    bookmarks: 11,
    tags: ['Social', 'Marketing', 'Instagram'],
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Social network icons on a phone screen',
    content: [
      'Visual storytelling is paramount on Instagram. Establishing a cohesive grid layout, consistent typography pairings, and using engaging micro-animations in Reels can elevate your presence.',
      'Make sure to utilize link-in-bio widgets to capture user intents and direct traffic to high-converting funnels.'
    ],
    comments: []
  },
  {
    id: 'art-11',
    title: 'Everything Developers Must Know About JSON Schema and API Specifications',
    category: 'Technology',
    author: 'Admin',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '15 Mins',
    views: 890,
    commentsCount: 4,
    bookmarks: 32,
    tags: ['API', 'JSON Schema', 'Specs'],
    image: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'API structure on a display monitor',
    content: [
      'Validating network payloads is a non-negotiable step in high-load distributed architectures.',
      'Understanding how to structure and write standard JSON schema objects prevents regression bugs and improves tooling integration.'
    ],
    comments: []
  },
  {
    id: 'art-12',
    title: 'Implementing Okta Authentication In Next.js Applications',
    category: 'Featured',
    author: 'Admin',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '18 Mins',
    views: 1120,
    commentsCount: 9,
    bookmarks: 56,
    tags: ['Auth', 'Okta', 'NextJS'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Auth security keys on screen',
    content: [
      'Securing corporate routes starts with robust identity providers like Okta.',
      'In this step-by-step tutorial, we set up Middlewares, handle tokens in secure HttpOnly cookies, and configure federated login redirects.'
    ],
    comments: []
  },
  {
    id: 'art-13',
    title: 'An Introduction To Context Propagation In JavaScript And Asynchronous Flow',
    category: 'Politics',
    author: 'Admin',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '22 Mins',
    views: 610,
    commentsCount: 5,
    bookmarks: 18,
    tags: ['JS', 'Async', 'NodeJS'],
    image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Data flow simulation',
    content: [
      'Tracking async contexts across promises or event loops can be notoriously difficult.',
      'Discover how AsyncLocalStorage in Node.js lets engineers maintain request telemetry without tedious prop drilling through nested controller layers.'
    ],
    comments: []
  },
  {
    id: 'art-14',
    title: 'Designing Better Error Messages UX: Empowering Users with Clues',
    category: 'Sport',
    author: 'Admin',
    authorImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2024',
    readTime: '8 Mins',
    views: 1280,
    commentsCount: 14,
    bookmarks: 72,
    tags: ['UX', 'Errors', 'Design'],
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'UX mockups on a desk',
    content: [
      'A bad error message leaves users feeling abandoned. Great design transforms generic alerts into logical support workflows.',
      'Offer actionable instructions, maintain a friendly tone, and provide deep links to troubleshooting options whenever possible.'
    ],
    comments: []
  },
  {
    id: 'art-15',
    title: 'House Boating On Lake Shasta: A Complete Beginners Guide',
    category: 'Music',
    author: 'James',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '15 Mins',
    views: 1430,
    commentsCount: 10,
    bookmarks: 48,
    tags: ['Lake Shasta', 'Outdoors', 'Boating'],
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Boats on water in scenic mountains',
    content: [
      'The Best Way To Spend A Long 4th Of July Weekend. Wake boarding, swimming, barbeques, and sleeping on water is the ultimate recharge.',
      'Lake Shasta boasts hundreds of miles of shoreline nested in dramatic California pine ranges.'
    ],
    comments: []
  },
  {
    id: 'art-16',
    title: 'How To Choose The Right Laptop For Programming: RAM, CPU and GPU',
    category: 'Music',
    author: 'Robert',
    authorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '12 Mins',
    views: 2840,
    commentsCount: 31,
    bookmarks: 88,
    tags: ['Hardware', 'Programming', 'Setup'],
    image: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A modern black laptop sitting on a wooden table',
    content: [
      'Choosing The Right Laptop For Programming Can Be Challenging. Many experts will tell you to focus on single-core CPU speeds, while others prioritize RAM size.',
      'We break down compilation metrics, virtualization overheads, and GPU acceleration for local LLMs and graphics pipelines.'
    ],
    comments: []
  },
  {
    id: 'art-17',
    title: 'Why Buying A New Car Makes More Sense Than Renting One Long Term',
    category: 'Music',
    author: 'Mary',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '10 Mins',
    views: 1690,
    commentsCount: 20,
    bookmarks: 39,
    tags: ['Car', 'Finance', 'Buying'],
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Sports car on high speed highway',
    content: [
      'Many Experts Will Tell You Buying Cars Used Is The Standard Path. But with modern financing options and dealership warranties, buying brand new is a strong candidate.',
      'Calculate interest amortizations, trade-in metrics, and deprecation rates to see the real numbers.'
    ],
    comments: []
  },
  {
    id: 'art-18',
    title: 'Lasagna Is But A Pasta Cake: An Unpopular Food Philosophy',
    category: 'Music',
    author: 'Jon Kantner',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 14, 2022',
    readTime: '5 Mins',
    views: 4500,
    commentsCount: 68,
    bookmarks: 198,
    tags: ['Food', 'Lasagna', 'Opinion'],
    image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A hot serving of freshly baked lasagna',
    content: [
      'Re-Envision The Description Of A Common Food From A Different Perspective. It is a pasta cake, styled with sheets of wheat flour, ragu, and layers of rich cheese.',
      'Think about it: it is structured, layered, baked in an oven, and served in square slices. Lasagna is a cake, period.'
    ],
    comments: []
  },
  {
    id: 'art-19',
    title: 'The Rise Of Dark Mode In Mobile Applications and User Eye Fatigue',
    category: 'Entertainment',
    author: 'Maya Chen',
    authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 5, 2022',
    readTime: '14 Mins',
    views: 3120,
    commentsCount: 15,
    bookmarks: 142,
    tags: ['Dark Mode', 'Mobile', 'UI UX'],
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'People working on laptop at night',
    content: [
      'Dark Mode Is Not Just A Trend; It\'s A Necessity For Many Users To Reduce Eye strain, particularly during nighttime usage.',
      'We detail the physics of blue light, pixel power efficiencies on OLED panels, and custom styling presets for warm grey canvases.'
    ],
    comments: []
  },
  {
    id: 'art-20',
    title: 'Voice User Interfaces: The Next Frontier of Conversational Hardware',
    category: 'Entertainment',
    author: 'Liam O\'Connor',
    authorImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 29, 2022',
    readTime: '16 Mins',
    views: 1950,
    commentsCount: 22,
    bookmarks: 64,
    tags: ['VUI', 'Voice', 'AI Assist'],
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Robot assistant hand close up',
    content: [
      'As Voice Assistants Become Ubiquitous, Designing Effective Voice User interfaces requires a deep understanding of natural dialog structures.',
      'We break down conversational turn-taking, parsing errors, context retention, and multi-modal feedback loops.'
    ],
    comments: []
  },
  {
    id: 'art-21',
    title: 'Designing For Accessibility: A Practical Guide For Product Managers',
    category: 'Entertainment',
    author: 'Raj Patel',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 3, 2022',
    readTime: '11 Mins',
    views: 2400,
    commentsCount: 18,
    bookmarks: 92,
    tags: ['Accessibility', 'Product', 'Design'],
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Creative team planning layout on whiteboard',
    content: [
      'Improving Accessibility In Mobile Apps Enhances Usability For Everyone. PMs play a crucial role in validating contrast guidelines, screen-reader cues, and tactile feedback.',
      'A responsive, high-contrast, keyboard-navigable applet is the standard of top-tier product execution.'
    ],
    comments: []
  },
  {
    id: 'art-22',
    title: 'Balancing Minimalism And Functionality In Modern Dashboard Panels',
    category: 'Entertainment',
    author: 'Nina Gomez',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 27, 2022',
    readTime: '13 Mins',
    views: 1800,
    commentsCount: 12,
    bookmarks: 55,
    tags: ['Minimalism', 'Dashboards', 'Fitts Law'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Dashboard mockups',
    content: [
      'Stripping Down Visuals Without Sacrificing Usability Challenges Designers daily. We discuss density thresholds, hover feedback ranges, and smart widget grouping.',
      'We analyze visual hierarchy, layout boundaries, and how to reduce cognitive overhead for users navigating complex telemetry dashboards.'
    ],
    comments: []
  },
  {
    id: 'art-23',
    title: 'Microinteractions That Delight Users: Small Feedback, Big Impact',
    category: 'Entertainment',
    author: 'Sophie Martinez',
    authorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'August 1, 2022',
    readTime: '9 Mins',
    views: 2750,
    commentsCount: 29,
    bookmarks: 110,
    tags: ['Microinteractions', 'UI', 'Motion'],
    image: 'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'A modern styled light bulb',
    content: [
      'Small Animations And Feedback Loops Create A More Engaging And Intuitive user experience.',
      'From a satisfying pull-to-refresh transition to a responsive button hover expand effect, these minute details forge a premium feel.'
    ],
    comments: []
  },
  {
    id: 'art-24',
    title: 'Personalization In Mobile Experience: Driving User Habits via Custom Feed AI',
    category: 'Entertainment',
    author: 'Ethan Zhang',
    authorImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&h=120&q=80',
    date: 'July 25, 2022',
    readTime: '15 Mins',
    views: 3100,
    commentsCount: 45,
    bookmarks: 165,
    tags: ['Personalization', 'AI', 'Engagement'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&h=450&q=80',
    imageAlt: 'Dynamic screen data visualization',
    content: [
      'Customizing Content And Interactions Based On User Behavior Drives Engagement rates through the roof.',
      'We outline notification dispatching algorithms, habit building models, and safe private local state tracking.'
    ],
    comments: []
  }
];

export const clubStandings: StandingsRow[] = [
  { rank: 1, club: 'Manchester City', gp: 38, w: 29, d: 6, l: 3, f: 99, a: 26, gd: 73, pts: 93, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490333.png' },
  { rank: 2, club: 'Liverpool', gp: 38, w: 28, d: 8, l: 2, f: 94, a: 26, gd: 68, pts: 92, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490326.png' },
  { rank: 3, club: 'Chelsea', gp: 38, w: 21, d: 11, l: 6, f: 76, a: 33, gd: 43, pts: 74, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490324.png' },
  { rank: 4, club: 'Tottenham Hotspur', gp: 38, w: 22, d: 5, l: 11, f: 69, a: 40, gd: 29, pts: 71, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490321.png' },
  { rank: 5, club: 'Arsenal', gp: 38, w: 22, d: 3, l: 13, f: 61, a: 48, gd: 13, pts: 69, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490329.png' },
  { rank: 6, club: 'Manchester United', gp: 38, w: 16, d: 10, l: 12, f: 57, a: 57, gd: 0, pts: 58, logo: 'https://cdn-icons-png.flaticon.com/128/10490/10490325.png' }
];

export const mockCities: WeatherCity[] = [
  { name: 'New York, NY', temp: 29, condition: 'Sunny', humidity: 70, windSpeed: '3 Km/h', time: 'Wednesday 04:00', bgGradient: 'from-orange-400 via-pink-500 to-indigo-600' },
  { name: 'Ankara', temp: 32, condition: 'Sunny', humidity: 41, windSpeed: '27 Km/h', time: 'Tuesday 2:00 PM', bgGradient: 'from-amber-500 to-orange-600' },
  { name: 'Alaska', temp: 16, condition: 'Rainy', humidity: 32, windSpeed: '18 Km/h', time: 'Tuesday 3:00 AM', bgGradient: 'from-teal-600 to-emerald-800' },
  { name: 'Berlin', temp: 24, condition: 'Cloudy', humidity: 50, windSpeed: '14 Km/h', time: 'Tuesday 1:00 PM', bgGradient: 'from-green-500 to-teal-700' },
  { name: 'Paris', temp: 27, condition: 'Sunny', humidity: 10, windSpeed: '14 Km/h', time: 'Tuesday 10:00 PM', bgGradient: 'from-purple-600 via-pink-600 to-rose-600' }
];

export const topVideos: VideoItem[] = [
  { id: 'v-1', title: 'Future Sports Cars Highlights', thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '02:40', category: 'Car' },
  { id: 'v-2', title: 'Smart French Bulldog Puppies', thumbnail: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '03:15', category: 'Animal' },
  { id: 'v-3', title: 'Synth Programming Course', thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '14:20', category: 'Music' },
  { id: 'v-4', title: 'Gourmet Pasta Baking Masterclass', thumbnail: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '05:10', category: 'Food' },
  { id: 'v-5', title: 'Deep Noise Cancelling Headphones Review', thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '08:45', category: 'Technology' },
  { id: 'v-6', title: 'Exploring Scenic Croatia Islands', thumbnail: 'https://images.unsplash.com/photo-1505080856163-267d49b302cd?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '06:30', category: 'Sport' },
  { id: 'v-7', title: 'Puppy Training Basics', thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '04:12', category: 'Animal' },
  { id: 'v-8', title: 'Tokyo Gaming Center Neon Nights', thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/movie.mp4', duration: '07:22', category: 'Entertainment' },
  { id: 'v-9', title: 'Dynamic Concert Crowd Syncing', thumbnail: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=150&h=150&q=80', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', duration: '09:05', category: 'Music' }
];

export const breakingNews = [
  "Hot-trick hero Lionel Messi back in action for Argentina with a stunning performance!",
  "The first stage of the 2026 World Cup starts in North America next month.",
  "New breakthrough in machine learning algorithms promises 40% reduction in server-side cooling costs.",
  "Popular tech conferences announce hybrid virtual platforms for the upcoming winter summit."
];
