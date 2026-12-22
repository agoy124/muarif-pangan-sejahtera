export default function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-2 block">
        {subtitle}
      </span>
      <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
        {title}
      </h2>
      <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
    </div>
  );
}