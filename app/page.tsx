import CurrentYear from "./current-year";

const foodImages = {
  hero: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=2000&q=85",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  quick: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  chill: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80",
  vendor: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
};

const experiences = [
  {
    title: "Fast Foods & Restaurants",
    description: "Discover restaurants and delicious meals around you.",
    image: foodImages.restaurant,
    link: "#restaurants",
  },
  {
    title: "Quick Orders",
    description: "Find your favourites and order with ease.",
    image: foodImages.quick,
    link: "#quick-orders",
  },
  {
    title: "Cup & Chill",
    description: "Refresh yourself with drinks and treats.",
    image: foodImages.chill,
    link: "#cup-and-chill",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-[#171717]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
          <a href="#" className="flex shrink-0 items-center gap-3">
            <img
              src="/logo.png"
              alt="Gourmet Connect"
              className="h-12 w-auto object-contain"
            />
            <span className="text-lg font-extrabold tracking-tight">
              Gourmet Connect
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <a href="#" className="hover:text-[#8B0000]">Home</a>
            <a href="#quick-orders" className="hover:text-[#8B0000]">Quick Orders</a>
            <a href="#restaurants" className="hover:text-[#8B0000]">Restaurants</a>
            <a href="#cup-and-chill" className="hover:text-[#8B0000]">Cup & Chill</a>
          </nav>

          <a
            href="#food-search"
            className="rounded-full bg-[#8B0000] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#680000]"
          >
            Order Now
          </a>
        </div>
      </header>

      {/* Search section */}
      <section id="food-search" className="bg-[#D9A520] px-5 pb-12 pt-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5D3900]">
              Good food. Great connections.
            </p>
            <h1 className="mt-2 text-3xl font-black md:text-5xl">
              What are you craving today?
            </h1>
            <p className="mt-3 text-sm font-medium text-[#382500] md:text-base">
              Discover great food and food businesses across Ghana.
            </p>
          </div>

          <div className="mx-auto flex max-w-3xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row">
            <select
              aria-label="Food category"
              className="rounded-xl border-0 bg-gray-50 px-4 py-4 text-sm font-semibold outline-none sm:w-44"
            >
              <option>All categories</option>
              <option>Restaurants</option>
              <option>Quick Orders</option>
              <option>Cup & Chill</option>
            </select>

            <input
              type="search"
              placeholder="Search for food, restaurants or vendors..."
              className="min-w-0 flex-1 rounded-xl px-4 py-4 text-sm outline-none"
            />

            <button
              type="button"
              className="rounded-xl bg-[#8B0000] px-8 py-4 font-bold text-white transition hover:bg-[#680000]"
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Hero */}
      <section className="relative flex min-h-[490px] items-center overflow-hidden md:min-h-[590px]">
        <img
          src={foodImages.hero}
          alt="A selection of delicious meals"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 text-white">
          <p className="mb-4 text-lg font-bold tracking-wide text-[#F2CA54]">
            WELCOME TO GOURMET CONNECT
          </p>
          <h2 className="max-w-3xl text-5xl font-black leading-tight md:text-7xl">
            Where Food Flavours Meet Connections.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/90 md:text-lg">
            Your connection to amazing meals, restaurants and food vendors.
            Explore, order and enjoy great food, wherever you are.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#restaurants"
              className="rounded-full bg-[#D9A520] px-8 py-4 font-extrabold text-black transition hover:bg-[#edbd37]"
            >
              Explore Food
            </a>
            <a
              href="#become-a-vendor"
              className="rounded-full border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
            >
              Become a Vendor
            </a>
          </div>
        </div>
      </section>

      {/* Three food experiences */}
      <section className="bg-[#8B0000] px-5 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center text-white">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#F2CA54]">
              Explore Gourmet Connect
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              Something Delicious Awaits
            </h2>
            <p className="mt-3 text-white/80">
              Find the food experience that suits your mood.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {experiences.map((item) => (
              <a
                key={item.title}
                href={item.link}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-block font-bold text-[#8B0000]">
                    Explore →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Marketplace introduction */}
      <section id="restaurants" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8B0000]">
              Your food marketplace
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              Great food. Great vendors. One connection.
            </h2>
            <p className="mt-5 leading-8 text-gray-600">
              Gourmet Connect brings customers and food businesses together.
              Discover restaurants, local food vendors and exciting food
              options from different locations across Ghana.
            </p>
            <a
              href="#food-search"
              className="mt-8 inline-block rounded-full bg-[#8B0000] px-7 py-4 font-bold text-white transition hover:bg-[#680000]"
            >
              Discover Food
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl">
            <img
              src={foodImages.vendor}
              alt="A welcoming restaurant"
              className="h-[350px] w-full object-cover md:h-[430px]"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 px-5 py-20" id="quick-orders">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8B0000]">
              Simple and convenient
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              How Gourmet Connect Works
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Discover",
                description: "Browse food options and find a vendor that suits you.",
              },
              {
                number: "02",
                title: "Place Your Order",
                description: "Choose your meals and submit your order.",
              },
              {
                number: "03",
                title: "Enjoy Your Food",
                description: "Receive your order through vendor or platform delivery.",
              },
            ].map((step) => (
              <div key={step.number} className="rounded-2xl bg-white p-8 shadow-sm">
                <span className="text-4xl font-black text-[#D9A520]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vendor invitation */}
      <section
        id="become-a-vendor"
        className="bg-[#D9A520] px-5 py-16"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#5D3900]">
              Grow with us
            </p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">
              Own a food business?
            </h2>
            <p className="mt-3 max-w-2xl text-[#382500]">
              Bring your restaurant or food business to Gourmet Connect and
              connect with more customers.
            </p>
          </div>
          <a
            href="#"
            className="shrink-0 rounded-full bg-[#8B0000] px-8 py-4 font-bold text-white transition hover:bg-[#680000]"
          >
            Join as a Vendor
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <h3 className="text-lg font-extrabold">Menu</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
                <a href="#" className="hover:text-[#D9A520]">Home</a>
                <a href="#quick-orders" className="hover:text-[#D9A520]">Quick Orders</a>
                <a href="#restaurants" className="hover:text-[#D9A520]">Restaurants</a>
                <a href="#cup-and-chill" className="hover:text-[#D9A520]">Cup & Chill</a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-extrabold">About Us</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
                <a href="#" className="hover:text-[#D9A520]">About Gourmet Connect</a>
                <a href="#become-a-vendor" className="hover:text-[#D9A520]">Become a Vendor</a>
                <a href="#" className="hover:text-[#D9A520]">Contact Us</a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-extrabold">Policies</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
                <a href="#" className="hover:text-[#D9A520]">Privacy Policy</a>
                <a href="#" className="hover:text-[#D9A520]">Terms of Use</a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-extrabold">Customer Service</h3>
              <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
                <a href="#" className="hover:text-[#D9A520]">FAQs</a>
                <a href="#" className="hover:text-[#D9A520]">Help & Support</a>
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-white/20 pt-8">
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <img
                    src="/logo-white.png"
                    alt="Gourmet Connect"
                    className="h-10 w-auto object-contain"
                  />
                  <span className="text-2xl font-black">Gourmet Connect</span>
                </div>
                <p className="mt-3 text-sm text-gray-400">
                  Connecting people through great food.
                </p>
              </div>
              <p className="text-sm text-gray-400">
                © <CurrentYear /> Gourmet Connect. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
