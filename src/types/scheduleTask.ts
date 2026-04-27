export type ScheduleTask = {
  _id: string;
  id: string;
  title: string;
  area: string;
  areas: { _id?: string; id?: string; value?: string; name: string }[];
  status: string;
  time: string;
  dates: string[];
  startDate: string;
  endDate: string;
  createdAt: string;
  description: string;
};
