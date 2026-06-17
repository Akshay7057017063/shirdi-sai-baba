type GalleryCardProps = {
  image: string;
  title: string;
};

export default function GalleryCard({ image, title }: GalleryCardProps) {
  return (
    <div className="group relative h-64 overflow-hidden rounded-3xl shadow-md">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute bottom-5 left-5">
        <h3 className="text-xl font-extrabold text-white">{title}</h3>
      </div>
    </div>
  );
}