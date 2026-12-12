export default function Gallery({ images }) {
  if (!images?.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {images.map((image, index) => (
        <figure
          key={image}
          className="rounded-2xl overflow-hidden border border-[#E4E4E2] bg-[#FFFFFF] aspect-[16/10]"
        >
          <img
            src={image}
            alt={`Project visual ${index + 1}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </figure>
      ))}
    </div>
  );
}
