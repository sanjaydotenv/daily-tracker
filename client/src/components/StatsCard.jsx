function StatsCard({ icon: Icon, title, value, description }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-5 sm:p-6 hover:-translate-y-1 transition duration-300">

      <div className="flex items-center justify-between">

        <div className="w-11 h-11 rounded-xl bg-surface-secondary text-primary flex items-center justify-center">
          <Icon size={23} />
        </div>

        <span className="text-xs uppercase tracking-wider text-muted font-semibold">
          {title}
        </span>

      </div>

      <h2 className="text-3xl font-bold text-text mt-5">
        {value}
      </h2>

      <p className="text-sm text-muted mt-1">
        {description}
      </p>

    </div>
  );
}

export default StatsCard;