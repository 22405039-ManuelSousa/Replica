import ProductSpinner from "@/app/components/ProductSpinner";

export default function Home() {
  return (
    <main className="bg-white">
      
      {/* 1. O HERO (Ocupa os primeiros 350vh de scroll) */}
      {/* O texto muda aqui dentro: Replica -> Catalog -> History -> Reviews */}
      <ProductSpinner />

     {/* 2. CATALOG SECTION */}
<section id="catalog" className="min-h-screen py-20 px-4 max-w-7xl mx-auto bg-white">
  <div className="flex flex-col items-center mb-12">
    <span className="font-mono text-xs tracking-widest text-gray-500 uppercase mb-2">The Collection</span>
    <h2 className="text-3xl font-serif text-black">Fragrances</h2>
  </div>

  {/* Grelha ajustada: gap-4 para telemóveis, gap-8 para pc */}
  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
        <div key={item} className="group cursor-pointer">
          {/* Imagem do Produto */}
          <div className="aspect-[3/4] bg-gray-50 mb-3 relative overflow-hidden rounded-sm">
             {/* Simulação de imagem */}
             <div className="absolute inset-0 bg-neutral-100 flex items-center justify-center text-gray-300">
                Product Img
             </div>
          </div>
          {/* Detalhes Minimalistas */}
          <h3 className="font-serif text-lg leading-tight group-hover:underline decoration-1 underline-offset-4">Lazy Sunday Morning</h3>
          <p className="font-mono text-xs text-gray-500 mt-1">100ml / 3.4 oz</p>
          <p className="font-mono text-sm mt-1">$160.00</p>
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