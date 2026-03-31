export default function Banner() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="relative w-full h-auto">
        <video
          src="/banner-video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-contain py-6 md:py-8"
        />
      </div>
    </section>
  )
}
