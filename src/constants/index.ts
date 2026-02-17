export const sidebarLinks = [
  {
    imgURL: "/assets/icons/home.svg",
    route: "/",
    label: "Home",
  },
  {
    imgURL: "/assets/icons/wallpaper.svg",
    route: "/explore",
    label: "Explore",
  },
  {
    imgURL: "/assets/icons/people.svg",
    route: "/all-users",
    label: "People",
  },
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/saved",
    label: "Saved",
  },
  {
    imgURL: "/assets/icons/gallery-add.svg",
    route: "/create-post",
    label: "Create Post",
  },
];

export const bottombarLinks = [
  {
    imgURL: "/assets/icons/home.svg",
    route: "/",
    label: "Home",
  },
  {
    imgURL: "/assets/icons/wallpaper.svg",
    route: "/explore",
    label: "Explore",
  },
  {
    imgURL: "/assets/icons/bookmark.svg",
    route: "/saved",
    label: "Saved",
  },
  {
    imgURL: "/assets/icons/gallery-add.svg",
    route: "/create-post",
    label: "Create",
  },
];

export const DEMO_POSTS = [
  {
    $id: "demo-1",
    caption: "Just had an amazing sunset walk on the beach! 🌅 #nature #sunset",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop",
    imageId: "beach1",
    creator: {
      $id: "user-1",
      name: "Sarah Johnson",
      username: "sarahj",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    likes: ["user-2", "user-3", "user-4"],
    tags: ["nature", "sunset", "beach"],
    location: "Malibu, California",
    $createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    $id: "demo-2",
    caption: "Coffee time! ☕ Nothing beats a good morning brew",
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
    imageId: "coffee1",
    creator: {
      $id: "user-2",
      name: "Mike Chen",
      username: "mikec",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    likes: ["user-1", "user-5"],
    tags: ["coffee", "morning", "lifestyle"],
    location: "Seattle, Washington",
    $createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    $id: "demo-3",
    caption: "Exploring the mountains! 🏔️ Adventure awaits",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop",
    imageId: "mountain1",
    creator: {
      $id: "user-3",
      name: "Emma Wilson",
      username: "emmaw",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
    likes: ["user-1", "user-2", "user-4", "user-5"],
    tags: ["adventure", "mountains", "hiking"],
    location: "Denver, Colorado",
    $createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
  },
  {
    $id: "demo-4",
    caption: "City lights never get old! 🌃 #citylife #nightlife",
    imageUrl: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=600&fit=crop",
    imageId: "city1",
    creator: {
      $id: "user-4",
      name: "David Park",
      username: "davidp",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    },
    likes: ["user-2", "user-3"],
    tags: ["city", "night", "lights"],
    location: "New York City, NY",
    $createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    $id: "demo-5",
    caption: "Fresh flowers for a fresh start! 🌸 #flowers #spring",
    imageUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&h=600&fit=crop",
    imageId: "flowers1",
    creator: {
      $id: "user-5",
      name: "Lisa Anderson",
      username: "lisaa",
      imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    },
    likes: ["user-1", "user-2", "user-3", "user-4"],
    tags: ["flowers", "spring", "nature"],
    location: "Portland, Oregon",
    $createdAt: new Date(Date.now() - 36 * 60 * 60 * 1000).toISOString(),
  },
];

export const SAMPLE_CREATORS = [
  {
    $id: "user-1",
    name: "Sarah Johnson",
    username: "sarahj",
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    followers: 12500,
  },
  {
    $id: "user-2",
    name: "Mike Chen",
    username: "mikec",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    followers: 8200,
  },
  {
    $id: "user-3",
    name: "Emma Wilson",
    username: "emmaw",
    imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    followers: 15600,
  },
  {
    $id: "user-4",
    name: "David Park",
    username: "davidp",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    followers: 9300,
  },
];

export const HOME_PAGE_CONFIG = {
  FEATURED_CREATORS_LIMIT: 4,
  MORE_CREATORS_LIMIT: 10,
  POSTS_PER_PAGE: 10,
};
