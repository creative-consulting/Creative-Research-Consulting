import academicData from "@/data/lang/en/screen/academic-research.json";
import type { AcademicResearchPageData } from "@/types/lang";
import GoogleReviews from "@/components/screens/academic/googlereview";

const data: AcademicResearchPageData = academicData;

export default function Academic() {
  return (
    <main className="overflow-hidden bg-white text-[#41464c]">
      {/* Hero Content */}
      <section className="relative overflow-hidden z-1 bg-gradient-to-br from-blue-50 via-white to-indigo-50 sm:px-4 sm:pt-16 sm:pb-15 px-2 pt-23 pb-15">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="mx-auto max-w-4xl text-center">
            {/* <span className="inline-flex items-center rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              Academic Research Support
            </span> */}
            <p className="mx-auto max-w-3xl lg:text-[1rem] font-medium leading-5 text-primary sm:text-[0.8rem] md:[1rem]">
              {data.hero.subtitle}
            </p>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.5rem] sm:text-[2.8rem]">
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
      <section className="sm:px-6 sm:py-5 px-0 py-7">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="grid items-center sm:gap-10 gap-3 lg:grid-cols-2 lg:gap-16 sm:p-[1rem] p-0">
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
              <p className="sm:mt-6 mt-2 text-base leading-8 text-gray-600 sm:text-lg">
                {data.whoWeSupport.description}
              </p>
              {data.whoWeSupport.bottomText && (
                <p className="sm:mt-5 mt-2  text-sm leading-7 text-gray-600 sm:text-base">
                  {data.whoWeSupport.bottomText}
                </p>
              )}
            </div>

            {/* Support Items */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50 p-2 sm:p-4">
              <ul className="space-y-4">
                {data.whoWeSupport.items.map((item, index) => (
                  <li
                    key={index}
                    className="group flex items-start sm:items-center gap-4 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-md sm:p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <p className="text-sm leading-5 text-gray-700 sm:text-base sm:leading-5.5">
                      {item}
                    </p>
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
      <section id="services" className="bg-gray-50 px-0 py-8 sm:px-6 sm:py-8.5">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Section Header */}
          <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-8">
            <span className="inline-flex rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary">
              Our Expertise
            </span>

            <h2 className="sm:mt-3.5 mt-3 text-xl font-bold leading-tight sm:text-3xl">
              {data.services.heading}
            </h2>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.services.items.map((service, index) => (
              <article
                key={index}
                className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-primary/10 hover:shadow-xl sm:p-4"
              >
                {/* Card Number */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-base font-bold text-primary transition duration-300 group-hover:bg-primary group-hover:text-white sm:h-14 sm:w-14 sm:text-lg">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Service Title */}
                <h3 className="mt-5 text-lg font-bold leading-snug transition-colors group-hover:text-primary sm:text-xl">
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
                <div className="mt-auto pt-6 hidden sm:block">
                  <div className="h-1 w-25 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Research Quality, Ethics, Coverage & Budget */}
      <section
        id="research-standards"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-0 py-8 sm:px-6 sm:py-10"
      >
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Section Header */}
          <div className="mx-auto mb-5 max-w-3xl text-center sm:mb-7">
            <span className="inline-flex rounded-full border border-primary/10 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
              Our Research Commitment
            </span>

            <h2 className="mt-5 text-xl font-bold leading-tight text-[#41464c] sm:text-3xl">
              Supporting Research with Quality, Ethics and Transparency
            </h2>
          </div>

          {/* Quality Control */}
          <div className="mb-8 overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-9 lg:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
              <div>
                <span className="text-sm font-bold uppercase tracking-wider text-primary">
                  Quality Assurance
                </span>

                <h3 className="mt-3 text-xl font-bold leading-tight text-[#41464c] sm:text-3xl">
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
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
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
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-xl text-primary transition-colors group-hover:bg-primary group-hover:text-white">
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
          <div className="relative overflow-hidden border border-gray-100 bg-white p-4 shadow-sm rounded-3xl sm:p-9 lg:p-12">
            {/* Decorative Shape */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[30px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative grid sm:gap-10 gap-2 lg:grid-cols-[1.1fr_1.1fr] lg:items-center lg:gap-14">
              {/* Budget Content */}
              <div>
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 text-sm font-semibold text-black">
                  Flexible Research Solutions
                </span>

                <h3 className="mt-5 text-xl font-bold leading-tight text-black sm:text-3xl">
                  {data.budget.heading}
                </h3>

                <div className="mt-2 h-1 w-[7rem] rounded-full bg-primary" />

                <p className="sm:mt-6 mt-4 text-sm leading-7 text-black sm:text-base">
                  {data.budget.description}
                </p>
              </div>

              {/* Budget Options */}
              <div className="rounded-2xl border border-white/10 bg-white/10 pt-0 backdrop-blur-sm sm:pt-7">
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

      {/* How We Work - Process Section */}
      <section
        id="research-process"
        className="relative overflow-hidden bg-white px-0 py-8 sm:px-8 sm:py-10"
      >
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          {/* Section Header */}
          <div className="mx-auto mb-3 text-center sm:mb-16">
            <span className="inline-flex rounded-full border border-primary/10 bg-blue-50 px-4 py-2 text-sm font-semibold text-primary">
              Our Working Process
            </span>

            <h2 className="mt-5 text-xl font-bold leading-tight text-[#41464c] sm:text-3xl">
              {data.process.heading}
            </h2>
            <p className="sm:mt-5 mt-2 text-sm sm:leading-7 leading-5 text-gray-600 sm:text-base">
              A clear and structured approach to managing your academic research
              fieldwork from planning to final delivery.
            </p>
          </div>

          {/* Process Steps */}
          <div className="relative">
            {/* Desktop Timeline Line */}
            <div className="absolute left-[10%] right-[10%] top-8 hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 lg:block" />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {data.process.steps.map((step, index) => (
                <article
                  key={index}
                  className="group relative flex gap-5 rounded-2xl sm:border border-0 bg-gray-50 sm:p-5 p-2 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 border-primary/30 hover:bg-white hover:shadow-lg sm:p-3 sm:flex-col sm:items-center sm:border-transparent sm:bg-white lg:text-center sm:hover:border-gray-100 sm:hover:border-primary/30 sm:bg-gray-50 hover:border-primary/30 sm:hover:shadow-lg"
                >
                  {/* Step Number */}
                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center sm:rounded-full rounded-2xl border-4 border-white bg-primary text-xl font-extrabold text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rounded-full">
                    {String(index + 1).padStart(2, "0")}
                    {/* <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      Step {index + 1}
                    </span> */}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    {/* <span className="text-xs font-bold uppercase tracking-widest text-primary">
                      Step {index + 1}
                    </span> */}

                    <h3 className="mt-2 text-base font-bold leading-snug text-[#41464c] transition-colors group-hover:text-primary sm:text-lg">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile Connector */}
                  {index !== data.process.steps.length - 1 && (
                    <div className="absolute -bottom-8 left-[2.95rem] h-8 w-0.5 bg-primary/30 lg:hidden" />
                  )}
                </article>
              ))}
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-primary/10 bg-blue-50/70 p-3 text-center sm:mt-8 sm:p-4">
            <p className="text-sm leading-7 text-gray-700 sm:text-base">
              From the initial research brief to final deliverables, we keep the
              process structured, transparent and aligned with your agreed
              research requirements.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-white px-4 py-7 sm:px-8 sm:py-4">
        <div className="mx-auto max-w-5xl">
          {/* Section Header */}
          <div className="mx-auto sm:mb-12 mb-5 max-w-3xl text-center sm:mb-14">
            <span className="inline-flex rounded-full border border-primary/10 bg-blue-50 px-4 py-2 text-sm font-semibold text-primary">
              Got Questions?
            </span>

            <h2 className="sm:mt-5 mt-2 text-xl font-bold leading-tight text-[#41464c] sm:text-3xl ">
              {data.faq.heading}
            </h2>

            <p className="sm:mt-5 mt-2 text-sm sm:leading-7 leading-5 text-gray-600 sm:text-base">
              Find answers to common questions about our academic research
              support services.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {data.faq.items.map((item, index) => (
              <details
                key={index}
                className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 open:border-primary/30 open:shadow-md"
              >
                {/* Question */}
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                  <div className="flex items-start gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary transition-colors group-open:bg-primary group-open:text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="pt-1 text-sm font-semibold leading-6 text-[#41464c] transition-colors group-hover:text-primary sm:text-base lg:text-lg">
                      {item.question}
                    </h3>
                  </div>

                  {/* Plus / Minus Icon */}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xl font-medium text-primary transition-all duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-white">
                    <span className="group-open:hidden">+</span>
                    <span className="hidden group-open:inline">−</span>
                  </span>
                </summary>

                {/* Answer */}
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <div className="border-t border-gray-100 px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pl-[4.5rem]">
                      <p className="text-sm leading-7 text-gray-600 sm:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>

          {/* Bottom Text */}
          <div className="sm:mt-5 mt-3 text-center">
            <p className="text-sm text-gray-600 sm:text-base">
              Still have questions about your research project?
            </p>

            <a
              href="/contact"
              className="mt-3 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-[#41464c]"
            >
              Contact Our Team
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
      {/* Academic Research CTA Section */}
      <section
        id="academic-cta"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4 py-7 sm:px-6 sm:py-10"
      >
        <div className="container px-0 sm:px-4 mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#41464c] px-4 py-5 shadow-xl sm:px-10 sm:py-10">
            {/* Decorative Shapes */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
              {/* CTA Heading */}
              <div>
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  Start Your Research Journey
                </span>

                <h2 className="sm:mt-6 mt-3  font-extrabold leading-tight text-white text-xl sm:text-5xl">
                  {data.cta.heading}
                </h2>

                <div className="sm:mt-6 mt:2 h-1 sm:w-20 w-26 rounded-full bg-primary" />

                <p className="mt-6 text-base sm:leading-8 leading-6 text-gray-300 sm:text-lg">
                  {data.cta.description}
                </p>

                {/* CTA Button */}
                <a
                  href={data.cta.buttonLink}
                  className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-primary sm:px-6 px-3 sm:py-4 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-primary hover:shadow-xl sm:px-8 sm:text-base"
                >
                  {data.cta.buttonText}
                  <span aria-hidden="true" className="text-lg">
                    →
                  </span>
                </a>

                {/* Email */}
                <div className="mt-8 border-t border-white/15 pt-6">
                  <p className="text-sm font-medium text-gray-400">
                    Have a research enquiry?
                  </p>

                  <a
                    href={`mailto:${data.cta.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-primary sm:text-base"
                  >
                    <span aria-hidden="true">✉</span>
                    {data.cta.email}
                  </a>
                </div>
              </div>

              {/* Required Information Card */}
              <div className="rounded-2xl border border-white/10 bg-white shadow-lg sm:p-9 py-4 px-[0.8rem]">
                <div className="mb-6">
                  <span className="text-sm font-bold uppercase tracking-wider text-primary">
                    Before You Contact Us
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-[#41464c] sm:text-2xl">
                    Information to Include
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    For an accurate quotation, please include:
                  </p>
                </div>

                <ul className="grid gap-3 sm:grid-cols-2">
                  {data.cta.requiredInformation.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 transition-all duration-300 hover:border-primary/30 hover:bg-blue-50/50"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                        ✓
                      </span>

                      <span className="text-sm leading-6 text-gray-700">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Note */}
                <div className="mt-6 rounded-xl bg-blue-50 p-4">
                  <p className="text-sm leading-6 text-gray-600">
                    Providing these details will help our team better understand
                    your research requirements and prepare a suitable quotation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <GoogleReviews data={data.googleReviews} />
    </main>
  );
}
