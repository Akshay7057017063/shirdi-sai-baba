export default function GalleryPage() {
  return (
    <main className="px-6 py-20">
      <div className="mx-auto max-w-7xl text-center">
        <h1 className="text-4xl font-bold text-orange-700">Gallery</h1>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="h-64 rounded-3xl bg-orange-200"></div>
          <div className="h-64 rounded-3xl bg-orange-200"></div>
          <div className="h-64 rounded-3xl bg-orange-200"></div>
          <div className="h-64 rounded-3xl bg-orange-200"></div>
          <div className="h-64 rounded-3xl bg-orange-200"></div>
          <div className="h-64 rounded-3xl bg-orange-200"></div>
        </div>
      </div>
    </main>
  );
}