export default function MapSection() {
  return (
    <section className="relative h-[420px] w-full grayscale-[15%] sm:h-[520px]">
      <iframe
        title="Elixir Vacation Homes location — Rolex Tower, Sheikh Zayed Road, Dubai"
        src="https://maps.google.com/maps?q=Rolex%20Tower%2C%20Sheikh%20Zayed%20Road%2C%20Dubai&t=&z=15&ie=UTF8&iwloc=&output=embed"
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
