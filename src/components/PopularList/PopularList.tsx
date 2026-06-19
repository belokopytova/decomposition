import './PopularList.css';

interface PopularItem {
  id: string;
  title: string;
  descr: string;
  link: string;
}

interface PopularListProps {
  items: PopularItem[];
}

/**
 * Отображает список популярных запросов
 */
function PopularList({ items }: PopularListProps) {
  return (
    <div className="popular-list">
      {items.map((item) => (
        <div key={item.id} className="popular-list__item">
          <a href={item.link} className="popular-list__title">{item.title}</a>
          <span className="popular-list__descr">{item.descr}</span>
        </div>
      ))}
    </div>
  );
}

export default PopularList;