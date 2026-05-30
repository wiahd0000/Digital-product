import { Ebook } from '../types';
import { BookOpen, Star, Sparkles, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface EbookShowcaseProps {
  ebooks: Ebook[];
}

export default function EbookShowcase({ ebooks }: EbookShowcaseProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left" id="ebooks-catalog-grid">
      {ebooks.map((book, index) => (
        <motion.div
          key={book.id}
          id={`ebook-${book.id}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          whileHover={{ y: -8, borderColor: "rgba(168, 85, 247, 0.4)" }}
          transition={{ duration: 0.6, delay: (index % 3) * 0.12 }}
          className="group bg-[#2c2b36]/20 backdrop-blur-sm border border-white/5 rounded-[2rem] overflow-hidden hover:bg-[#2c2b36]/45 transition-colors duration-500 flex flex-col h-full relative shadow-xl focus-within:ring-2 focus-within:ring-purple-500/50"
        >
          {/* Book Image Cover & Badges */}
          <div className="relative aspect-[4/3] bg-black/40 overflow-hidden border-b border-white/5">
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {/* Visual Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-85" />
            
            <div className="absolute top-3 left-3 bg-[#09080e]/85 backdrop-blur-md text-purple-400 border border-purple-500/20 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>{book.category}</span>
            </div>

            <div className="absolute bottom-3 right-3 bg-purple-600 text-white text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-xl shadow-lg ring-1 ring-white/10 font-mono">
              {book.priceString}
            </div>
          </div>

          {/* Book Details */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-1.5 mb-3 text-xs text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold">{book.rating.toFixed(1)}</span>
                <span className="text-neutral-400 font-mono">({book.readsCount} reads)</span>
              </div>

              <h4 className="font-sans font-extrabold text-base text-white tracking-tight leading-snug group-hover:text-purple-400 transition-colors">
                {book.title}
              </h4>

              <p className="text-xs text-neutral-300 mt-3.5 leading-relaxed font-light">
                {book.description}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-purple-400 font-bold" />
                {book.selarLink.includes('wa.me') ? 'WhatsApp Direct' : 'Selar eBook'}
              </span>

              <a
                id={`btn-selar-buy-${book.id}`}
                href={book.selarLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold py-2 px-4 rounded-xl transition-colors shadow-lg"
              >
                <span>{book.selarLink.includes('wa.me') ? 'Buy on WhatsApp' : 'Buy eBook'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
