// MOCK DATA - Jab backend ready ho tab in functions ko
// services/index.js ke actual API calls se replace karna

export const mockDashboard = {
  stats: {
    totalOrders: 30,
    totalBookings: 130,
    totalCustomers: 130,
  },
  feedback: [
    {
      id: 1,
      name: 'John Doe',
      rating: 5,
      comment: 'Delicious food, cozy ambiance, friendly staff, quick service. Loved the pasta and dessert. Will definitely visit again with friends!',
    },
    {
      id: 2,
      name: 'Sarah M.',
      rating: 4,
      comment: 'Amazing Indian food! The biryani was outstanding and the staff was very welcoming.',
    },
  ],
}

export const mockBookings = [
  { id: 68, name: 'Victoria King', phone: '4082183418', guests: 6, table: 'Table-1', capacity: 5 },
  { id: 67, name: 'Deepak', phone: '4088130003', guests: 4, table: 'Table-1', capacity: 5 },
  { id: 66, name: 'John kinney', phone: '4084266966', guests: 2, table: 'Table-1', capacity: 5 },
  { id: 65, name: 'Sudhakar Kondisetty', phone: '4083910930', guests: 6, table: 'Table-1', capacity: 5 },
  { id: 64, name: 'Felix Hilgert', phone: '6507147773', guests: 2, table: 'Table-1', capacity: 5 },
  { id: 63, name: 'Shrilekha', phone: '6509338210', guests: 2, table: 'Table-1', capacity: 5 },
  { id: 62, name: 'Sharina Ansari', phone: '9560847211', guests: 4, table: 'Table-1', capacity: 5 },
]

export const mockCatering = [
  { id: 'C001', name: 'Alice Johnson', email: 'alice.johnson@example.com', phone: '+1-202-555-0171', date: '2022-03-15' },
  { id: 'C002', name: 'Bob Smith', email: 'bob.smith@example.com', phone: '+1-202-555-0198', date: '2021-11-20' },
  { id: 'C003', name: 'Carol Lee', email: 'carol.lee@example.com', phone: '+1-202-555-0153', date: '2023-06-08' },
  { id: 'C004', name: 'David Kim', email: 'david.kim@example.com', phone: '+1-202-555-0127', date: '2020-08-30' },
  { id: 'C005', name: 'Eva Green', email: 'eva.green@example.com', phone: '+1-202-555-0145', date: '2019-12-01' },
]

export const mockCustomers = [
  { id: 61, name: 'Victoria King', email: 'vkingdethlefs@gmail.com', phone: '4082183418' },
  { id: 60, name: 'Deepak', email: 'dcoolvip@gmail.com', phone: '4088130003' },
  { id: 59, name: 'John kinney', email: 'slipnot4149@gmail.com', phone: '4084266966' },
  { id: 58, name: 'Sudhakar Kondisetty', email: 'sudhakar.kondisetty@gmail.com', phone: '4083910930' },
  { id: 57, name: 'Felix Hilgert', email: 'Felix.hilgert@osborn.com', phone: '6507147773' },
  { id: 56, name: 'satyam', email: 'satyampandey730926@gmail.com', phone: '8576806' },
  { id: 55, name: 'Shrilekha', email: 'Shri4raj@gmail.com', phone: '6509338210' },
  { id: 54, name: 'kelly', email: 'kellyjordan000@gmail.com', phone: '9891107' },
]

export const mockBlogs = [
  {
    id: 1,
    title: 'The Second Wife Bites – The Comfort of a Second-Ho',
    excerpt: "When you hear the name \"The Second Wife Bites,\" you might raise an eyebrow—and that's exactly part of the charm. This small gem in Centretown invites curiosity as much as it whets the appetite.",
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=140&fit=crop',
  },
  {
    id: 2,
    title: 'Indian Food in San Jose',
    excerpt: 'Explore the best Indian food in San Jose—from traditional curries and biryanis to homestyle meals by Second Wife Bites. Discover authentic flavors, top dishes, and hidden gems!',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=200&h=140&fit=crop',
  },
]

export const mockGallery = [
  { id: 1, url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop' },
  { id: 2, url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop' },
  { id: 3, url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop' },
  { id: 4, url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop' },
  { id: 5, url: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400&h=300&fit=crop' },
  { id: 6, url: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=400&h=300&fit=crop' },
]
