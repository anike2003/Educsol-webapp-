export interface SchoolT {
  id: string;
  name: string;
  code: string;
  location: string;
  email: string;
  phone: string;
  imageUrl?: string;
  status: "active" | "inactive";
  stats: {
    students: number;
    teachers: number;
    classes: number;
  };
}

export const schools: SchoolT[] = [
  {
    id: "sch_001",
    name: "Greenwood High School",
    code: "GHS",
    location: "Lagos, Nigeria",
    email: "info@greenwood.edu",
    phone: "+234 801 234 5678",
    status: "active",
    imageUrl: "/images/house-icon.png",
    stats: {
      students: 420,
      teachers: 28,
      classes: 18,
    },
  },
  {
    id: "sch_002",
    name: "Sunrise Academy",
    code: "SRA",
    location: "Abuja, Nigeria",
    email: "admin@sunrise.edu",
    phone: "+234 809 876 5432",
    status: "active",
    imageUrl: "/images/house-icon.png",
    stats: {
      students: 310,
      teachers: 22,
      classes: 14,
    },
  },
  {
    id: "sch_003",
    name: "Kingsway College",
    code: "KWC",
    location: "Ibadan, Nigeria",
    email: "contact@kingsway.edu",
    phone: "+234 803 456 7890",
    status: "active",
    stats: {
      students: 510,
      teachers: 35,
      classes: 20,
    },
  },
];
