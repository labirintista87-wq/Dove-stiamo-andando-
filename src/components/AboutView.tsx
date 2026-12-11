import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/content';
import { ArticleMedia } from './ArticleMedia';

export const AboutView: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
    setSenderName('');
    setTopic('');
    setMessage('');
  };

  return (
    <div className="space-y-16 pt-10 sm:pt-14 max-w-5xl mx-auto">
      {/* Header & Portrait Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 border-b border-[#1D4936]">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#C1A16B]">
              {ABOUT_CONTENT.sectionKicker}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#F1EFE5] leading-tight headline-balance">
              {ABOUT_CONTENT.projectTitle}
            </h1>
            <p className="text-sm font-medium text-[#8CB89C]">
              {ABOUT_CONTENT.roleLabel}
            </p>
            <p className="font-serif text-lg text-[#E3E1D4] leading-relaxed pt-2">
              {ABOUT_CONTENT.intro}
            </p>
          </div>

          <div className="space-y-4 text-base text-[#C6D3CB] leading-[1.75]">
            {ABOUT_CONTENT.story.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <figure className="lg:col-span-6 flex flex-col">
          <div className="flex-1 min-h-[280px] rounded-xl overflow-hidden border border-[#1D4936] bg-[#10291F]">
            <ArticleMedia
              src={ABOUT_CONTENT.image}
              alt={ABOUT_CONTENT.imageCaption}
              title={ABOUT_CONTENT.projectTitle}
              theme="Natura e evoluzione"
              className="lg:h-full object-cover"
            />
          </div>
          <figcaption className="mt-3 text-xs font-serif italic text-[#89A193]">
            {ABOUT_CONTENT.imageCaption}
          </figcaption>
        </figure>
      </section>

      {/* Research Method */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#F1EFE5]">
            Le ricerche dietro ogni post
          </h2>
          <p className="text-sm sm:text-base text-[#A7B9AE] leading-relaxed">
            Tre criteri semplici che guidano la raccolta degli appunti prima di
            pubblicare qualsiasi storia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_CONTENT.principles.map((item) => (
            <div
              key={item.index}
              className="bg-[#10291F] border border-[#1D4936] rounded-xl p-6 space-y-3"
            >
              <p className="font-mono text-xs font-medium text-[#C1A16B] tabular-nums">
                {item.index}.
              </p>
              <h3 className="font-serif text-xl font-medium text-[#F1EFE5] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#C6D3CB] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reader suggestion box */}
      <section className="bg-[#10291F] border border-[#1D4936] rounded-xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#F1EFE5]">
              Segnala un tema o una domanda
            </h2>
            <p className="text-sm text-[#C6D3CB] leading-relaxed">
              Hai incontrato un laboratorio curioso, un progetto sul territorio o
              un cambiamento nel paesaggio vicino a casa tua? Lascia una traccia
              per i prossimi appunti.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-6 rounded-lg bg-[#091A14] border border-[#1D4936] space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#8CB89C]">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Appunto registrato sul tuo taccuino</span>
                </div>
                <p className="text-sm text-[#E3E1D4]">
                  Grazie per la segnalazione: le domande dei lettori sono spesso
                  il punto di partenza migliore per le prossime ricerche.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="min-h-[44px] inline-flex items-center text-xs font-medium text-[#C1A16B] underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#527B62] rounded-sm"
                >
                  Scrivi un altro suggerimento
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="about-name"
                      className="block text-xs font-medium text-[#A7B9AE]"
                    >
                      Nome (facoltativo)
                    </label>
                    <input
                      id="about-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Il tuo nome"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#091A14] border border-[#1D4936] rounded-md text-[#F1EFE5] placeholder:text-[#6D8578] focus:outline-none focus:border-[#527B62]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="about-topic"
                      className="block text-xs font-medium text-[#A7B9AE]"
                    >
                      Ambito
                    </label>
                    <input
                      id="about-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="Es. Spazio, Natura, AI, Scienza"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-[#091A14] border border-[#1D4936] rounded-md text-[#F1EFE5] placeholder:text-[#6D8578] focus:outline-none focus:border-[#527B62]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="about-message"
                    className="block text-xs font-medium text-[#A7B9AE]"
                  >
                    Spunto o domanda
                  </label>
                  <textarea
                    id="about-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Racconta brevemente cosa ti incuriosisce..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#091A14] border border-[#1D4936] rounded-md text-[#F1EFE5] placeholder:text-[#6D8578] focus:outline-none focus:border-[#527B62]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#091A14] bg-[#F1EFE5] rounded-md hover:bg-[#FFFFFF] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1EFE5]"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Invia spunto</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
