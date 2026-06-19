import './ListItem.css'

interface ListItemProps {
  title: string
  link: string
}

/**
 * Отображает элемент списка с иконкой и заголовком
 */
function ListItem({ title, link }: ListItemProps) {
  return (
    <div className="list-item">
      <a className="list-item__title" href={link}>{title}</a>
    </div>
  )
}

export default ListItem