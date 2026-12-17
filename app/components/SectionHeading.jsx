export default function SectionHeading({ label, title, bigLabel = false }) {
  return (
    <div className="mb-14 mx-auto w-full max-w-xl flex flex-col gap-3">
      {/* LABEL BUBBLE (pink, left) */}
      <div className="self-start bg-pink-400 text-black rounded-3xl rounded-bl-md px-5 py-2.5 shadow-md">
        <span
          className={`font-semibold uppercase tracking-[0.15em] ${
            bigLabel ? "text-xl sm:text-2xl" : "text-sm sm:text-base"
          }`}
        >
          {label}
        </span>
      </div>

      {/* TITLE BUBBLE (white, right) */}
      <div className="self-end bg-white text-black border-2 border-pink-400 rounded-3xl rounded-br-md px-6 py-3 shadow-md">
        <h2
          className={`font-semibold ${
            bigLabel
              ? "text-2xl sm:text-3xl"
              : "text-3xl sm:text-4xl md:text-5xl"
          }`}
        >
          {title}
        </h2>
      </div>
    </div>
  )
}