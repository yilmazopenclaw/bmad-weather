import { WeatherData } from "@/types/weather";

const mockCities: Record<string, WeatherData> = {
  istanbul: {
    city: "İstanbul",
    temperature: 22,
    description: "Parçalı bulutlu",
    icon: "⛅",
    humidity: 65,
    windSpeed: 12,
  },
  ankara: {
    city: "Ankara",
    temperature: 18,
    description: "Güneşli",
    icon: "☀️",
    humidity: 40,
    windSpeed: 8,
  },
  izmir: {
    city: "İzmir",
    temperature: 26,
    description: "Açık",
    icon: "🌞",
    humidity: 55,
    windSpeed: 15,
  },
  antalya: {
    city: "Antalya",
    temperature: 30,
    description: "Sıcak ve güneşli",
    icon: "🔥",
    humidity: 50,
    windSpeed: 10,
  },
  trabzon: {
    city: "Trabzon",
    temperature: 16,
    description: "Yağmurlu",
    icon: "🌧️",
    humidity: 80,
    windSpeed: 20,
  },
  bursa: {
    city: "Bursa",
    temperature: 20,
    description: "Bulutlu",
    icon: "☁️",
    humidity: 70,
    windSpeed: 6,
  },
  konya: {
    city: "Konya",
    temperature: 15,
    description: "Serin ve açık",
    icon: "🌤️",
    humidity: 35,
    windSpeed: 18,
  },
  gaziantep: {
    city: "Gaziantep",
    temperature: 28,
    description: "Sıcak",
    icon: "☀️",
    humidity: 30,
    windSpeed: 7,
  },
  samsun: {
    city: "Samsun",
    temperature: 14,
    description: "Sisli",
    icon: "🌫️",
    humidity: 85,
    windSpeed: 5,
  },
  erzurum: {
    city: "Erzurum",
    temperature: 8,
    description: "Karlı",
    icon: "❄️",
    humidity: 75,
    windSpeed: 22,
  },
};

export async function getWeatherByCity(
  query: string
): Promise<WeatherData | null> {
  // Yapay gecikme — loading state test edilsin
  await new Promise((resolve) => setTimeout(resolve, 400));

  const normalized = query.toLocaleLowerCase("tr-TR").trim();

  if (!normalized) return null;

  // Direkt eşleşme
  if (mockCities[normalized]) {
    return mockCities[normalized];
  }

  // Kısmi eşleşme (şehir adı içeriyorsa)
  for (const [key, data] of Object.entries(mockCities)) {
    if (
      key.includes(normalized) ||
      data.city.toLocaleLowerCase("tr-TR").includes(normalized)
    ) {
      return data;
    }
  }

  return null;
}
