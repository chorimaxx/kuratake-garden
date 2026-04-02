import React, { useState, useMemo } from 'react';
import { Search, Flower, Sprout, Calendar, Info, Leaf, Utensils, Sparkles, Shovel } from 'lucide-react';

const gardenData = [
  {
    month: 1,
    label: "January",
    entries: [
      { name: "Kikuimo (Jerusalem Artichoke)", type: "veg", action: "harvest", note: "Harvesting Kikuimo. Very healthy." },
      { name: "Maito Melons", type: "veg", action: "general", note: "Managing melon patch." },
      { name: "Spiral Broccoli", type: "veg", action: "harvest", note: "Unique spiral shape." },
      { name: "Shiitake Mushrooms", type: "veg", action: "harvest", note: "Drying (Dried) for preservation." },
      { name: "Green Onions (Negi)", type: "veg", action: "harvest", note: "Harvesting for cooking." },
      { name: "Kinkan (Kumquat)", type: "veg", action: "harvest", note: "Winter citrus harvest." }
    ]
  },
  {
    month: 2,
    label: "February",
    entries: [
      { name: "Asparagus", type: "veg", action: "plant", note: "Preparing for spring growth." },
      { name: "Potatoes", type: "veg", action: "plant", note: "Planted on Jan 20th." },
      { name: "Snapdragons", type: "flower", action: "plant", note: "Starting planting phase." },
      { name: "Lettuce & Cabbage", type: "veg", action: "plant", note: "Already planted. Rainbow leaves observed." },
      { name: "Spinach", type: "veg", action: "harvest", note: "Winter harvest." },
      { name: "Snow Drops", type: "flower", action: "bloom", note: "First signs of spring." },
      { name: "Daffodils", type: "flower", action: "bloom", note: "Recorded on March 16th later." },
      { name: "Magnolia", type: "flower", action: "bloom", note: "Around Feb 15th. Spring is coming." },
      { name: "Crocuses", type: "flower", action: "bloom", note: "Confirmed blooming on Feb 28th." }
    ]
  },
  {
    month: 3,
    label: "March",
    entries: [
      { name: "Broccoli", type: "veg", action: "harvest", note: "Purple broccoli also recorded." },
      { name: "Purple Cauliflower", type: "veg", action: "harvest", note: "Rich color." },
      { name: "Wasabi & Edamame", type: "veg", action: "plant", note: "Seed sowing and planting prep." },
      { name: "Pumpkins", type: "veg", action: "plant", note: "Management around March 30th." },
      { name: "Sunflowers", type: "flower", action: "plant", note: "Sowing seeds for summer." },
      { name: "Roses", type: "flower", action: "general", note: "Maintenance around March 17th." },
      { name: "Peonies", type: "flower", action: "general", note: "Growth progress record." },
      { name: "Pansies", type: "flower", action: "bloom", note: "Edible pansies recorded." }
    ]
  },
  {
    month: 4,
    label: "April",
    entries: [
      { name: "Chives", type: "veg", action: "harvest", note: "Herb harvest." },
      { name: "Lettuce", type: "veg", action: "harvest", note: "Harvested on April 15th." },
      { name: "Garlic", type: "veg", action: "general", note: "Growing. Fertilizer record." },
      { name: "Broad beans", type: "veg", action: "harvest", note: "Harvested on April 15th." },
      { name: "Marigolds", type: "flower", action: "plant", note: "Planted on April 15th." },
      { name: "Foxgloves", type: "flower", action: "bloom", note: "Blooming. Also recorded on March 17th." },
      { name: "Sweet Peas", type: "flower", action: "bloom", note: "Spring blossoms." },
      { name: "Hydrangea", type: "flower", action: "general", note: "Preparing for May 7th." }
    ]
  },
  {
    month: 5,
    label: "May",
    entries: [
      { name: "Plum", type: "veg", action: "harvest", note: "Harvested on May 10th." },
      { name: "Onion", type: "veg", action: "harvest", note: "Harvested around May 15th." },
      { name: "Garlic", type: "veg", action: "harvest", note: "Final harvest." },
      { name: "Wheat", type: "veg", action: "harvest", note: "Harvested. Sowing corn next." },
      { name: "Peanuts", type: "veg", action: "plant", note: "Planted on May 19th." },
      { name: "White Lilies", type: "flower", action: "bloom", note: "Bloomed on May 17th." },
      { name: "Dahlia", type: "flower", action: "bloom", note: "Early summer bloom." },
      { name: "Irises", type: "flower", action: "bloom", note: "Vibrant colors." }
    ]
  },
  {
    month: 6,
    label: "June",
    entries: [
      { name: "Corn", type: "veg", action: "harvest", note: "Harvested on June 25th. Great yield." },
      { name: "Bayberry", type: "veg", action: "harvest", note: "Harvested June 20-25th." },
      { name: "Edamame", type: "veg", action: "harvest", note: "Harvested on June 29th." },
      { name: "Eggplant", type: "veg", action: "harvest", note: "Summer harvest starts." },
      { name: "Ginger & Turmeric", type: "veg", action: "general", note: "Checking growth." },
      { name: "Tomatoes", type: "veg", action: "harvest", note: "Peak harvest season." },
      { name: "Water Lilies", type: "flower", action: "bloom", note: "Pond display." }
    ]
  },
  {
    month: 7,
    label: "July",
    entries: [
      { name: "Kabocha Squash", type: "veg", action: "harvest", note: "Harvested on July 2nd." },
      { name: "Hot Peppers", type: "veg", action: "harvest", note: "Spicy harvest." },
      { name: "Cucumbers", type: "veg", action: "harvest", note: "Classic summer veg." },
      { name: "Watermelons", type: "veg", action: "harvest", note: "Summer treats." },
      { name: "Lotus", type: "flower", action: "bloom", note: "Bloomed around July 15th." },
      { name: "Passion Fruit", type: "veg", action: "harvest", note: "Tropical harvest." }
    ]
  },
  {
    month: 8,
    label: "August",
    entries: [
      { name: "Okra", type: "veg", action: "harvest", note: "Mid-summer harvest." },
      { name: "Air Potato", type: "veg", action: "harvest", note: "Unique harvest." },
      { name: "Zucchini", type: "veg", action: "harvest", note: "Prolific harvest." },
      { name: "Oranges", type: "veg", action: "general", note: "Checking tree health." }
    ]
  },
  {
    month: 9,
    label: "September",
    entries: [
      { name: "Roselle", type: "veg", action: "harvest", note: "Perfect for jam." },
      { name: "Moonflower", type: "flower", action: "bloom", note: "Night-blooming flower." },
      { name: "Morning Glory", type: "flower", action: "bloom", note: "Late summer beauty." },
      { name: "Echinacea", type: "flower", action: "bloom", note: "Herbal uses." }
    ]
  },
  {
    month: 10,
    label: "October",
    entries: [
      { name: "Konnyaku (Konjac)", type: "veg", action: "harvest", note: "Root harvest." },
      { name: "Chestnut", type: "veg", action: "harvest", note: "Chestnut Harvest. Party record." },
      { name: "Sesame", type: "veg", action: "harvest", note: "Harvested on Oct 18th." },
      { name: "Snow Peas", type: "veg", action: "plant", note: "Planted on Oct 1st." },
      { name: "Kinmokusei (Osmanthus)", type: "flower", action: "bloom", note: "Fragrant season (Oct 14th)." },
      { name: "Spider Lilies", type: "flower", action: "bloom", note: "Autumn scenery." }
    ]
  },
  {
    month: 11,
    label: "November",
    entries: [
      { name: "Mini Tomatoes", type: "veg", action: "harvest", note: "Continuing until Nov 7th." },
      { name: "Hoshigaki (Persimmons)", type: "veg", action: "general", note: "Hanging persimmons on Nov 22nd." },
      { name: "Wheat", type: "veg", action: "plant", note: "Planted on Nov 7th." },
      { name: "Daikon Radish", type: "veg", action: "harvest", note: "Winter harvest." },
      { name: "Camellias", type: "flower", action: "bloom", note: "Winter blossoms." },
      { name: "Fall Colors", type: "flower", action: "bloom", note: "Peak on Nov 30th." }
    ]
  },
  {
    month: 12,
    label: "December",
    entries: [
      { name: "Quinoa", type: "veg", action: "harvest", note: "Harvested mid-Nov to Dec." },
      { name: "Golden Peas", type: "veg", action: "harvest", note: "Winter peas." },
      { name: "Sweet Potato", type: "veg", action: "harvest", note: "Stored for winter." },
      { name: "Tsuwabuki", type: "flower", action: "bloom", note: "Seasonal bloom on Dec 2nd." },
      { name: "Snow", type: "flower", action: "general", note: "Recorded snowfall on Dec 22nd." }
    ]
  }
];

export default function App() {
  const [filter, setFilter] = useState('all');
  const [actionFilter, setActionFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredData = useMemo(() => {
    return gardenData.map(month => ({
      ...month,
      entries: month.entries.filter(entry => {
        const matchesType = filter === 'all' || entry.type === filter;
        const matchesAction = actionFilter === 'all' || entry.action === actionFilter;
        const matchesSearch = entry.name.toLowerCase().includes(search.toLowerCase()) || 
                            (entry.note && entry.note.toLowerCase().includes(search.toLowerCase()));
        return matchesType && matchesAction && matchesSearch;
      })
    }));
  }, [filter, actionFilter, search]);

  const getActionIcon = (action, type) => {
    switch (action) {
      case 'plant': return <Shovel size={14} className="text-orange-500" />;
      case 'harvest': return <Utensils size={14} className="text-emerald-500" />;
      case 'bloom': return <Sparkles size={14} className="text-rose-400" />;
      default: return type === 'veg' ? <Leaf size={14} className="text-stone-400" /> : <Flower size={14} className="text-stone-400" />;
    }
  };

  const getActionLabel = (action) => {
    switch (action) {
      case 'plant': return "Planting";
      case 'harvest': return "Harvesting";
      case 'bloom': return "Blooming";
      default: return "Care";
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfcf9] text-stone-800 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8 border-b-2 border-stone-200 pb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 tracking-tight">
                Leanne's Garden Diary
              </h1>
              <p className="text-stone-500 flex items-center gap-2 mt-1">
                <Calendar size={18} /> Interactive Seasonal Planner & Record
              </p>
            </div>
            <div className="bg-stone-100 p-2 rounded-xl flex gap-3">
              <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold">
                <Shovel size={12} className="text-orange-500" /> PLANT
              </span>
              <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold">
                <Utensils size={12} className="text-emerald-500" /> HARVEST
              </span>
              <span className="text-[11px] bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-stone-200 font-bold">
                <Sparkles size={12} className="text-rose-400" /> BLOOM
              </span>
            </div>
          </div>
        </header>

        {/* Search & Filters */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
            <input
              type="text"
              placeholder="Search plants or notes..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-stone-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex p-1 bg-stone-200/50 rounded-xl">
              <button onClick={() => setFilter('all')} className={`px-5 py-2 rounded-lg text-xs font-black transition-all ${filter === 'all' ? 'bg-white shadow text-stone-900' : 'text-stone-500'}`}>ALL</button>
              <button onClick={() => setFilter('veg')} className={`px-5 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${filter === 'veg' ? 'bg-emerald-600 text-white shadow' : 'text-stone-500'}`}><Sprout size={14}/> VEG</button>
              <button onClick={() => setFilter('flower')} className={`px-5 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${filter === 'flower' ? 'bg-rose-500 text-white shadow' : 'text-stone-500'}`}><Flower size={14}/> FLOWERS</button>
            </div>

            <div className="flex p-1 bg-stone-200/50 rounded-xl">
              <button onClick={() => setActionFilter('all')} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${actionFilter === 'all' ? 'bg-white shadow text-stone-900' : 'text-stone-500'}`}>ANY PHASE</button>
              <button onClick={() => setActionFilter('plant')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'plant' ? 'bg-orange-500 text-white shadow' : 'text-stone-500'}`}><Shovel size={14}/> PLANTING</button>
              <button onClick={() => setActionFilter('harvest')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'harvest' ? 'bg-emerald-600 text-white shadow' : 'text-stone-500'}`}><Utensils size={14}/> HARVESTING</button>
              <button onClick={() => setActionFilter('bloom')} className={`px-4 py-2 rounded-lg text-xs font-black flex items-center gap-2 transition-all ${actionFilter === 'bloom' ? 'bg-rose-500 text-white shadow' : 'text-stone-500'}`}><Sparkles size={14}/> BLOOMING</button>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredData.map((month) => (
            <div key={month.month} className={`group bg-white rounded-3xl shadow-sm border-2 border-stone-100 overflow-hidden flex flex-col transition-all hover:border-emerald-200 hover:shadow-xl ${month.entries.length === 0 && search !== '' ? 'opacity-30' : 'opacity-100'}`}>
              <div className="bg-stone-50 border-b border-stone-100 px-6 py-5 flex justify-between items-center group-hover:bg-emerald-50 transition-colors">
                <span className="text-2xl font-serif font-bold text-stone-900">{month.label}</span>
                <div className="h-10 w-10 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs font-black text-stone-400">
                  {month.month.toString().padStart(2, '0')}
                </div>
              </div>
              
              <div className="p-5 flex-grow space-y-5">
                {month.entries.length > 0 ? (
                  month.entries.map((entry, idx) => (
                    <div key={idx} className="relative pl-8 group/item">
                      <div className="absolute left-0 top-0.5">
                        {getActionIcon(entry.action, entry.type)}
                      </div>
                      
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-stone-800 leading-tight">
                            {entry.name}
                          </span>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full uppercase font-black tracking-widest ${
                            entry.action === 'plant' ? 'bg-orange-100 text-orange-700' :
                            entry.action === 'harvest' ? 'bg-emerald-100 text-emerald-700' :
                            entry.action === 'bloom' ? 'bg-rose-100 text-rose-600' :
                            'bg-stone-100 text-stone-600'
                          }`}>
                            {getActionLabel(entry.action)}
                          </span>
                        </div>
                        
                        <div className="mt-1.5 bg-stone-50/50 p-2.5 rounded-xl border border-stone-100 hidden group-hover/item:block shadow-inner">
                          <p className="text-[11px] text-stone-600 leading-relaxed">
                            {entry.note}
                          </p>
                        </div>
                        <p className="text-[10px] text-stone-400 mt-1 line-clamp-1 group-hover/item:hidden italic">
                          {entry.note}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-32 flex flex-col items-center justify-center text-stone-300 text-xs italic gap-2">
                    <Leaf size={24} className="opacity-20" />
                    <span>{search ? "No matches found" : "No specific records"}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <footer className="mt-16 mb-12 p-8 bg-stone-900 rounded-3xl text-center text-stone-400">
          <h3 className="text-white font-bold mb-4 flex items-center justify-center gap-2">
            <Info size={18} className="text-emerald-400" /> User Guide
          </h3>
          <p className="text-sm max-w-2xl mx-auto leading-relaxed">
            This digital garden diary is reconstructed from Leanne's original notes. 
            <b>Hover over any plant entry</b> to reveal detailed cultivation notes and specific dates from the diary. 
            Use the phase filters to plan your planting and harvesting schedule throughout the year.
          </p>
        </footer>
      </div>
    </div>
  );
}
