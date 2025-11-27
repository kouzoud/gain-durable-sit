export interface News {
    id: string;
    title: string;
    summary: string;
    content: string;
    image: string;
    date: Date;
    category: 'terrain' | 'portrait' | 'event' | 'resource';
    oddGoals: number[];
    region?: string;
    author?: string;
  }
  
  
  export interface Partner {
    id: string;
    name: string;
    logo: string;
    category: 'public' | 'private' | 'ngo' | 'academic';
    description: string;
    website?: string;
    collaboration?: string;
  }

  export interface Project {
    id: string;
    title: string;
    description: string;
    image: string;
    oddGoals: number[];
    impact: {
      label: string;
      value: number;
      unit: string;
    }[];
    status: 'ongoing' | 'completed' | 'planned';
    location?: string;
  }

  export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    photo: string;
    linkedin?: string;
  }
