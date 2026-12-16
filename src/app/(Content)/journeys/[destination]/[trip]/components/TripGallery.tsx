export default function TripGallery({ images }: { images: string[] }) {
  const [main, ...rest] = images;
  return (
    <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr]">
      <img
        src={main}
        alt=""
        className="h-full min-h-[240px] w-full rounded-2xl object-cover lg:min-h-[420px]"
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {rest.slice(0, 2).map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className="h-full min-h-[160px] w-full rounded-2xl object-cover lg:min-h-0"
          />
        ))}
      </div>
    </div>
  );
}
