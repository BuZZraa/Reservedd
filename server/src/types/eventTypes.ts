export type EventType = {
  title: string;
  description?: string;
  price: number;
  location?: string;
  images?: string[];
  max_participants: number;
  user_id: string;
  start_date: Date;
  end_date: Date;
};
