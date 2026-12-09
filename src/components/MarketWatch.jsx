import { useEffect, useRef, useState } from "react";

const stockSymbols = [
  { proName: "NASDAQ:AAPL", title: "Apple" },
  { proName: "NASDAQ:MSFT", title: "Microsoft" },
  { proName: "NASDAQ:NVDA", title: "NVIDIA" },
  { proName: "NASDAQ:TSLA", title: "Tesla" },
  { proName: "NASDAQ:AMZN", title: "Amazon" },
];

const currencySymbols = [
  { proName: "FX:EURUSD", title: "EUR / USD" },
  { proName: "FX:GBPUSD", title: "GBP / USD" },
  { proName: "FX:USDCAD", title: "USD / CAD" },
  { proName: "FX:USDJPY", title: "USD / JPY" },
  { proName: "BINANCE:BTCUSDT", title: "Bitcoin / USD" },
  { proName: "BINANCE:ETHUSDT", title: "Ethereum / USD" },
];

const TickerSection = ({ title, description, symbols, list = false }) => {
  const widgetRef = useRef(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return undefined;

    const widget = document.createElement("script");
    widget.src = list
      ? "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js"
      : "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    widget.async = true;
    widget.type = "text/javascript";
    widget.innerHTML = JSON.stringify(list ? {
      colorTheme: "dark",
      dateRange: "12M",
      locale: "en",
      largeChartUrl: "",
      isTransparent: true,
      showFloatingTooltip: false,
      tabs: [{
        title,
        originalTitle: title,
        symbols: symbols.map(({ proName, title: symbolTitle }) => ({ s: proName, d: symbolTitle })),
      }],
      width: "100%",
      height: "280",
      showSymbolLogo: true,
      showChart: false,
    } : {
      symbols,
      showSymbolLogo: true,
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "adaptive",
      locale: "en",
    });
    widget.onerror = () => setLoadFailed(true);
    container.appendChild(widget);

    return () => {
      widget.onerror = null;
      container.replaceChildren();
    };
  }, [list, symbols, title]);

  return (
    <section className="min-w-0 overflow-hidden rounded-[18px] border border-white/[0.055] bg-[#0b0d17] shadow-[0_10px_28px_rgba(0,0,0,0.16)] sm:col-span-2 lg:col-span-12">
      <div className="flex items-center justify-between gap-2 px-4 pt-4">
        <div>
          <h2 className="font-poppins text-sm font-medium text-white/90">{title}</h2>
          <p className="mt-1 font-poppins text-[9px] text-white/40">{description}</p>
        </div>
      </div>
      <div className={`tradingview-widget-container relative overflow-hidden px-2 pt-2 ${list ? "min-h-[280px]" : "min-h-[76px]"}`} ref={widgetRef} aria-label={`${title} prices from TradingView`}>
        {loadFailed && <p className="px-2 py-5 font-poppins text-[10px] text-white/45">Prices could not load. Check your connection and refresh.</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-white/[0.055] px-4 py-2 font-poppins text-[8px] text-white/35">
        <span>{title === "Stocks" ? "Stock quote timing can vary by exchange." : "Forex quotes are indicative; crypto quotes are exchange-specific."}</span>
        <a href="https://www.tradingview.com/" target="_blank" rel="noreferrer" className="text-white/45 hover:text-white/75">Market data by TradingView ↗</a>
      </div>
    </section>
  );
};

const MarketWatch = () => (
  <>
    <TickerSection title="Stocks" description="Stock prices and daily changes" symbols={stockSymbols} />
    <TickerSection title="Currencies" description="Forex rates against USD, plus Bitcoin and Ethereum" symbols={currencySymbols} list />
  </>
);

export default MarketWatch;
