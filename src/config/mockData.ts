import type { Product, UserProfile } from "../types";

export const mockProducts: Product[] = [
  {
    id: "p1",
    name: "Titan Wearables",
    description:
      "The Titan Wearables CRM for their trip to Greece is a centralized system that efficiently manages and notifies associate managers, senior employees, and vendors. It serves as a communication hub, facilitating the exchange of notifications, updates, and messages among stakeholders. Additionally, the CRM allows for the secure upload and storage of vital travel documents, including tickets, visa details, and room reservations. It streamlines event planning, task assignment, and data analytics, ensuring a well-organized and informed approach to the trip. Access control features restrict sensitive information to authorized personnel, enhancing overall trip management.",
  },
  {
    id: "p2",
    name: "Xcruit",
    description:
      "Xcruit not only aims to connect Job Seekers to career opportunities but also ensures they are equipped with information and resources to help them be the most productive they can be. We continue to create a bridge between businesses and primed Talents in every part of the world by harnessing the power of AI to increase capabilities and help reinvent hiring and recruitment through technology.",
  },
  {
    id: "p3",
    name: "OQSIS",
    description:
      "Oqsis is a web page which can be used for the proper and genuine assessment of an organisational excellence in its any operational domain. The webpage particularly helps the corporate companies by assigning index values for their respective activities. The assessment of the organisation will be conducted from the lower levels of the work group to the organisational level. The webpage could be relied on, in order to get a true assessment which cannot be manipulated or altered by any means.",
  },
];

export const mockUserProfile: UserProfile = {
  name: "Arunabh P",
  location: "Kerala",
  about:
    "Frontend Developer with 4 years of experience building modern web applications using React.js and Next.js. I focus on creating scalable, performant, and user-friendly interfaces. Experienced in JavaScript, TypeScript, Redux, Tailwind CSS, and Material Ui",
};
