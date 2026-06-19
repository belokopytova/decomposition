import './Widget.css'

interface WidgetProps {
  title: string
  link: string
  image?: string
  children?: React.ReactNode
  className?: string
}

/**
 * Контейнер виджета
 */
function Widget({ title, link, image, children, className = '' }: WidgetProps) {
  return (
    <div className={`widget ${className}`}>
      {image && (
        <div className="widget__top-image">
          <img src={image} alt={title} />
        </div>
      )}
      <h3 className="widget__title">
        <a href={link}>{title}</a>
      </h3>
      <div className="widget__content">
        {children}
      </div>
    </div>
  )
}

export default Widget