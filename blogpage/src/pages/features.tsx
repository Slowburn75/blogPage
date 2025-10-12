import DefaultLayout from "@/layouts/default";

"use client";


export default function FeatureBento() {
  const features = [
    {
      title: "Mobile Friendly",
      desc: "Perfectly optimized for all devices, ensuring a smooth experience anywhere.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/bento-03-mobile-friendly.png",
    },
    {
      title: "Performance",
      desc: "Lightning-fast load times and seamless navigation for your users.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/dark-bento-03-performance.png",
    },
    {
      title: "Security",
      desc: "Built with top-grade encryption and best security practices.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/dark-bento-03-security.png",
    },
    {
      title: "Powerful APIs",
      desc: "Easily integrate third-party tools and services with our APIs.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/dark-bento-03-security.png",
    },
    {
      title: "Scalability",
      desc: "Grow effortlessly — our system handles your traffic and users with ease.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/dark-bento-03-performance.png",
    },
    {
      title: "Analytics",
      desc: "Gain insights with real-time data to make smarter decisions.",
      img: "https://tailwindcss.com/plus-assets/img/component-images/bento-03-mobile-friendly.png",
    },
  ];

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-base font-semibold text-indigo-400">
          Built for growth
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-4xl font-bold tracking-tight sm:text-5xl">
          Powerful features for modern apps
        </p>

        {/* Bento Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="relative flex flex-col overflow-hidden rounded-3xl bg-gray-800 p-8"
            >
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm">{feature.desc}</p>
              </div>
              <div className="mt-6">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <div className="absolute inset-0 rounded-3xl outline outline-white/10 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
