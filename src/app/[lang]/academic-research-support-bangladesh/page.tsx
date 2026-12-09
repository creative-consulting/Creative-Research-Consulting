import academicData from "@/data/lang/en/screen/academic-research.json";
import type { AcademicResearchPageData } from "@/types/lang";

const data: AcademicResearchPageData = academicData;

export default function Academic() {
  return (
    // <main className="container px-4 sm:px-6 lg:px-8 mx-auto">
    //   <section className="mt-7">
    //     <h1>{data.hero.title}</h1>
    //     <p>{data.hero.subtitle}</p>
    //     <p>{data.hero.description}</p>
    //   </section>

    //   <section>
    //     <h2>{data.whoWeSupport.heading}</h2>
    //     <p>{data.whoWeSupport.description}</p>

    //     <ul>
    //       {data.whoWeSupport.items.map((item, index) => (
    //         <li key={index}>{item}</li>
    //       ))}
    //     </ul>
    //   </section>

    //   <section>
    //     <h2>{data.services.heading}</h2>

    //     {data.services.items.map((service, index) => (
    //       <div key={index}>
    //         <h3>{service.title}</h3>

    //         {service.paragraphs.map((paragraph, paragraphIndex) => (
    //           <p key={paragraphIndex}>{paragraph}</p>
    //         ))}

    //         {service.subHeading && <h4>{service.subHeading}</h4>}

    //         {service.features && (
    //           <ul>
    //             {service.features.map((feature, featureIndex) => (
    //               <li key={featureIndex}>{feature}</li>
    //             ))}
    //           </ul>
    //         )}

    //         {service.bottomText && <p>{service.bottomText}</p>}
    //       </div>
    //     ))}
    //   </section>
    // </main>
    <main className="overflow-hidden bg-white text-[#41464c]">
      {/* Hero Content */}
      <section className="relative overflow-hidden z-1 bg-gradient-to-br from-blue-50 via-white to-indigo-50 sm:px-4 sm:py-22 px-2 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-4xl text-center">
            {/* <span className="inline-flex items-center rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              Academic Research Support
            </span> */}
            <p className="mx-auto max-w-3xl lg:text-[1rem] font-medium leading-5 text-primary sm:text-[0.8rem] md:[1rem]">
              {data.hero.subtitle}
            </p>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-[2.5rem] lg:text-[2.8rem]">
              {data.hero.title}
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-base sm:leading-7 text-gray-600 sm:text-lg leading-6">
              {data.hero.description}
            </p>

            {/* <div className="mx-auto mt-8 h-1.5 w-20 rounded-full bg-primary" /> */}
          </div>
        </div>

        {/* Decorative Shapes */}
        <div className="pointer-events-none -z-1 absolute -right-16 top-10 h-40 w-40 rounded-full border-[20px] border-blue-100/60 sm:h-56 sm:w-56" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-indigo-100/40 blur-2xl sm:h-56 sm:w-56" />
      </section>

      {/* Who We Support */}
      <section className="sm:px-6 sm:py-10 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 p-[1rem] p-0">
            {/* Heading and Description */}
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Who We Work With
              </span>

              <h2 className="font-bold leading-tight text-lg sm:text-3xl mt-4 mb-2">
                {data.whoWeSupport.heading}
              </h2>

              <div className=" h-1 w-20 rounded-full bg-primary" />

              <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                {data.whoWeSupport.subHeading}
              </p>
              <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                {data.whoWeSupport.description}
              </p>
              {data.whoWeSupport.bottomText && (
                <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
                  {data.whoWeSupport.bottomText}
                </p>
              )}
            </div>

            {/* Support Items */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5 sm:p-8">
              <ul className="space-y-4">
                {data.whoWeSupport.items.map((item, index) => (
                  <li
                    key={index}
                    className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-md sm:p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="pt-1 text-sm leading-6 text-gray-700 sm:text-base sm:leading-7">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* {data.whoWeSupport.bottomText && (
                <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
                  {data.whoWeSupport.bottomText}
                </p>
              )} */}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="bg-gray-50 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <span className="inline-flex rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary">
              Our Expertise
            </span>

            <h2 className="mt-5 text-xl font-bold leading-tight sm:text-4xl lg:text-2xl">
              {data.services.heading}
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.services.items.map((service, index) => (
              <article
                key={index}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/10 hover:shadow-xl sm:p-7"
              >
                {/* Card Number */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary transition duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-lg">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Service Title */}
                <h3 className="mt-5 text-xl font-bold leading-snug transition-colors group-hover:text-primary sm:text-2xl">
                  {service.title}
                </h3>

                {/* Service Paragraphs */}
                <div className="mt-4 space-y-3">
                  {service.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-sm leading-7 text-gray-600 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Subheading */}
                {service.subHeading && (
                  <h4 className="mt-5 text-base font-bold text-[#41464c] sm:text-lg">
                    {service.subHeading}
                  </h4>
                )}

                {/* Features */}
                {service.features && service.features.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-600 sm:text-base"
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Bottom Text */}
                {service.bottomText && (
                  <p className="mt-5 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600 sm:text-base">
                    {service.bottomText}
                  </p>
                )}

                {/* Bottom Accent */}
                <div className="mt-auto pt-6">
                  <div className="h-1 w-12 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Research Quality, Ethics, Coverage & Budget */}
      <section
        id="research-standards"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
            <span className="inline-flex rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              Our Research Commitment
            </span>

            <h2 className="mt-5 text-2xl font-bold leading-tight text-[#41464c] sm:text-3xl lg:text-4xl">
              Supporting Research with Quality, Ethics and Transparency
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-primary" />
          </div>

          {/* Quality Control */}
          <div className="mb-8 overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary">
                  Quality Assurance
                </span>

                <h3 className="mt-3 text-2xl font-bold leading-tight text-[#41464c] sm:text-3xl">
                  {data.qualityControl.heading}
                </h3>

                <div className="mt-5 h-1 w-16 rounded-full bg-primary" />

                <p className="mt-6 text-base leading-8 text-gray-600">
                  {data.qualityControl.description}
                </p>

                <p className="mt-5 text-sm leading-7 text-gray-500">
                  Depending on the methodology and approved protocol, our checks
                  may include:
                </p>
              </div>

              <div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {data.qualityControl.features.map((feature, index) => (
                    <li
                      key={index}
                      className="group flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition duration-300 hover:border-primary/30 hover:bg-white hover:shadow-md"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        ✓
                      </span>

                      <span className="text-sm leading-6 text-gray-700 sm:text-base">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-xl border-l-4 border-primary bg-blue-50/70 p-5 sm:p-6">
              <p className="text-sm leading-7 text-gray-700 sm:text-base">
                {data.qualityControl.bottomText}
              </p>
            </div>
          </div>

          {/* Ethical Research & Coverage */}
          <div className="mb-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Ethical Research */}
            <article className="group flex h-full flex-col rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 lg:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                ♧
              </div>

              <span className="mt-6 text-sm font-bold uppercase tracking-wider text-primary">
                Research Ethics
              </span>

              <h3 className="mt-3 text-xl font-bold leading-snug text-[#41464c] sm:text-2xl">
                {data.ethicalResearch.heading}
              </h3>

              <div className="mt-4 h-1 w-14 rounded-full bg-primary" />

              <div className="mt-6 flex-1 space-y-4">
                {data.ethicalResearch.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-7 text-gray-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>

            {/* Bangladesh Coverage */}
            <article className="group flex h-full flex-col rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8 lg:p-9">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                ◎
              </div>

              <span className="mt-6 text-sm font-bold uppercase tracking-wider text-primary">
                Our Reach
              </span>

              <h3 className="mt-3 text-xl font-bold leading-snug text-[#41464c] sm:text-2xl">
                {data.coverage.heading}
              </h3>

              <div className="mt-4 h-1 w-14 rounded-full bg-primary" />

              <div className="mt-6 flex-1 space-y-4">
                {data.coverage.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-7 text-gray-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          </div>

          {/* Academic Budget */}
          <div className="relative overflow-hidden border border-gray-100 bg-white p-6 shadow-sm rounded-3xl sm:p-9 lg:p-12">
            {/* Decorative Shape */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[30px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1.1fr] lg:items-center lg:gap-14">
              {/* Budget Content */}
              <div>
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 text-sm font-semibold text-black">
                  Flexible Research Solutions
                </span>

                <h3 className="mt-5 text-2xl font-bold leading-tight text-black sm:text-3xl lg:text-4xl">
                  {data.budget.heading}
                </h3>

                <div className="mt-2 h-1 w-[7rem] rounded-full bg-primary" />

                <p className="mt-6 text-sm leading-7 text-black sm:text-base">
                  {data.budget.description}
                </p>
              </div>

              {/* Budget Options */}
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm sm:p-7">
                <h4 className="mb-5 text-lg font-bold text-black">
                  Available Support Options
                </h4>

                <ul className="grid gap-3 sm:grid-cols-2">
                  {data.budget.options.map((option, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 transition duration-300 hover:bg-white/10"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        ✓
                      </span>

                      <span className="text-sm leading-6 text-black">
                        {option}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Budget Bottom Text */}
            <div className="relative mt-8 rounded-xl p-5 sm:p-6 bg-[#3080ff14] backdrop-blur-[72rem]">
              <p className="text-sm leading-7 text-black sm:text-base">
                {data.budget.bottomText}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
