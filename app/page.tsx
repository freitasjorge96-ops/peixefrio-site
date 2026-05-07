"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

          <img
            src="/logo-peixefrio-color.png"
            alt="Peixefrio"
            className="h-16 w-auto"
          />

          <nav className="flex gap-6 text-sm font-medium">
            <a href="#historia">História</a>
            <a href="#produtos">Produtos</a>
            <a href="#marcas">Marcas</a>
            <a href="#contactos">Contactos</a>
          </nav>

        </div>
      </header>

      <section className="bg-blue-900 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

          <div>
            <h1 className="text-5xl font-bold mb-6">
              40 anos de confiança e qualidade alimentar
            </h1>

            <p className="text-xl text-blue-100">
              A Peixefrio distribui produtos alimentares congelados,
              café, bebidas, vinhos e marcas de referência
              na Ilha Terceira e em várias ilhas dos Açores.
            </p>
          </div>

          <div className="bg-white/10 rounded-3xl p-8">
            <h2 className="text-2xl font-semibold mb-4">
              Experiência, qualidade e confiança
            </h2>

            <p className="text-blue-100">
              Empresa familiar dedicada ao comércio alimentar
              há mais de 40 anos.
            </p>
          </div>

        </div>
      </section>

      <section
        id="historia"
        className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-3 gap-12"
      >

        <div className="lg:col-span-2">

          <p className="text-blue-700 font-semibold mb-3">
            A nossa história
          </p>

          <h2 className="text-4xl font-bold mb-6">
            Peixefrio celebra 40 anos de história
          </h2>

          <p className="mb-4 text-slate-700">
            A Peixefrio, empresa familiar sediada na Praia da Vitória,
            celebra este ano 40 anos de atividade.
          </p>

          <p className="mb-4 text-slate-700">
            Fundada por Manuel Nascimento,
            conhecido como “Mercadinho”.
          </p>

          <p className="text-slate-700">
            Hoje afirma-se como uma referência regional
            assente na experiência, qualidade e confiança.
          </p>

        </div>

        <div className="space-y-6">

          <div className="bg-blue-100 rounded-3xl p-6">

            <img
              src="/fundador-peixefrio.png"
              alt="Fundador"
              className="rounded-2xl mb-4"
            />

            <h3 className="text-2xl font-bold text-blue-900">
              Manuel Nascimento
            </h3>

            <p className="text-slate-700">
              Fundador da Peixefrio
            </p>

          </div>

          <div className="bg-white rounded-3xl p-4 shadow-sm">

            <img
              src="/primeiro-estabelecimento-peixefrio.png"
              alt="Primeiro estabelecimento"
              className="rounded-2xl mb-3"
            />

            <p className="text-sm text-center text-slate-600">
              Primeiro estabelecimento da Peixefrio
            </p>

          </div>

        </div>

      </section>
            <section id="produtos" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-10 text-center">
            Produtos
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-slate-50 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Congelados</h3>
              <p className="text-slate-600">Peixe, marisco, carnes e refeições congeladas.</p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Vinhos</h3>
              <p className="text-slate-600">Seleção de vinhos para comércio, hotelaria e restauração.</p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Sumos</h3>
              <p className="text-slate-600">Sumos e bebidas para consumo diário e setor profissional.</p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-3">Café e bebidas</h3>
              <p className="text-slate-600">Café e outras referências alimentares.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="marcas" className="max-w-6xl mx-auto px-6 py-20">

        <div className="bg-blue-900 text-white rounded-3xl p-10">

          <h2 className="text-4xl font-bold mb-10">
            Distribuidor Oficial
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

<div className="bg-white rounded-2xl p-6 flex items-center justify-center">

  <a
    href="https://www.pescanova.pt"
    target="_blank"
  >
    <img
      src="/logo-pescanova.png"
      alt="Pescanova"
      className="max-h-20"
    />
  </a>

</div>

<div className="bg-white rounded-2xl p-6 flex items-center justify-center">

  <a
    href="https://www.mccainfoodservice.com"
    target="_blank"
  >
    <img
      src="/logo-mccain.png"
      alt="McCain"
      className="max-h-20"
    />
  </a>

</div>

<div className="bg-white rounded-2xl p-6 flex items-center justify-center">

  <a
    href="https://www.oetker.pt"
    target="_blank"
  >
    <img
      src="/logo-dr-oetker.png"
      alt="Dr Oetker"
      className="max-h-20"
    />
  </a>

</div>

<div className="bg-white rounded-2xl p-6 flex items-center justify-center">

  <a
    href="https://www.lamenorquina.com"
    target="_blank"
  >
    <img
      src="/logo-la-menorquina.jpg"
      alt="La Menorquina"
      className="max-h-20"
    />
  </a>

</div>

<div className="bg-white rounded-2xl p-6 flex items-center justify-center">

  <a
    href="https://www.nicola.pt"
    target="_blank"
  >
    <img
      src="/logo-nicola.png"
      alt="Nicola"
      className="max-h-14"
    />
  </a>

</div>

          </div>

        </div>

      </section>
    </main>
  );
}