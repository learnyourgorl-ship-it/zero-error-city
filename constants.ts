import { Issue, IssueStatus } from './types';

export const CHENNAI_CENTER = { lat: 12.980, lng: 80.220 }; // Roughly near city center

export const ADMIN_EMAILS = [
  'learnyourgorl@gmail.com',
  'lingeshwaranssmani@gmail.com',
  'moslin0362@violetcollege.co.in',
  'estherlucky307@gmail.com',
  'dinesh20071226@gmail.com',
  'akashgayathri142@gmail.com',
  'lingesh4206esiva@gmail.com'
];

export const MOCK_ISSUES: Issue[] = [
  {
    id: 'ISS-001',
    type: 'Pothole',
    description: 'Large pothole causing traffic slowdown near Phoenix Marketcity.',
    locationName: 'Velachery Main Rd',
    coordinates: { lat: 12.975, lng: 80.220 },
    status: IssueStatus.NEW,
    // Image of a damaged road/pothole
    imageUrl: 'https://static.vecteezy.com/system/resources/previews/024/963/421/non_2x/the-texture-of-cracked-old-asphalt-large-pothole-in-country-asphalt-road-free-photo.jpg',
    createdAt: '2025-10-25T10:00:00Z',
    updatedAt: '2025-10-25T10:00:00Z',
    author: 'Other',
    assignedAuthority: 'Highways Department (Div 12)',
    deadline: '2025-11-01',
    comments: [],
    timeline: [
      { status: 'Submitted', date: 'Oct 25, 10:00 AM', description: 'Report submitted by citizen', active: true },
    ]
  },
  {
    id: 'ISS-002',
    type: 'Streetlight Failure',
    description: 'Entire row of streetlights out near the railway station.',
    locationName: 'Tambaram East',
    coordinates: { lat: 12.924, lng: 80.128 },
    status: IssueStatus.IN_PROGRESS,
    // Image of a streetlight at night
    imageUrl: 'https://hyderabadmail.com/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-27-at-8.20.41-PM.jpeg',
    createdAt: '2025-10-20T18:30:00Z',
    updatedAt: '2025-10-22T09:00:00Z',
    author: 'Me',
    assignedAuthority: 'TNEB Tambaram Section',
    deadline: '2025-10-23',
    comments: [],
    timeline: [
      { status: 'Submitted', date: 'Oct 20, 6:30 PM', description: 'Report submitted', active: true },
      { status: 'Assigned', date: 'Oct 21, 10:00 AM', description: 'Assigned to Ward 42 Engineer', active: true },
      { status: IssueStatus.IN_PROGRESS, date: 'Oct 22, 09:00 AM', description: 'Repair crew dispatched', active: true },
    ]
  },
  {
    id: 'ISS-003',
    type: 'Garbage Dump',
    description: 'Illegal garbage dumping on the roadside.',
    locationName: 'ECR, Palavakkam',
    coordinates: { lat: 12.960, lng: 80.260 },
    status: IssueStatus.RESOLVED,
    // Image of waste/garbage
    imageUrl: 'https://img.timesnownews.com/story/1545372081-Plastic_waste_road.jpg',
    // Clean street image
    resolvedImageUrl: 'https://www.shutterstock.com/image-photo/new-delhi-india-may-18-260nw-1977153149.jpg',
    createdAt: '202510-15T08:00:00Z',
    updatedAt: '2025-10-18T14:00:00Z',
    resolvedAt: '2025-10-18T14:00:00Z',
    author: 'Me',
    assignedAuthority: 'Zone 13 Sanitation Officer',
    deadline: '2025-10-18',
    comments: [],
    timeline: [
      { status: 'Submitted', date: 'Oct 15, 8:00 AM', description: 'Report submitted', active: true },
      { status: 'Assigned', date: 'Oct 16, 11:00 AM', description: 'Assigned to Sanitation Dept', active: true },
      { status: IssueStatus.RESOLVED, date: 'Oct 18, 02:00 PM', description: 'Garbage cleared', active: true },
    ]
  },
  {
    id: 'ISS-004',
    type: 'Water Leakage',
    description: 'Pipe burst flooding the street corner.',
    locationName: 'Adyar, Gandhi Nagar',
    coordinates: { lat: 13.006, lng: 80.256 },
    status: IssueStatus.NEW,
    // Image of water pipe/leak
    imageUrl: 'https://images.unsplash.com/photo-1515263156828-56041a79f649?q=80&w=600&auto=format&fit=crop',
    createdAt: '2023-10-26T07:15:00Z',
    updatedAt: '2023-10-26T07:15:00Z',
    author: 'Other',
    assignedAuthority: 'Metro Water (CMWSSB)',
    deadline: '2023-10-27',
    comments: [],
    timeline: [
        { status: 'Submitted', date: 'Oct 26, 7:15 AM', description: 'Report submitted', active: true }
    ]
  },
  {
    id: 'ISS-005',
    type: 'Broken Footpath',
    description: 'Paver blocks missing, dangerous for pedestrians.',
    locationName: 'T. Nagar',
    coordinates: { lat: 13.040, lng: 80.230 },
    status: IssueStatus.DISPUTED,
    // Image of paving/construction
    imageUrl: 'https://images.unsplash.com/photo-1584463635293-9c869e9f291e?q=80&w=600&auto=format&fit=crop',
    resolvedImageUrl: 'https://images.unsplash.com/photo-1625732296720-333dd3b37343?q=80&w=600&auto=format&fit=crop',
    createdAt: '2023-10-10T12:00:00Z',
    updatedAt: '2023-10-25T16:00:00Z',
    resolvedAt: '2023-10-24T17:00:00Z',
    author: 'Other',
    assignedAuthority: 'Zone 10 Engineering Dept',
    deadline: '2023-10-24',
    comments: [
        { id: 'c1', author: 'Citizen', text: 'The work is incomplete. Only half the blocks are fixed.', date: 'Oct 25, 4:00 PM' }
    ],
    timeline: [
      { status: 'Submitted', date: 'Oct 10, 12:00 PM', description: 'Report submitted', active: true },
      { status: IssueStatus.RESOLVED, date: 'Oct 24, 05:00 PM', description: 'Marked resolved by contractor', active: true },
      { status: IssueStatus.DISPUTED, date: 'Oct 25, 04:00 PM', description: 'Citizen raised dispute: Work incomplete', active: true },
    ]
  }
];