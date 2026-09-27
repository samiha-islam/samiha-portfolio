export default function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-black text-[#173B36] md:text-4xl">
          Academic Background
        </h2>

        <div className="mx-auto mt-10 max-w-2xl space-y-6">
          <div className="rounded-2xl border border-[#DCE7E5] border-l-4 border-l-[#12968A] bg-[#FFFFFF] p-8 hover:border-[#12968A]">
            <p className="text-sm text-[#12968A]">
              2024 - Present
            </p>

            <h3 className="mt-2 text-2xl font-bold text-[#173B36]">
              B.Sc. in Computer Science & Engineering
            </h3>

            <p className="mt-3 text-[#456560]">
              Metropolitan University
            </p>

            <p className="mt-2 text-[#8FA6A2]">
              Sylhet, Bangladesh
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE7E5] border-l-4 border-l-[#12968A] bg-[#FFFFFF] p-8 hover:border-[#12968A]">
            <p className="text-sm text-[#12968A]">
              2022 - 2023
            </p>

            <h3 className="mt-2 text-2xl font-bold text-[#173B36]">
              Higher Secondary Certificate (HSC)
            </h3>

            <p className="mt-3 text-[#456560]">
              Govt. Madan Mohan College
            </p>

            <p className="mt-2 text-[#8FA6A2]">
              Sylhet, Bangladesh
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}