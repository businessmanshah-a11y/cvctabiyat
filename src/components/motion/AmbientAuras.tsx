export function AmbientAuras() {
  /* Zero-lag static CSS radial gradients — zero filter:blur() repaint cost during scroll */
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(640px circle at 88% 8%, rgba(196, 229, 209, 0.42), transparent 70%), radial-gradient(580px circle at 12% 44%, rgba(220, 235, 226, 0.48), transparent 70%), radial-gradient(420px circle at 72% 92%, rgba(200, 40, 41, 0.045), transparent 70%)",
      }}
    />
  );
}
