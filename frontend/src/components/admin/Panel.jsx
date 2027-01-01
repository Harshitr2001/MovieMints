export const Panel = ({ title, className = '', children }) => (
  <section
    className={`rounded-lg border border-line bg-secondary p-5 ${className}`}
  >
    <h2 className="mb-2 text-xl font-semibold">{title}</h2>
    {children}
  </section>
);
