export interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      high: {
        url: string;
      };
    };
    publishedAt: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'Open' | 'Internal' | 'Completed';
  tags: string[];
}

export interface Publication {
  id: string;
  title: string;
  year: number;
  authors: string;
  venue: string;
  type: 'Journal' | 'Conference' | 'Book Chapter';
  link?: string;
}
