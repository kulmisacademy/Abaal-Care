interface PageHeaderProps {
  label?: string;
  title: React.ReactNode;
  description?: string;
}

export function PageHeader({ label, title, description }: PageHeaderProps) {
  return (
    <section className="page-header">
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <div className="container-custom px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {label && <span className="section-label">{label}</span>}
        <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl mt-5 mb-5 text-balance leading-[1.1]">
          {title}
        </h1>
        {description && (
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">{description}</p>
        )}
        <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-brand-purple to-brand-orange mx-auto" />
      </div>
    </section>
  );
}
