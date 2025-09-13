export const CARD_DATA = [
  {
    id: 1,
    title: "WAN 2.2 Image Generation",
    description:
      "Experience lightning-fast load times and seamless operations with our cutting-edge optimization technology. Our platform is engineered with advanced caching mechanisms.",
    imageUrl:
      "https://images.unsplash.com/photo-1619456145949-5a8c612d1af2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "FLUX.1 Krea",
    description:
      "Navigate effortlessly through our thoughtfully designed interface that puts user experience at the forefront. Every button, menu, and feature has been carefully crafted.",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1682689380891-9221b86883d4?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Secure",
    description:
      "Your data's security is our top priority, protected by enterprise-grade encryption, multi-factor authentication, and advanced threat detection systems.",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1682124651258-410b25fa9dc0?q=80&w=1321&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Customizable",
    description:
      "Tailor every aspect of your experience to match your unique requirements and preferences with our comprehensive customization engine. From personalized dashboards.",
    imageUrl:
      "https://images.unsplash.com/photo-1583321500900-82807e458f3c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    title: "24/7 Support",
    description:
      "Access round-the-clock assistance from our dedicated team of experts who are committed to your success. Our comprehensive support system includes live chat.",
    imageUrl:
      "https://plus.unsplash.com/premium_photo-1694822449585-a2444c288b96?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "Scalable",
    description:
      "Future-proof your operations with our infinitely scalable infrastructure that grows seamlessly alongside your business expansion. Built on cloud-native architecture.",
    imageUrl:
      "https://images.unsplash.com/photo-1522252234503-e356532cafd5?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
] as const;

export type Card_Details = (typeof CARD_DATA)[number];
