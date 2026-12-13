export const Support_Landing = () => {
  return (
    <section id="support" className="flex flex-col gap-5 scroll-mt-20">
      <header className="font-bold text-xl text-green-500 flex justify-center">
        Support
      </header>

      <div className="flex flex-row justify-center items-center gap-3">
        <button className="border rounded-md text-xl p-4 flex flex-col gap-2 items-center">
          Contact Developer:
          <span className="font-semibold text-md">shensarsale25@gmail.com</span>
        </button>

        <button className="border rounded-md text-xl p-4 flex flex-col gap-2 items-center">
          Support Emier:
          <span className="font-semibold text-md">EmierOfficial@gmail.com</span>
        </button>
      </div>
    </section>
  )
}