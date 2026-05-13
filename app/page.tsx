"use client"

import {
  ArrowRight,
  Check,
  Globe,
  MousePointerClick,
  Rocket,
  Star,
  LayoutDashboard,
  Sparkles,
  ShieldCheck,
  Phone,
} from "lucide-react"

import { motion } from "framer-motion"

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
}

function Section({ children }: any) {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  )
}

function Glow() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/20 blur-3xl rounded-full" />
    </div>
  )
}

function CTAButton({ children }: any) {
  return (
    <button className="group relative overflow-hidden rounded-2xl bg-orange-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] active:scale-95">
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>

      <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </button>
  )
}

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center border-b border-white/5">
        <Glow />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm text-orange-300 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Sites modernos que geram clientes de verdade
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
              Seu negócio precisa de um site
              <span className="block text-orange-500">
                que faça pessoas comprarem.
              </span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Criamos sites rápidos, premium e estratégicos para empresas que querem crescer, gerar autoridade e transformar visitas em clientes.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAButton>
                Solicitar orçamento
              </CTAButton>

              <button className="rounded-2xl border border-white/10 bg-white/5 px-6 py-4 transition-all duration-300 hover:bg-white/10 hover:scale-105">
                Ver projetos
              </button>
            </div>

            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                ["+300", "sites entregues"],
                ["5 dias", "prazo médio"],
                ["100%", "funcionais"],
                ["24h", "suporte rápido"],
              ].map(([n, t]) => (
                <div
                  key={t}
                  className="rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-orange-500/30 hover:bg-white/10 hover:-translate-y-1"
                >
                  <div className="text-4xl font-black text-orange-500">{n}</div>
                  <div className="mt-2 text-sm text-zinc-400">{t}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROBLEMA */}
      <Section>
        <section className="py-32 bg-[#0F0F0F]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl">
              <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                O problema
              </span>

              <h2 className="mt-4 text-4xl md:text-6xl font-black leading-tight">
                Quem não aparece na internet
                <span className="block text-orange-500">
                  perde cliente todos os dias.
                </span>
              </h2>
            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-6">
              {[
                ["81%", "das pessoas pesquisam online antes de comprar."],
                ["3x", "mais confiança em empresas com site profissional."],
                ["72%", "desistem quando o site parece antigo."],
              ].map(([n, t]) => (
                <div
                  key={t}
                  className="group rounded-3xl border border-white/5 bg-[#161616] p-8 transition-all duration-500 hover:border-orange-500/30 hover:-translate-y-2"
                >
                  <div className="text-5xl font-black text-orange-500">{n}</div>
                  <p className="mt-4 text-zinc-400 leading-relaxed">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Section>

      {/* BENEFÍCIOS */}
      <Section>
        <section className="py-32">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                O que entregamos
              </span>

              <h2 className="mt-4 text-4xl md:text-6xl font-black leading-tight">
                Tudo que seu negócio precisa
                <span className="block text-orange-500">
                  pra vender mais.
                </span>
              </h2>
            </div>

            <div className="mt-20 grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Globe,
                  title: "Design premium",
                  text: "Sites modernos com aparência de empresa grande.",
                },
                {
                  icon: MousePointerClick,
                  title: "Conversão",
                  text: "Estrutura pensada pra gerar contato e vendas.",
                },
                {
                  icon: Rocket,
                  title: "Alta velocidade",
                  text: "Carregamento rápido e excelente no Google.",
                },
                {
                  icon: ShieldCheck,
                  title: "Responsivo",
                  text: "Perfeito em celular, tablet e computador.",
                },
                {
                  icon: LayoutDashboard,
                  title: "Gestão simples",
                  text: "Você acompanha tudo sem complicação.",
                },
                {
                  icon: Phone,
                  title: "Integração WhatsApp",
                  text: "Clientes entram em contato instantaneamente.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 transition-all duration-500 hover:border-orange-500/30 hover:bg-white/10 hover:-translate-y-2"
                >
                  <div className="absolute top-0 right-0 h-40 w-40 bg-orange-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <item.icon className="h-12 w-12 text-orange-500" />

                  <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Section>

      {/* PROCESSO */}
      <Section>
        <section className="py-32 bg-[#0F0F0F]">
          <div className="container mx-auto px-6">
            <div className="text-center">
              <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                Processo
              </span>

              <h2 className="mt-4 text-4xl md:text-6xl font-black">
                Do zero ao site pronto
                <span className="block text-orange-500">em poucos dias.</span>
              </h2>
            </div>

            <div className="mt-20 grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Briefing",
                  text: "Entendemos sua empresa e objetivo.",
                },
                {
                  step: "02",
                  title: "Desenvolvimento",
                  text: "Criamos um layout moderno e estratégico.",
                },
                {
                  step: "03",
                  title: "Entrega",
                  text: "Seu site entra no ar pronto pra vender.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-3xl border border-white/5 bg-[#161616] p-10 transition-all duration-300 hover:border-orange-500/30 hover:-translate-y-2"
                >
                  <div className="text-orange-500 text-6xl font-black">
                    {item.step}
                  </div>

                  <h3 className="mt-8 text-3xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-zinc-400 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Section>

      {/* DEPOIMENTOS */}
<Section>
  <section className="relative py-32 overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(249,115,22,0.12),transparent_40%)]" />

    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center max-w-4xl mx-auto">
        <span className="text-orange-500 font-semibold uppercase tracking-[0.3em] text-sm">
          RESULTADOS REAIS
        </span>

        <h2 className="mt-6 text-4xl md:text-6xl font-black leading-[1.05] tracking-tight">
          Empresas que começaram
          <span className="block text-orange-500">
            a parecer gigantes.
          </span>
        </h2>

        <p className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
          Um site profissional muda a percepção da marca, aumenta confiança e faz mais pessoas entrarem em contato.
        </p>
      </div>

      {(() => {
        const testimonials = [
          {
            text: "O site mudou completamente a forma como os clientes enxergam nossa empresa. Hoje parecemos muito maiores e mais profissionais.",
            name: "Marcelo R.",
            company: "Empresa de climatização",
          },
          {
            text: "Começamos a receber contatos diariamente depois do lançamento. Antes quase ninguém encontrava a gente online.",
            name: "Fernanda L.",
            company: "Clínica estética",
          },
          {
            text: "O visual ficou absurdo. Os clientes elogiam o site antes mesmo de falar com a equipe comercial.",
            name: "Rafael M.",
            company: "Assistência técnica",
          },
          {
            text: "Precisávamos transmitir confiança e conseguimos exatamente isso. O retorno veio já na primeira semana.",
            name: "Camila T.",
            company: "Loja de móveis",
          },
          {
            text: "Além de bonito, o site é rápido e muito fácil de usar. Aumentou bastante nossa conversão no WhatsApp.",
            name: "Diego P.",
            company: "Energia solar",
          },
          {
            text: "Parecia uma empresa pequena sem presença nenhuma. Agora temos cara de marca consolidada.",
            name: "Guilherme S.",
            company: "Escritório jurídico",
          },
        ]

        return (
          <div className="mt-20 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/20 hover:bg-white/[0.06] hover:shadow-[0_0_50px_rgba(249,115,22,0.08)]"
              >
                <div className="absolute top-0 right-0 h-32 w-32 bg-orange-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="flex items-center gap-1 text-orange-500">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="h-4 w-4 fill-orange-500 transition-transform duration-300 group-hover:scale-110"
                      />
                    ))}
                  </div>

                  <p className="mt-6 text-zinc-300 leading-relaxed text-[15px]">
                    “{item.text}”
                  </p>

                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-lg font-bold text-white shadow-[0_0_30px_rgba(249,115,22,0.3)]">
                      {item.name.charAt(0)}
                    </div>

                    <div>
                      <div className="font-semibold text-white">
                        {item.name}
                      </div>

                      <div className="text-sm text-zinc-500">
                        {item.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      })()}

      <div className="mt-20 flex flex-col items-center justify-center gap-6 text-center">
        <div className="flex items-center gap-2 text-orange-500">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-12 w-12 rounded-full border-4 border-[#0A0A0A] bg-gradient-to-br from-orange-400 to-orange-600"
              />
            ))}
          </div>

          <span className="font-semibold">
            +40 empresas atendidas
          </span>
        </div>

        <button className="group relative overflow-hidden rounded-2xl bg-orange-500 px-8 py-5 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] active:scale-95">
          <span className="relative z-10 flex items-center gap-2">
            Quero um site assim
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>

          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </button>
      </div>
    </div>
  </section>
</Section>

      {/* PLANOS */}
      <Section>
        <section className="py-32 bg-[#0F0F0F]">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-orange-500 font-semibold uppercase tracking-widest text-sm">
                Planos
              </span>

              <h2 className="mt-4 text-4xl md:text-6xl font-black leading-tight">
                Escolha o plano ideal
                <span className="block text-orange-500">
                  pro seu momento.
                </span>
              </h2>
            </div>

            <div className="mt-20 grid lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Essencial",
                  price: "600",
                  featured: false,
                },
                {
                  name: "Profissional",
                  price: "1200",
                  featured: true,
                },
                {
                  name: "Premium",
                  price: "Sob consulta",
                  featured: false,
                },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`relative overflow-hidden rounded-3xl border p-10 transition-all duration-300 hover:-translate-y-2 ${
                    plan.featured
                      ? "border-orange-500 bg-orange-500/10"
                      : "border-white/5 bg-[#161616]"
                  }`}
                >
                  {plan.featured && (
                    <div className="absolute top-4 right-4 rounded-full bg-orange-500 px-4 py-1 text-xs font-bold text-white">
                      MAIS ESCOLHIDO
                    </div>
                  )}

                  <h3 className="text-3xl font-bold">{plan.name}</h3>

                  <div className="mt-6 text-5xl font-black text-orange-500">
                    {plan.price !== "Sob consulta" ? `R$ ${plan.price}` : plan.price}
                  </div>

                  <div className="mt-8 space-y-4">
                    {[
                      "Site moderno",
                      "WhatsApp integrado",
                      "Responsivo",
                      "SEO completo",
                      "Suporte inicial",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-orange-500" />
                        <span className="text-zinc-300">{item}</span>
                      </div>
                    ))}
                  </div>

                  <button className="mt-10 w-full rounded-2xl bg-orange-500 py-4 font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)]">
                    Solicitar agora
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Section>

      {/* CTA FINAL */}
      <Section>
        <section className="relative py-40 overflow-hidden">
          <Glow />

          <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black leading-tight">
              Seu concorrente já está
              <span className="block text-orange-500">
                investindo na internet.
              </span>
            </h2>

            <p className="mt-8 max-w-2xl mx-auto text-zinc-400 text-xl leading-relaxed">
              Agora é a hora de transformar seu negócio em uma marca profissional, moderna e confiável.
            </p>

            <div className="mt-10 flex justify-center">
              <CTAButton>
                Quero meu site
              </CTAButton>
            </div>
          </div>
        </section>
      </Section>
    </main>
  )
}
