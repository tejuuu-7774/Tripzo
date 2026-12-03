export const destinations = [
  {
    name: "Udaipur",
    country: "India",
    image: "/images/hero-udaipur.jpg",
    note: "Lakeside mornings and palace light",
    tag: "Culture & calm",
  },
  {
    name: "Kyoto",
    country: "Japan",
    image: "/images/destination-kyoto.jpg",
    note: "Temple lanes and autumn colour",
    tag: "Slow travel",
  },
  {
    name: "Amalfi",
    country: "Italy",
    image: "/images/destination-amalfi.jpg",
    note: "Cliff roads and lemon-scented days",
    tag: "Coastal escape",
  },
] as const;

export const stays = [
  {
    name: "Saffron Courtyard",
    location: "Jaipur, Rajasthan",
    image: "/images/stay-jaipur.jpg",
    price: "₹8,450",
    rating: "4.9",
    reviews: "Demo score · 126 reviews",
    detail: "Restored haveli · Breakfast included",
  },
  {
    name: "Casa Sol",
    location: "Assagao, Goa",
    image: "/images/stay-goa.jpg",
    price: "₹11,800",
    rating: "4.8",
    reviews: "Demo score · 94 reviews",
    detail: "Private pool · Flexible cancellation",
  },
  {
    name: "Mori House",
    location: "Kyoto, Japan",
    image: "/images/stay-kyoto.jpg",
    price: "₹15,900",
    rating: "4.9",
    reviews: "Demo score · 81 reviews",
    detail: "Garden ryokan · Tea service",
  },
] as const;

export const planningSteps = [
  {
    title: "Start with a feeling",
    copy: "Search by place, dates, or the kind of trip you need. Tripzo keeps inspiration and practical options together.",
  },
  {
    title: "Compare without the clutter",
    copy: "See complete demo prices, useful policies, route trade-offs, and saved favourites in one considered view.",
  },
  {
    title: "Shape one connected trip",
    copy: "Bring stays, flights, and experiences into an itinerary that remains easy to review and change.",
  },
] as const;
