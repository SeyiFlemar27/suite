import { motion } from 'framer-motion';

export default function Favorites() {
  const favorites = [
    {
      id: 1,
      title: 'Sunset Photography',
      image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80',
      category: 'Photography'
    },
    {
      id: 2,
      title: 'Urban Architecture',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
      category: 'Photography'
    },
    {
      id: 3,
      title: 'Digital Art Challenge',
      image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
      category: 'Art'
    },
    {
      id: 4,
      title: 'Code Golf',
      image: 'https://images.unsplash.com/photo-1461988625982-7e46a099bf4f?w=800&q=80',
      category: 'Programming'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-yellow-400">Favorites</h1>
        <p className="text-gray-400 mt-2">Your saved challenges</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favorites.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-xl overflow-hidden hover:border-yellow-400/50 transition-all group cursor-pointer"
          >
            <div className="relative">
              <img src={item.image} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
              <button className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-yellow-400 hover:bg-black/70 transition">
                ⭐
              </button>
            </div>

            <div className="p-4">
              <span className="text-xs text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded">{item.category}</span>
              <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {favorites.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-5xl mb-4">⭐</p>
          <p>No favorites yet. Start exploring challenges!</p>
        </div>
      )}
    </div>
  );
}
