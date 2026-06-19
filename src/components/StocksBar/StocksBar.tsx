import './StocksBar.css';

interface StockQuote {
  id: string;
  title: string;
  price: number;
  change: number;
  units?: string;
  link: string;
}

interface StocksBarProps {
  quotes: StockQuote[];
}

/**
 * Отображает строку с котировками акций
 */
function StocksBar({ quotes }: StocksBarProps) {
  return (
    <div className="stocks-bar">
      {quotes.map((quote) => (
        <a key={quote.id} className="stocks-bar__item" href={quote.link}>
          <span className="stocks-bar__title">{quote.title}</span>
          <span className="stocks-bar__price">{quote.price.toFixed(2)}</span>
          <span className="stocks-bar__change">
            {quote.change > 0 ? '+' : ''}{quote.change}{quote.units || ''}
          </span>
        </a>
      ))}
    </div>
  );
}

export default StocksBar;