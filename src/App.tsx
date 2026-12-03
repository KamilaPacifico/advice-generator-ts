import { useState, useEffect } from "react";
import dice from "./assets/icon-dice.svg";
import dividerDesktop from "./assets/pattern-divider-desktop.svg";
import dividerMobile from "./assets/pattern-divider-mobile.svg";

type Slip = {
  id: number;
  advice: string;
};

function App() {
  const [advice, setAdvice] = useState<Slip | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  async function getAdvice() {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch("https://api.adviceslip.com/advice", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Falha na requisição");
      const data: { slip: Slip } = await res.json();
      setAdvice(data.slip);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <div className="grid min-h-screen place-items-center bg-dark-blue p-6 font-manrope font-extrabold">
      <main className="relative w-full max-w-[540px] rounded-xl bg-dark-grayish-blue px-6 pb-14 pt-10 text-center sm:px-12 sm:pt-12">
        <div key={advice?.id}>
          <p className="text-[13px] tracking-[4px] text-neon-green">
            ADVICE #{advice?.id}
          </p>

          {error ? (
            <p className="my-6 text-2xl text-light-cyan sm:text-[28px]">
              Não foi possível carregar o conselho.
            </p>
          ) : (
            <blockquote
              aria-live="polite"
              className="my-6 text-2xl text-light-cyan sm:text-[28px]"
            >
              “{advice?.advice}”
            </blockquote>
          )}
        </div>

        <picture>
          <source media="(min-width: 640px)" srcSet={dividerDesktop} />
          <img className="mx-auto max-w-full" src={dividerMobile} alt="" />
        </picture>

        <button
          aria-label="Get new advice"
          className="absolute -bottom-8 left-1/2 grid size-16 -translate-x-1/2 cursor-pointer place-items-center rounded-full bg-neon-green focus-visible:shadow-[0_0_30px_var(--color-neon-green)] enabled:hover:shadow-[0_0_30px_var(--color-neon-green)] disabled:cursor-wait"
          disabled={loading}
          onClick={getAdvice}
        >
          <img src={dice} alt="" />
        </button>
      </main>
    </div>
  );
}

export default App;