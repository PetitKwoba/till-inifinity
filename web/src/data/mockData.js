export const currentUser = {
  name: 'Emma Carter',
  age: 27,
  city: 'Salt Lake City, UT',
  avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
  completion: 86,
  verified: true,
  headline: 'Looking for faith, effort, and a real plan to meet.',
  prompt: 'A Sunday afternoon I love: family dinner, a walk, and a good conversation.',
  standards: ['Temple marriage', 'Active member', 'Service'],
  faith: {
    mission: 'Served in Brazil Sao Paulo North',
    calling: 'Relief Society teacher',
    templeRecommend: 'Current',
    testimony: 'I want a relationship where faith shows up in small daily choices.'
  }
};

export const profiles = [
  {
    id: 1,
    name: 'Sarah',
    age: 26,
    location: 'Provo, UT',
    distance: '8 miles away',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
    compatibility: 94,
    prompt: 'A good weekend has a temple session, tacos, and a hike that ends before sunset.',
    tags: ['Temple focused', 'RM', 'Teacher', 'Hiking'],
    likedYou: true,
    online: 'Active now'
  },
  {
    id: 2,
    name: 'Michael',
    age: 29,
    location: 'Salt Lake City, UT',
    distance: '22 miles away',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
    compatibility: 91,
    prompt: 'I am happiest when I am cooking for people, planning a road trip, or serving quietly.',
    tags: ['Service', 'Engineer', 'Active member', 'Food'],
    likedYou: true,
    online: 'Active today'
  },
  {
    id: 3,
    name: 'Rachel',
    age: 27,
    location: 'Draper, UT',
    distance: '18 miles away',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    compatibility: 89,
    prompt: 'I care about direct communication, family dinner, and making Sunday feel peaceful.',
    tags: ['Family goals', 'Choir', 'Temple focused', 'Books'],
    likedYou: false,
    online: 'Online yesterday'
  },
  {
    id: 4,
    name: 'David',
    age: 31,
    location: 'Orem, UT',
    distance: '12 miles away',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
    compatibility: 87,
    prompt: 'My ideal date is simple: a walk, good questions, and no pressure to perform.',
    tags: ['Institute', 'Runner', 'RM', 'Outdoor'],
    likedYou: true,
    online: 'Active this week'
  },
  {
    id: 5,
    name: 'Emily',
    age: 25,
    location: 'Lehi, UT',
    distance: '27 miles away',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80',
    compatibility: 85,
    prompt: 'I want a relationship where kindness is normal and effort is consistent.',
    tags: ['Graduate student', 'Service', 'Family goals', 'Music'],
    likedYou: false,
    online: 'Active today'
  }
];

export const initialMatches = [
  {
    id: 101,
    profileId: 1,
    unread: 2,
    last: 'That sounds like a great Sunday.',
    time: '8m',
    messages: [
      { id: 1, type: 'received', text: 'Hi Emma, your hiking photo made me smile.' },
      { id: 2, type: 'sent', text: 'Thanks. I am always looking for trails worth the early alarm.' },
      { id: 3, type: 'received', text: 'That sounds like a great Sunday.' }
    ]
  },
  {
    id: 102,
    profileId: 2,
    unread: 0,
    last: 'I have a service project idea.',
    time: '1h',
    messages: [
      { id: 1, type: 'received', text: 'I noticed you like service projects.' },
      { id: 2, type: 'received', text: 'I have a service project idea.' }
    ]
  }
];

export const events = [
  {
    id: 201,
    title: 'Salt Lake Temple Grounds Walk',
    category: 'temple',
    date: 'Friday, 7:00 PM',
    location: 'Temple Square',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80',
    description: 'A low-pressure group walk followed by dessert nearby.',
    attendees: 18,
    limit: 24,
    status: 'approved',
    source: 'official',
    badges: ['Host verified']
  },
  {
    id: 202,
    title: 'Food Bank Volunteer Day',
    category: 'service',
    date: 'Saturday, 9:30 AM',
    location: 'Utah Food Bank',
    image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80',
    description: 'Serve together, then grab lunch with the group.',
    attendees: 12,
    limit: 20,
    status: 'approved',
    source: 'community',
    badges: ['Approved']
  },
  {
    id: 203,
    title: 'Weekly FHE Game Night',
    category: 'fhe',
    date: 'Monday, 7:30 PM',
    location: 'Institute Building',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    description: 'Board games, snacks, and a short spiritual thought.',
    attendees: 31,
    limit: 40,
    status: 'approved',
    source: 'community',
    badges: ['Limited seats']
  },
  {
    id: 204,
    title: 'Sunset Hike',
    category: 'outdoor',
    date: 'Thursday, 6:00 PM',
    location: 'Y Mountain Trailhead',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    description: 'A moderate group hike with plenty of time to talk.',
    attendees: 9,
    limit: 16,
    status: 'approved',
    source: 'community',
    badges: ['Approved']
  }
];

export const moderationItems = [
  {
    id: 'report-1',
    queue: 'reports',
    title: 'Pressure to move off-platform',
    subject: 'Report on Michael',
    reason: 'User says a match pushed for private payment and outside contact.',
    risk: 'High',
    history: '1 prior warning, 2 reports this month',
    status: 'open',
    notes: ['Needs senior review if payment request is confirmed.']
  },
  {
    id: 'profile-1',
    queue: 'profiles',
    title: 'Profile authenticity review',
    subject: 'New account: Daniel R.',
    reason: 'Profile photo quality is low and bio repeats common scam language.',
    risk: 'Medium',
    history: 'New account, no matches yet',
    status: 'open',
    notes: ['Ask for fresh verification photo before approval.']
  },
  {
    id: 'photo-1',
    queue: 'photos',
    title: 'Photo review',
    subject: 'Uploaded profile image',
    reason: 'Image may not clearly show the member.',
    risk: 'Low',
    history: 'No prior reports',
    status: 'open',
    notes: ['Request a clearer primary photo.']
  },
  {
    id: 'escalation-1',
    queue: 'escalations',
    title: 'Large private-location activity',
    subject: 'After-hours cabin retreat',
    reason: 'Large attendee cap, overnight setting, and private location.',
    risk: 'Critical',
    history: 'Escalated from Event Moderator',
    status: 'open',
    notes: ['Senior moderator or admin approval required.']
  }
];

export const dateIdeas = [
  { title: 'Temple grounds walk', copy: 'Meet near the visitor center, walk the grounds, then get dessert nearby.', meta: ['Low pressure', '60 min', 'Public'] },
  { title: 'Service plus lunch', copy: 'Volunteer at a food bank shift, then talk over a quick lunch.', meta: ['Service', 'Weekend', 'Group friendly'] },
  { title: 'Bookstore question game', copy: 'Each person picks a book that explains something about them.', meta: ['Conversation', 'Budget', 'Easy'] }
];

export const premiumPerks = [
  'Unlimited likes',
  'Advanced filters',
  'Interested In You',
  'Spotlight Profile',
  'First Messages',
  'Private Browse',
  'Second Look',
  'Read receipts'
];

export const safetyTips = [
  'Meet in a public place for early dates.',
  'Tell a trusted friend where you are going.',
  'Keep financial information private.',
  'Use report and block tools for pressure, harassment, or scams.',
  'Trust your instincts and leave if something feels wrong.',
  'Avoid moving conversations off-platform too quickly.',
  'Verify profile details before making plans.',
  'Use group activities when you want extra comfort.'
];

export const communityStandards = [
  'Be honest about identity, intent, and relationship status.',
  'Use respectful language and avoid pressure or manipulation.',
  'Keep photos modest, current, and authentic.',
  'Respect boundaries around faith, family, and personal pace.',
  'Report fake accounts, spam, harassment, or unsafe behavior.'
];
