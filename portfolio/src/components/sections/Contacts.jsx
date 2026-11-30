const facts = [
  { label: "Location", value: "Cebu City, Philippines" },
  { label: "Focus", value: "Full-stack web development" },
  { label: "Stack", value: "React, Django REST, PostgreSQL" },
];

function Contacts() {
  return (
    <section
      id="contact"
      className="mx-auto flex min-h-[60vh] max-w-6xl scroll-mt-24 flex-col justify-center px-4 py-20 sm:px-6"
    >
      <h2 className="text-3xl font-bold tracking-tight">Contacts</h2>
      <span
        aria-hidden="true"
        className="mt-3 block h-[3px] w-16 bg-foreground"
      />

      <p className="mt-6 max-w-2xl text-muted-foreground sm:text-lg">
        I'm Zandro, a developer based in Cebu City. I enjoy building web apps
        from the database up to the interface, and I like keeping them clean,
        responsive and easy to use.
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-3">
        {facts.map(({ label, value }) => (
          <li
            key={label}
            className="border border-border bg-card/70 p-5 backdrop-blur-md transition-colors hover:border-hover-2"
          >
            <p className="font-mono text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 font-heading font-semibold">{value}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Contacts;
