// A finger on the button around it, when the model presses it by itself
function AppTap() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-20 -mt-6 -ml-6 size-12 animate-tap rounded-full border-[1.5px] border-white/75 bg-[rgb(120_120_128/0.34)]"
    />
  );
}

export default AppTap;
