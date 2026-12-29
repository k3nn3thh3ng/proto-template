// All dummy data for the prototype lives in this one file.
// Sample data only: no real names, companies, emails or figures.

export const app = {
  name: 'ShelfSwap',
  pitch: "Neighbours lend and borrow books from each other's shelves instead of buying new.",
}

export const screens = [
  { path: '/', label: 'Browse' },
  { path: '/my-shelf', label: 'My shelf' },
  { path: '/requests', label: 'Requests' },
]

export const genres = ['Fiction', 'Food', 'Sci-fi', 'Mystery', 'History', 'Kids']
export const conditions = ['Like new', 'Good', 'Worn']

export const coverColours = ['#0f766e', '#b45309', '#7c3aed', '#be123c', '#1d4ed8', '#4d7c0f', '#c2410c']

export const books = [
  { id: 1, title: 'The Quiet Orchard', author: 'A. Sample', genre: 'Fiction', condition: 'Good', owner: 'Mei', distance_km: 0.2, available: true, description: 'A gentle story about a family who inherit a neglected orchard and slowly bring it back to life.' },
  { id: 2, title: 'Cooking for One', author: 'B. Example', genre: 'Food', condition: 'Like new', owner: 'Arjun', distance_km: 0.5, available: true, description: 'Simple, small-batch recipes that waste nothing and taste like more effort than they took.' },
  { id: 3, title: 'Stars Over the Harbour', author: 'C. Placeholder', genre: 'Sci-fi', condition: 'Worn', owner: 'Lina', distance_km: 1.1, available: false, description: 'A dockworker discovers a signal hidden in the tides. Well loved and a little dog-eared.' },
  { id: 4, title: 'The Lantern Mystery', author: 'D. Sample', genre: 'Mystery', condition: 'Good', owner: 'Tomas', distance_km: 0.8, available: true, description: 'A village, a missing lantern and one very nosy postwoman.' },
  { id: 5, title: 'Rivers of Old Town', author: 'E. Example', genre: 'History', condition: 'Good', owner: 'You', distance_km: 0, available: true, description: 'How the streets of a small town grew around its rivers.' },
  { id: 6, title: 'Bear Goes to Bed', author: 'F. Placeholder', genre: 'Kids', condition: 'Worn', owner: 'Priya', distance_km: 0.4, available: true, description: 'A bedtime picture book with a sleepy bear and a lot of blankets.' },
  { id: 7, title: 'Orbit Garden', author: 'G. Sample', genre: 'Sci-fi', condition: 'Like new', owner: 'Mei', distance_km: 0.2, available: true, description: 'Gardeners on a space station try to grow tomatoes against all odds.' },
  { id: 8, title: 'Bread and Salt', author: 'H. Example', genre: 'Food', condition: 'Good', owner: 'Sam', distance_km: 1.4, available: true, description: 'A love letter to baking, with forty honest loaves.' },
]

export const requests = [
  { id: 1, book_id: 2, from: 'You', to: 'Arjun', status: 'Pending' },
  { id: 2, book_id: 5, from: 'Sam', to: 'You', status: 'Pending' },
]
