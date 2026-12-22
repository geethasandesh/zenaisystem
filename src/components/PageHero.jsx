export default function PageHero({ image, alt, eyebrow, title, text, children }) {
  return (
    <section className="photo-hero flex min-h-[62vh] items-end pb-16 pt-32 text-white">
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <div className="container-page relative z-10">
        {eyebrow ? <span className="pill">{eyebrow}</span> : null}
        <h1 className="display mt-6 max-w-4xl text-4xl text-white md:text-6xl">{title}</h1>
        {text ? <p className="mt-5 max-w-2xl text-lg text-slate-200">{text}</p> : null}
        {children}
      </div>
    </section>
  );
}
