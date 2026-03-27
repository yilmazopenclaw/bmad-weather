interface CityNotFoundProps {
  query: string;
}

export default function CityNotFound({ query }: CityNotFoundProps) {
  return (
    <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white backdrop-blur-lg">
      <span className="mb-4 block text-5xl">🔍</span>
      <h3 className="mb-2 text-xl font-semibold">Şehir bulunamadı</h3>
      <p className="text-white/60">
        &ldquo;{query}&rdquo; için hava durumu verisi bulunamadı. Lütfen
        başka bir şehir deneyin.
      </p>
    </div>
  );
}
