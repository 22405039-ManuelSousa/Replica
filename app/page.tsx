import ProductSpinner from "@/app/components/ProductSpinner";

export default function Home() {
  return (
    <main className="bg-white">
      
      {/* 1. O HERO (Ocupa os primeiros 350vh de scroll) */}
      {/* O texto muda aqui dentro: Replica -> Catalog -> History -> Reviews */}
      <ProductSpinner />

      {/* 2. CATALOG SECTION (Onde o utilizador aterra se continuar a scrollar OU clicar em Catalog) */}
      <section id="catalog" className="min-h-screen py-20 px-4 max-w-7xl mx-auto border-t">
        <h2 className="text-4xl font-serif text-center mb-10">The Collection</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
           {/* Placeholders dos produtos */}
           {[1,2,3,4,5,6,7,8].map((item) => (
             <div key={item} className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                <span className="text-gray-400 font-mono">Product {item}</span>
             </div>
           ))}
        </div>
      </section>

      {/* 3. HISTORY SECTION */}
      <section id="history" className="min-h-screen flex items-center justify-center bg-gray-50 border-t">
        <div className="max-w-2xl text-center px-4">
            <h2 className="text-4xl font-serif mb-6">Our History</h2>
            <p className="font-mono text-gray-600">
                It started in Florence, 2003. A memory captured in a bottle...
            </p>
        </div>
      </section>

      {/* 4. REVIEWS SECTION */}
      <section id="reviews" className="min-h-screen py-20 px-4 max-w-7xl mx-auto border-t">
        <h2 className="text-4xl font-serif text-center mb-10">Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gray-50">"Smells exactly like lazy sunday morning."</div>
            <div className="p-8 bg-gray-50">"My favorite scent ever."</div>
            <div className="p-8 bg-gray-50">"Pure nostalgia."</div>
        </div>
      </section>

    </main>
  );
}