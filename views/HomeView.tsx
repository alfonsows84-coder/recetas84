
import React from 'react';
import { Screen, Recipe, WeeklyPlan } from '../types';

interface HomeViewProps {
  recipes: Recipe[];
  weeklyPlan: WeeklyPlan;
  onNavigate: (screen: Screen) => void;
  onRecipeClick: (recipe: Recipe) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ recipes, weeklyPlan, onNavigate, onRecipeClick }) => {
  // Para simplificar, asumimos que hoy es Lunes (index 0)
  const todayPlan = weeklyPlan[0] || {};
  
  const getRecipe = (id?: string) => recipes.find(r => r.id === id);

  const meals = [
    { time: '08:30 AM', type: 'breakfast' as const, label: 'Desayuno', defaultTitle: 'Tostadas con Aguacate', defaultImg: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=150&q=80', color: 'text-secondary', bgColor: 'bg-secondary/10' },
    { time: '01:30 PM', type: 'lunch' as const, label: 'Almuerzo', defaultTitle: 'Ensalada de Pollo', defaultImg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=150&q=80', color: 'text-primary', bgColor: 'bg-primary/10' },
    { time: '08:00 PM', type: 'dinner' as const, label: 'Cena', defaultTitle: 'Quinoa Bowl Veggie', defaultImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=150&q=80', color: 'text-slate-400', bgColor: 'bg-slate-100' }
  ];

  return (
    <div className="flex flex-col gap-8 pb-10">
      {/* Daily Plan Section */}
      <section>
        <div className="flex justify-between items-end mb-5">
          <h2 className="text-2xl font-bold tracking-tight">Plan de Hoy</h2>
          <button onClick={() => onNavigate('plan')} className="text-primary font-bold text-sm">Calendario</button>
        </div>
        <div className="space-y-4">
          {meals.map((meal, idx) => {
            const plannedRecipeId = todayPlan[meal.type];
            const recipe = getRecipe(plannedRecipeId);
            
            return (
              <div key={idx} 
                   onClick={() => recipe ? onRecipeClick(recipe) : onNavigate('plan')}
                   className="group flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 active:scale-[0.98] transition-all cursor-pointer">
                <div className="relative shrink-0">
                  <img src={recipe?.image || meal.defaultImg} className="size-20 rounded-2xl object-cover shadow-sm" alt={recipe?.name || meal.defaultTitle} />
                  {recipe && (
                    <div className="absolute -top-2 -left-2 size-6 rounded-full bg-white dark:bg-slate-700 border border-slate-100 dark:border-slate-600 flex items-center justify-center shadow-sm">
                      <span className="material-symbols-outlined text-xs text-primary font-bold">check</span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className={`inline-block px-2 py-0.5 rounded text-[9px] uppercase tracking-widest font-black ${meal.bgColor} ${meal.color} mb-1`}>
                    {meal.label}
                  </div>
                  <h3 className="font-bold text-lg leading-tight mb-1">{recipe?.name || 'Nada planeado'}</h3>
                  <div className="flex items-center gap-3 text-slate-400">
                     <div className="flex items-center gap-1">
                       <span className="material-symbols-outlined text-sm">schedule</span>
                       <span className="text-xs font-medium">{meal.time}</span>
                     </div>
                     <div className="flex items-center gap-1">
                       <span className="material-symbols-outlined text-sm">local_fire_department</span>
                       <span className="text-xs font-medium">{recipe?.nutritionalInfo?.kcal || 350} kcal</span>
                     </div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">
                  {recipe ? 'arrow_forward_ios' : 'add_circle'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories Scroller */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Categorías</h2>
          <button onClick={() => onNavigate('recipes')} className="text-primary font-bold text-sm">Ver todas</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
          {[
            { name: 'Italiana', icon: '🍝', count: 12 },
            { name: 'Asiática', icon: '🍣', count: 8 },
            { name: 'Sana', icon: '🥗', count: 24 },
            { name: 'Postres', icon: '🍰', count: 15 },
          ].map((cat, i) => (
            <div key={i} className="flex flex-col items-center gap-2 cursor-pointer active:scale-95 transition-all">
              <div className="size-16 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm flex items-center justify-center text-3xl">
                {cat.icon}
              </div>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Recipes Horizontal */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Recomendado</h2>
        </div>
        <div className="flex overflow-x-auto gap-5 pb-6 no-scrollbar -mx-6 px-6">
          {recipes.slice(0, 4).map((recipe: Recipe) => (
            <div key={recipe.id} 
                 onClick={() => onRecipeClick(recipe)}
                 className="min-w-[280px] bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 cursor-pointer active:scale-[0.98] transition-all">
              <div className="h-44 bg-cover bg-center relative" style={{ backgroundImage: `url(${recipe.image})` }}>
                <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-black text-secondary flex items-center gap-1 shadow-sm">
                  <span className="material-symbols-outlined text-xs fill-1">star</span> 4.8
                </div>
                {recipe.isFavorite && (
                  <div className="absolute top-3 left-3 size-8 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center text-background-dark shadow-sm">
                    <span className="material-symbols-outlined text-base font-bold fill-1">favorite</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h4 className="font-bold text-xl mb-1">{recipe.name}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2 leading-relaxed">{recipe.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase">
                      {recipe.tags[0]}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">schedule</span> {recipe.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Assistant Banner */}
      <section 
        onClick={() => onNavigate('import')}
        className="relative overflow-hidden bg-primary rounded-[2.5rem] p-8 flex items-center gap-6 cursor-pointer active:scale-[0.98] transition-all shadow-xl shadow-primary/20 group"
      >
        <div className="absolute -right-4 -top-4 size-32 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all"></div>
        <div className="size-16 bg-background-dark rounded-2xl flex items-center justify-center text-primary shrink-0 shadow-2xl">
          <span className="material-symbols-outlined text-4xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
        </div>
        <div className="relative z-10 text-background-dark">
          <h4 className="font-bold text-2xl tracking-tighter">Chef AI Plus</h4>
          <p className="text-sm font-medium opacity-80 mt-1">Sube fotos de tu nevera y te diré qué cocinar.</p>
        </div>
        <span className="material-symbols-outlined text-background-dark/30 text-4xl ml-auto">bolt</span>
      </section>
    </div>
  );
};

export default HomeView;
