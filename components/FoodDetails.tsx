
import React from 'react';
import { FoodAnalysis } from '../types';
import NutritionChart from './NutritionChart';
import { ChevronRight, Globe, Info, Leaf, Scale, History, Heart } from 'lucide-react';

interface Props {
  food: FoodAnalysis;
}

const FoodDetails: React.FC<Props> = ({ food }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight">{food.name}</h2>
          <p className="text-slate-500 mt-2 text-lg max-w-2xl">{food.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {food.dietaryTags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
              <Leaf size={14} /> {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="col-span-1 md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold">
              <History size={20} className="text-indigo-500" />
              <h3>Origin & History</h3>
            </div>
            <div className="flex items-center gap-2 mb-2 text-slate-500 text-sm">
              <Globe size={14} />
              <span>Origin: {food.origin}</span>
            </div>
            <p className="text-slate-600 leading-relaxed">{food.history}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold">
                <Heart size={20} className="text-rose-500" />
                <h3>Health Benefits</h3>
              </div>
              <ul className="space-y-2">
                {food.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <ChevronRight size={16} className="mt-1 flex-shrink-0 text-slate-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold">
                <Info size={20} className="text-amber-500" />
                <h3>Common Uses</h3>
              </div>
              <ul className="space-y-2">
                {food.commonUses.map((use, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-600">
                    <ChevronRight size={16} className="mt-1 flex-shrink-0 text-slate-400" />
                    <span>{use}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-slate-800 font-semibold">
              <Scale size={20} className="text-blue-500" />
              <h3>Nutritional Profile (per 100g)</h3>
            </div>
            <NutritionChart data={food.nutrition} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Calories</div>
                <div className="text-xl font-bold text-slate-800">{food.nutrition.calories} kcal</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Protein</div>
                <div className="text-xl font-bold text-slate-800">{food.nutrition.protein}g</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Carbs</div>
                <div className="text-xl font-bold text-slate-800">{food.nutrition.carbs}g</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider">Fats</div>
                <div className="text-xl font-bold text-slate-800">{food.nutrition.fat}g</div>
              </div>
            </div>
            {food.nutrition.vitamins.length > 0 && (
              <div className="mt-4">
                <div className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Vitamins & Minerals</div>
                <div className="flex flex-wrap gap-1">
                  {food.nutrition.vitamins.map(v => (
                    <span key={v} className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-md text-xs font-medium">
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default FoodDetails;
