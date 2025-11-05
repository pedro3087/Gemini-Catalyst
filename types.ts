
export type AppView = 'chat' | 'image' | 'campaign';

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface CampaignData {
  subject: string;
  body: string;
  imageUrl: string;
}
