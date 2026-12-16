export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
}

export interface AudienceItem {
  id: 'Business Owners' | 'Brands' | 'Content Creators';
  title: string;
  summary: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'AI Video Production',
    summary: 'Studio-grade brand films and visual campaigns produced with speed and precision.',
  },
  {
    number: '02',
    title: 'UGC Ads',
    summary: 'High-converting creator-style ad creative built to capture attention and drive action.',
  },
  {
    number: '03',
    title: 'Social Media Content',
    summary: 'Consistent short-form and editorial storytelling tailored to your brand voice.',
  },
  {
    number: '04',
    title: 'Video Editing',
    summary: 'Refined pacing, color, and sound design that elevate every frame into authority.',
  },
  {
    number: '05',
    title: 'Brand Growth Strategy',
    summary: 'A focused 90-day creative roadmap aligning content output with measurable growth.',
  },
];

export const AUDIENCES: AudienceItem[] = [
  {
    id: 'Business Owners',
    title: 'Business Owners',
    summary: 'Turn attention into consistent inbound demand without managing production yourself.',
  },
  {
    id: 'Brands',
    title: 'Brands',
    summary: 'Elevate visual presence with cohesive campaigns, modern aesthetics, and scalable video.',
  },
  {
    id: 'Content Creators',
    title: 'Content Creators',
    summary: 'Multiply output and polish your creative direction without burning out on editing.',
  },
];

export const CONTACT_INFO = {
  email: 'aivisostudio24@gmail.com',
  instagramHandle: '@aivisostudio',
  instagramUrl: 'https://instagram.com/aivisostudio',
};
