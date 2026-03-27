import { WeatherData } from "@/types/weather";

interface WeatherCardProps {
  data: WeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-white backdrop-blur-lg">
      {/* Şehir adı + ikon */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{data.city}</h2>
        <span className="text-5xl">{data.icon}</span>
      </div>

      {/* Sıcaklık */}
      <div className="mb-4">
        <span className="text-7xl font-extralight">{data.temperature}°</span>
        <span className="ml-1 text-2xl font-light text-white/70">C</span>
      </div>

      {/* Açıklama */}
      <p className="mb-6 text-lg text-white/80">{data.description}</p>

      {/* Detaylar */}
      <div className="flex gap-6">
        <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3">
          <span className="text-xl">💧</span>
          <div>
            <p className="text-xs text-white/50">Nem</p>
            <p className="font-semibold">%{data.humidity}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3">
          <span className="text-xl">💨</span>
          <div>
            <p className="text-xs text-white/50">Rüzgar</p>
            <p className="font-semibold">{data.windSpeed} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
}
