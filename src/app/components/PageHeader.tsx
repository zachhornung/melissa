interface PageHeaderProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function PageHeader({ title, description, icon }: PageHeaderProps) {
  return (
    <div className="bg-[#3d3328] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-4 mb-4">
          {icon && <div className="text-[#a8714f]">{icon}</div>}
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            {title}
          </h1>
        </div>
        <p className="text-lg text-white/80 max-w-3xl">{description}</p>
      </div>
    </div>
  );
}
