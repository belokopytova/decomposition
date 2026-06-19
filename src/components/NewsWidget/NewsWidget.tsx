import './NewsWidget.css';

interface NewsItem {
  id: string;
  icon?: string;
  title: string;
  link: string;
}

interface NewsTab {
  id: string;
  title: string;
  link: string;
  active?: boolean;
}

interface NewsWidgetProps {
  tabs: NewsTab[];
  news: NewsItem[];
  children?: React.ReactNode;
}

/**
 * Отображает виджет новостей с табами и списком новостей
 */
function NewsWidget({ tabs, news, children }: NewsWidgetProps) {
  return (
    <div className="news-widget">
      <div className="news-widget__header">
        {tabs.map((tab) => (
          <a
            key={tab.id}
            href={tab.link}
            className={`news-widget__tab ${tab.active ? 'news-widget__tab--active' : ''}`}
          >
            {tab.title}
          </a>
        ))}
        <span className="title-hint">время московское</span>
      </div>
      <div className="news-list">
        {news.map((item) => (
          <div key={item.id} className="news-widget__item">
            {item.icon && <img className="news-widget__icon" src={item.icon} alt="" />}
            <a className="news-widget__title" href={item.link}>{item.title}</a>
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

export default NewsWidget;