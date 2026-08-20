import React, { useState } from 'react';
import { X, PlusCircle, Image, Repeat, Tag, ShieldCheck } from 'lucide-react';
import { SecondHandListing, University } from '../types';

interface PostListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUniversity: University;
  onAddListing: (newListing: SecondHandListing) => void;
}

export const PostListingModal: React.FC<PostListingModalProps> = ({
  isOpen,
  onClose,
  currentUniversity,
  onAddListing
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');
  const [listingType, setListingType] = useState<'sell' | 'rent'>('sell');
  const [rentalPeriod, setRentalPeriod] = useState<'day' | 'week'>('day');
  const [condition, setCondition] = useState('Like New');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    const newListing: SecondHandListing = {
      id: `sh_user_${Date.now()}`,
      title,
      category,
      price: parseFloat(price),
      listingType,
      rentalPeriod: listingType === 'rent' ? rentalPeriod : undefined,
      sellerName: 'You (Student Verified)',
      sellerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      universityId: currentUniversity.id,
      condition,
      image: imageUrl || 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=800&q=80',
      description,
      createdAt: 'Just now'
    };

    onAddListing(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0B]/80 backdrop-blur-sm p-4">
      <div className="bg-[#0F0F12] border border-white/10 text-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-xl bg-white/5 border border-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Post Student Listing or Rental Gear</h2>
            <p className="text-xs text-slate-400">Targeting {currentUniversity.name} campus network</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Sell vs Rent option */}
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setListingType('sell')}
              className={`py-2.5 rounded-xl border transition-all ${
                listingType === 'sell'
                  ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                  : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
              }`}
            >
              🛒 Sell Second-Hand
            </button>
            <button
              type="button"
              onClick={() => setListingType('rent')}
              className={`py-2.5 rounded-xl border transition-all ${
                listingType === 'rent'
                  ? 'bg-indigo-500 text-white border-indigo-400 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                  : 'bg-[#141418] text-slate-300 border-white/5 hover:bg-white/5'
              }`}
            >
              📅 Rent Gear Per Day/Week
            </button>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">Item Title:</label>
            <input
              type="text"
              required
              placeholder="e.g. Dell 27-inch 4K Monitor or Sony Camera"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Price ({currentUniversity.symbol}):
              </label>
              <input
                type="number"
                required
                placeholder="25"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Category:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
              >
                <option value="Electronics">Electronics</option>
                <option value="Course Supplies">Textbooks & Notes</option>
                <option value="Dorm Gear">Dorm Decor & Appliances</option>
                <option value="Cameras & Audio">Cameras & Audio</option>
                <option value="Scooters & Bikes">Scooters & Transport</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">Image URL (Optional):</label>
            <input
              type="url"
              placeholder="https://images.unsplash.com/photo-..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 block mb-1">Description:</label>
            <textarea
              required
              rows={3}
              placeholder="Mention condition, dorm pickup location, included cables..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#141418] text-xs text-white p-3 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(99,102,241,0.4)]"
          >
            Publish to Campus Marketplace
          </button>
        </form>
      </div>
    </div>
  );
};
