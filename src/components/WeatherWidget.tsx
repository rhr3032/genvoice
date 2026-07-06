import { useState } from 'react';
import { Sun, Cloud, CloudRain, Droplets, Wind, Thermometer, Sparkles } from 'lucide-react';
import { mockCities } from '../data';
import { WeatherCity } from '../types';

export default function WeatherWidget() {
  const [selectedCity, setSelectedCity] = useState<WeatherCity>(mockCities[0]);

  const getWeatherIcon = (condition: string, sizeClass = "w-6 h-6") => {
    switch (condition) {
      case 'Sunny':
        return <Sun className={`${sizeClass} text-amber-400 fill-amber-400`} />;
      case 'Cloudy':
        return <Cloud className={`${sizeClass} text-slate-400`} />;
      case 'Rainy':
        return <CloudRain className={`${sizeClass} text-sky-400`} />;
      default:
        return <Sun className={`${sizeClass} text-amber-400`} />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col space-y-6" id="weather-widget">
      
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
          <Thermometer className="w-4 h-4 text-orange-500" /> Weather Forecast
        </h3>
        <span className="text-[10px] bg-blue-50 text-blue-600 font-extrabold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
          <Sparkles className="w-2.5 h-2.5" /> Interactive
        </span>
      </div>

      {/* Main Focus City Weather Card */}
      <div className={`rounded-xl bg-gradient-to-br ${selectedCity.bgGradient} p-5 text-white relative overflow-hidden shadow-sm`}>
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
        
        <div className="flex justify-between items-start z-10 relative">
          <div>
            <h4 className="text-lg font-bold tracking-tight">{selectedCity.name}</h4>
            <p className="text-[10px] text-white/80 font-semibold">{selectedCity.time}</p>
          </div>
          {getWeatherIcon(selectedCity.condition, "w-10 h-10")}
        </div>

        <div className="mt-6 flex items-baseline space-x-1 z-10 relative">
          <span className="text-4xl font-black tracking-tighter">{selectedCity.temp}</span>
          <span className="text-lg font-bold">°C</span>
          <span className="text-xs text-white/80 font-medium ml-2 bg-white/15 px-2.5 py-0.5 rounded-md uppercase tracking-wider">{selectedCity.condition}</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 pt-3 border-t border-white/20 text-xs z-10 relative">
          <div className="flex items-center space-x-1.5 text-white/90">
            <Droplets className="w-3.5 h-3.5 text-sky-200" />
            <span className="font-semibold">Hum: {selectedCity.humidity}%</span>
          </div>
          <div className="flex items-center space-x-1.5 text-white/90">
            <Wind className="w-3.5 h-3.5 text-emerald-200" />
            <span className="font-semibold">Wind: {selectedCity.windSpeed}</span>
          </div>
        </div>
      </div>

      {/* Interactive Selector List */}
      <div className="space-y-1">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Select Location</span>
        <div className="grid grid-cols-1 gap-2">
          {mockCities.map((city) => {
            const isSelected = city.name === selectedCity.name;
            return (
              <button
                key={city.name}
                onClick={() => setSelectedCity(city)}
                className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50/50 shadow-sm' 
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-1.5 rounded-md ${isSelected ? 'bg-blue-100/50' : 'bg-slate-50'}`}>
                    {getWeatherIcon(city.condition, "w-4 h-4")}
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">{city.name}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{city.condition}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-slate-800">{city.temp}°C</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
