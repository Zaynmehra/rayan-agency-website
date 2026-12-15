export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="aurora-blob-a absolute -left-[15vw] -top-[20vh] h-[70vh] w-[60vw] rounded-full bg-brand opacity-[0.16] blur-[120px]" />
      <div className="aurora-blob-b absolute -bottom-[25vh] -right-[10vw] h-[75vh] w-[55vw] rounded-full bg-brand-2 opacity-[0.12] blur-[140px]" />
      <div className="aurora-blob-a absolute left-[35vw] top-[40vh] h-[40vh] w-[30vw] rounded-full bg-brand opacity-[0.07] blur-[120px]" />
    </div>
  );
}
