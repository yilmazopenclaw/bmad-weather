import WeatherApp from "@/components/WeatherApp";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4 py-12">
      <WeatherApp />
    </main>
  );
}
