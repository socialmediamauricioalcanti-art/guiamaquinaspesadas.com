export default function PaginaVendasGuiaMaquinasPesadas() {
  const beneficios = [
    'Como entrar em uma obra mesmo sem conhecer ninguém',
    'O que falar para o encarregado da obra',
    'Como ganhar confiança dos operadores',
    'Como conseguir sua primeira oportunidade na máquina',
    'Os erros que fazem iniciantes perderem oportunidades',
    'Onde encontrar oportunidades que quase ninguém vê',
  ];

  const publico = [
    'Quer trabalhar com máquinas pesadas',
    'Quer mudar de profissão',
    'Não tem experiência na área',
    'Quer aumentar sua renda',
  ];

  const demandas = ['Obras', 'Terraplanagem', 'Pedreiras', 'Loteamentos', 'Construção civil'];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_30%),radial-gradient(circle_at_left,rgba(234,179,8,0.12),transparent_30%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-sm font-medium text-amber-300">
                Guia prático para iniciantes
              </span>
              <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
                Como conseguir o <span className="text-amber-400">primeiro emprego em máquinas pesadas</span>
                <span className="block text-2xl font-semibold text-neutral-300 md:text-3xl">
                  mesmo sem experiência
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
                Descubra o caminho que muitos operadores usam para entrar na área mesmo começando do zero.
              </p>

              <div className="mt-8 grid gap-3 text-base text-neutral-200">
                {['Pedem experiência', 'Pedem indicação', 'Pedem curso caro'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-lg leading-8 text-neutral-300">
                Então este guia foi feito para você. A verdade é que a maioria dos operadores começou exatamente do zero.
                <span className="block">Sem experiência.</span>
                <span className="block">Sem conhecer ninguém.</span>
                <span className="block">Sem saber por onde começar.</span>
              </p>

              <p className="mt-6 text-lg leading-8 text-neutral-300">
                A diferença é que eles descobriram o caminho certo.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://pay.kiwify.com.br/nHeqE8Q"
                  className="inline-flex items-center justify-center rounded-2xl bg-amber-400 px-8 py-4 text-base font-bold text-neutral-950 shadow-lg shadow-amber-500/20 transition hover:scale-[1.02]"
                >
                  QUERO ACESSAR O GUIA AGORA
                </a>
                <div className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-4 text-sm text-neutral-300">
                  Acesso imediato • Garantia de 7 dias
                </div>
              </div>
            </div>

            <div>
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
                <div className="rounded-[28px] border border-amber-400/20 bg-neutral-900 p-8">
                  <p className="text-sm uppercase tracking-[0.25em] text-amber-300">Oferta especial</p>
                  <h2 className="mt-3 text-3xl font-extrabold">Acesso ao guia completo</h2>
                  <p className="mt-3 text-neutral-300">
                    Tudo explicado de forma simples e direta, sem enrolação.
                  </p>

                  <div className="mt-8 rounded-3xl bg-gradient-to-br from-amber-400 to-yellow-300 p-6 text-neutral-950">
                    <p className="text-sm font-semibold uppercase tracking-wider">Hoje por apenas</p>
                    <div className="mt-2 flex items-end gap-2">
                      <span className="text-5xl font-black">R$29,90</span>
                    </div>
                    <p className="mt-3 text-sm font-medium">
                      Menos do que o valor de um lanche.
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 text-sm text-neutral-300">
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">✔ Acesso imediato após a compra</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">✔ 7 dias de garantia</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">✔ Sem risco: reembolso caso não ajude</div>
                  </div>

                  <a
                    href="https://pay.kiwify.com.br/nHeqE8Q"
                    className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-white px-6 py-4 text-base font-bold text-neutral-950 transition hover:scale-[1.02]"
                  >
                    GARANTIR MEU ACESSO AGORA
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Minha história</p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">De R$1.302 por mês para cerca de R$6.000 como operador</h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-neutral-300">
              <p>Meu nome é Mauricio Alcanti.</p>
              <p>
                Durante um tempo eu trabalhei em um mercado ganhando cerca de R$1.302 por mês. Era um trabalho honesto, mas eu sentia que minha vida não avançava.
              </p>
              <p>
                Todos os dias eu via obras pela cidade e máquinas trabalhando. Principalmente quando via uma retroescavadeira eu pensava: “Esse operador deve ganhar bem… mas isso não é pra mim. Pedem experiência.”
              </p>
              <p>
                Até que um dia eu decidi tentar. Consegui uma oportunidade em obra como ajudante. Comecei aprendendo aos poucos, observando os operadores e perguntando.
              </p>
              <p>
                Depois de um tempo surgiu uma oportunidade. Meu salário passou para cerca de R$6.000 por mês como operador de retroescavadeira.
              </p>
              <p className="font-semibold text-white">
                Foi quando percebi algo importante: entrar nessa área não depende apenas de curso. Depende de saber o caminho certo.
              </p>
              <p>E foi exatamente por isso que criei este guia.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Quanto ganha um operador</p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">Uma profissão com grande demanda</h2>
            <div className="mt-8 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-6">
              <p className="text-neutral-300">Dependendo da experiência e da máquina operada, operadores podem ganhar entre:</p>
              <p className="mt-3 text-4xl font-black text-amber-300">R$2.500 até mais de R$7.000/mês</p>
            </div>

            <div className="mt-8">
              <p className="mb-4 text-neutral-300">Essa é uma área com grande demanda em:</p>
              <div className="flex flex-wrap gap-3">
                {demandas.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-neutral-200">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-8 text-lg leading-8 text-neutral-300">
              E muitas oportunidades surgem diretamente nas obras, não na internet.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">O que você vai aprender no guia</p>
            <h2 className="mt-4 text-3xl font-black md:text-5xl">Tudo que você precisa para encontrar sua primeira oportunidade</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-300">
              Neste guia prático você vai descobrir o caminho real para entrar na área, mesmo começando do zero.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {beneficios.map((item) => (
              <div key={item} className="rounded-[28px] border border-white/10 bg-neutral-900 p-6 shadow-lg">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400 font-black text-neutral-950">
                  ✔
                </div>
                <p className="text-lg font-semibold leading-8 text-white">{item}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-lg leading-8 text-neutral-300">
            Tudo explicado de forma simples e direta, sem enrolação.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Para quem é este guia</p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">Feito para quem quer entrar na área de verdade</h2>
            <div className="mt-8 space-y-4">
              {publico.map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-neutral-900 px-5 py-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-400 font-black text-neutral-950">✔</div>
                  <span className="text-lg text-neutral-200">{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-lg leading-8 text-neutral-300">
              Se você quer aprender o caminho real para entrar nessa profissão, este material pode te ajudar.
            </p>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-amber-400/10 to-transparent p-8 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Garantia</p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">Você tem 7 dias para testar sem risco</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-300">
              Se por qualquer motivo achar que o guia não ajudou, pode pedir reembolso. Sem risco.
            </p>

            <div className="mt-8 rounded-[28px] border border-amber-400/20 bg-neutral-900 p-8">
              <div className="text-6xl">🛡️</div>
              <p className="mt-4 text-2xl font-bold">Compra protegida</p>
              <p className="mt-3 text-neutral-300">
                Você acessa o material imediatamente após a compra e ainda conta com garantia de 7 dias.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-gradient-to-b from-amber-400/10 to-transparent">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Mensagem final</p>
          <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
            Se você continuar apenas pensando em mudar de profissão, daqui a 6 meses sua situação pode ser exatamente a mesma.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-neutral-300">
            Mas se você começar agora, suas chances de entrar na área aumentam muito. A oportunidade sempre aparece para quem decide tentar.
          </p>

          <div className="mt-10 rounded-[32px] border border-white/10 bg-neutral-900 p-8 md:p-10">
            <p className="text-neutral-300">Clique no botão abaixo para garantir seu acesso agora:</p>
            <a
              href="https://pay.kiwify.com.br/nHeqE8Q"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-amber-400 px-8 py-4 text-base font-black text-neutral-950 shadow-lg shadow-amber-500/20 transition hover:scale-[1.02]"
            >
              QUERO ACESSAR O GUIA AGORA
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
