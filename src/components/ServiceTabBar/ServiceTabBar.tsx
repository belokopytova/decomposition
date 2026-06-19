import './ServiceTabBar.css';

interface ServiceItem {
  id: string;
  title: string;
  link: string;
}

interface ServiceTabBarProps {
  items: ServiceItem[];
}

/**
 * Отображает горизонтальную панель сервисов
 */
function ServiceTabBar({ items }: ServiceTabBarProps) {
  return (
    <div className="service-tab-bar">
      {items.map((item) => (
        <a key={item.id} href={item.link} className="service-tab-bar__item">
          {item.title}
        </a>
      ))}
    </div>
  );
}

export default ServiceTabBar;