"use client";

import { useEffect, useRef, useState } from "react";

type GoogleReview = {
  id: number;
  name: string;
  avatar: string;
  meta: string;
  date: string;
  rating: number;
  text: string;
};

type GoogleReviewsProps = {
  data: {
    label: string;
    heading: string;
    description: string;
    rating: string;
    ratingText: string;
    reviews: GoogleReview[];
    readMoreText: string;
    googleReviewsUrl: string;
  };
};

export default function GoogleReviews({ data }: GoogleReviewsProps) {
  const reviews = data.reviews;

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  const [visibleCount, setVisibleCount] = useState(3);
  const [cardWidth, setCardWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  // Responsive slider
  useEffect(() => {
    const updateSlider = () => {
      const width = window.innerWidth;

      const count = width >= 1024 ? 3 : width >= 640 ? 2 : 1;

      setVisibleCount(count);

      if (containerRef.current) {
        setCardWidth(containerRef.current.clientWidth / count);
      }
    };

    updateSlider();

    const observer = new ResizeObserver(updateSlider);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    window.addEventListener("resize", updateSlider);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSlider);
    };
  }, []);

  // Keep index within available range
  useEffect(() => {
    setCurrentIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  // Next slide
  const nextSlide = () => {
    setCurrentIndex((index) => (index >= maxIndex ? 0 : index + 1));
  };

  // Previous slide
  const prevSlide = () => {
    setCurrentIndex((index) => (index <= 0 ? maxIndex : index - 1));
  };

  // Autoplay
  useEffect(() => {
    if (isPaused || maxIndex === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((index) => (index >= maxIndex ? 0 : index + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  // Pointer drag and swipe
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;

    const distance = e.clientX - dragStartX.current;

    if (distance < -50) {
      nextSlide();
    } else if (distance > 50) {
      prevSlide();
    }

    dragStartX.current = null;
    setIsPaused(false);
  };

  const handlePointerCancel = () => {
    dragStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section className="bg-[#f8fafc] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            {data.label}
          </span>

          <h2 className="mb-4 text-3xl font-bold text-[#41464c] md:text-4xl">
            {data.heading}
          </h2>

          <p className="text-base leading-7 text-gray-600">
            {data.description}
          </p>

          {/* Overall Rating */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="text-xl font-bold text-[#41464c]">
              {data.rating}
            </span>

            <span className="text-lg tracking-wide text-amber-400">★★★★★</span>

            <span className="text-sm text-gray-500">{data.ratingText}</span>
          </div>
        </div>

        {/* Reviews Slider */}
        {reviews.length > 0 && (
          <div
            ref={containerRef}
            className="overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            style={{ touchAction: "pan-y" }}
          >
            <div
              className="flex items-stretch transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * cardWidth}px)`,
              }}
            >
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="shrink-0 px-3"
                  style={{ width: `${cardWidth}px` }}
                >
                  <div className="flex h-full min-h-[310px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">
                    {/* Reviewer Information */}
                    <div className="mb-4 flex items-center gap-3">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="h-12 w-12 shrink-0 rounded-full border border-gray-200 object-cover"
                        loading="lazy"
                        draggable={false}
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-semibold text-[#41464c]">
                          {review.name}
                        </h3>

                        <p className="text-xs text-gray-500">{review.meta}</p>
                      </div>

                      {/* Google Icon */}
                      <span
                        className="text-xl font-bold text-[#4285F4]"
                        aria-label="Google review"
                      >
                        G
                      </span>
                    </div>

                    {/* Rating and Date */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div
                        className="text-lg tracking-wide text-amber-400"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {"★".repeat(review.rating)}
                      </div>

                      <span className="shrink-0 text-xs text-gray-400">
                        {review.date}
                      </span>
                    </div>

                    {/* Review Text */}
                    <p className="text-sm leading-7 text-gray-600">
                      “{review.text}”
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Slider Controls */}
        {reviews.length > visibleCount && (
          <div className="mt-8 flex items-center justify-center gap-5">
            {/* Previous Button */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-xl text-[#41464c] transition hover:border-primary hover:bg-primary hover:text-white"
            >
              &#8592;
            </button>

            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? "w-7 bg-primary"
                      : "w-2.5 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-xl text-[#41464c] transition hover:border-primary hover:bg-primary hover:text-white"
            >
              &#8594;
            </button>
          </div>
        )}

        {/* Read All Reviews */}
        <div className="mt-8 text-center">
          <a
            href={data.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:underline"
          >
            {data.readMoreText}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
