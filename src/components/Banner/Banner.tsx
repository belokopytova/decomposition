import './Banner.css';

interface BannerProps {
  link: string;
  image: string;
}

/**
 * Отображает баннер с изображением
 */
function Banner({ link, image }: BannerProps) {
  return (
    <div className="banner">
      <a href={link}>
        <img className="banner__img" src={image} alt="Banner" />
      </a>
    </div>
  );
}

export default Banner;