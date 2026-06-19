import './Container.css';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Основной контейнер для layout
 */
function Container({ children, className = '' }: ContainerProps) {
  return (
    <div className={`container ${className}`}>
      {children}
    </div>
  );
}

export default Container;