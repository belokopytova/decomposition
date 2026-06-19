import './TvWidget.css';

interface TvItem {
  id: string;
  title: string;
  hint: string;
  link: string;
}

interface TvWidgetProps {
  items: TvItem[];
}

/**
 * Отображает телепрограмму
 */
function TvWidget({ items }: TvWidgetProps) {
  return (
    <div className="tv-widget">
      <h3 className="tv-widget__title">Телепрограмма</h3>
      <div className="tv-widget__content">
        {items.map((item) => (
          <div key={item.id} className="tv-widget__item">
            <span className="tv-widget__time">{item.title}</span>
            <span className="tv-widget__channel">{item.hint}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TvWidget;