
export const APP_COLORS = {
  primary: "#13ec13",
  background: "#102210",
  surface: "#162b16",
  card: "#182c18",
  textSecondary: "#92c992"
};

export const MOCK_PLANTS = [
  {
    id: "1",
    name: "Fiddle Leaf Fig",
    species: "Ficus lyrata",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKqmudGy2nIVOORAW2duR5LXfZkYd7G4nadGMEUDS_OOK4H66VxHijE98LSzuekxjHVZQIYkIToy_9cajX91LMzKq8Mj7YQ-P3TM9DedC9PC_Maxhi1C1jHuPqp7ziaYtKosxmIn52n_5YuG9Vk3HIxLM9Sr-ev9NjMg2y_yGXA1YhxaaXXkgis33bjQkDrytejfYpqpjWHQG8TgOK908xKJ7ZlRZWL_ltU7iqvB2yOsB5v7qxhkwZxxeLV7dfLw45h8s-1AwmpxH-",
    wateringFrequency: "Weekly",
    sunlight: "Bright, indirect",
    nextWatering: "In 2 days",
    health: 85,
    nutritionStatus: 'Excellent' as const
  },
  {
    id: "2",
    name: "Snake Plant",
    species: "Sansevieria",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJ79ykW5VF7iiihxXaP_xGcEeATGSZLaWViOgMJDNu_yp6T-FuIkxWAU9SFJ2GOBZUUKVEG1hu_R8iFDJeuJYXz-cprqiM1IPjwllg2R7XV4BK2xe7z_hOP3wPX_SNJx4Ifi4KEfqpN8WgMK3MwmwmLmYiZfahkSWfU7D-Z95ZixATa3AhMsoPIMnhI-vL8NSDTBiyPpuG4kjwPTIFJ_MZLOMmUFtk2lNOz8EI2f6QluYfTnnAWOPdUG16-H6L33UjFZ2bmuoaoj85",
    wateringFrequency: "Every 2 weeks",
    sunlight: "Low to bright",
    nextWatering: "In 5 days",
    health: 92,
    nutritionStatus: 'Excellent' as const
  },
  {
    id: "3",
    name: "Monstera",
    species: "Monstera Deliciosa",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVw50qR2RQsUzgmdlXa5uLAXZFF9SvCSGJaIgiEy9H_rxQTVQ1r2GKCgsS8bh64nfcpphcvGcqS8EioE73DV19l8F47SAOCiieF_pLqpOekQhXz4RmYir5oTOkgYBGk-1MghRliHqOlTIoESJTUXk-gXX1pjDgjEHWHZPXDYHZaX7hIVke-QI4fO8z6Ps5NzTAi3d85ZTLOoBiXDIX9uv4dXjDZuWQx7qdIHgZui_IFY_sIZ_3b5DDrDaB8UGmF0v4eBxKOlbjL4zQ",
    wateringFrequency: "Every 10 days",
    sunlight: "Moderate",
    nextWatering: "In 1 day",
    health: 64,
    nutritionStatus: 'Fair' as const
  }
];
