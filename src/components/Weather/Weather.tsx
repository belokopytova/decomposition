import './Weather.css';

interface WeatherData {
  now: { type: string; t: number };
  next: { t: number; title: string };
  later: { t: number; title: string };
}

/**
 * Отображает прогноз погоды
 */
function Weather({ now, next, later }: WeatherData) {
  return (
    <div className="weather">
      <div className="weather__now">
        <span className="weather__temp">{now.t}°</span>
      </div>
      <div className="weather__forecast">
        <div className="weather__day">
          <span className="weather__title">{next.title}</span>
          <span className="weather__temp">{next.t}°</span>
        </div>
        <div className="weather__day">
          <span className="weather__title">{later.title}</span>
          <span className="weather__temp">{later.t}°</span>
        </div>
      </div>
    </div>
  );
}

export default Weather;