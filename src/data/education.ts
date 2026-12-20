export type EducationItem = {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
};

export const education: EducationItem[] = [
  {
    id: "btech-ceb",
    degree: "B.Tech",
    institution: "College of Engineering Bhubaneswar",
    location: "Odisha",
    startDate: "Jul 2018",
    endDate: "Jun 2022",
  },
];
