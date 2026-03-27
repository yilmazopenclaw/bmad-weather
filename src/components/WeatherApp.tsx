"use client";

import { useState } from "react";
import WeatherSearch from "@/components/WeatherSearch";
import WeatherCard from "@/components/WeatherCard";
import CityNotFound from "@/components/CityNotFound";
import { getWeatherByCity } from "@/lib/mockWeatherData";
import { WeatherData } from "@/types/weather";

export default function WeatherApp() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [searched, setSearched] = useState(false);
  const [lastQuery, setLastQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setSearched(false);

    try {
      const result = await getWeatherByCity(city);
      setWeather(result);
      setLastQuery(city);
      setSearched(true);
    } catch {
      setWeather(null);
      setLastQuery(city);
      setSearched(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-md">
      {/* Başlık */}
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-4xl font-bold text-white sm:text-5xl">
          🌤️ Hava Durumu
        </h1>
        <p className="text-white/60">
          Şehir adı girerek hava durumunu öğrenin
        </p>
      </div>

      {/* Arama */}
      <div className="mb-6">
        <WeatherSearch onSearch={handleSearch} isLoading={isLoading} />
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex justify-center py-12">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white"></div>
        </div>
      )}

      {/* Sonuç */}
      {!isLoading && searched && weather && <WeatherCard data={weather} />}

      {/* Bulunamadı */}
      {!isLoading && searched && !weather && (
        <CityNotFound query={lastQuery} />
      )}

      {/* İpucu */}
      {!isLoading && !searched && (
        <div className="mt-8 text-center text-sm text-white/40">
          <p>Örnek şehirler: İstanbul, Ankara, İzmir, Antalya, Trabzon</p>
          <p>Bursa, Konya, Gaziantep, Samsun, Erzurum</p>
        </div>
      )}
    </section>
  );
}
