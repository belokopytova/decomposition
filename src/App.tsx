import { nanoid } from 'nanoid'
import './App.css'
import Banner from './components/Banner/Banner'
import Container from './components/Container/Container'
import ListItem from './components/ListItem/ListItem'
import NewsWidget from './components/NewsWidget/NewsWidget'
import PopularList from './components/PopularList/PopularList'
import SearchBar from './components/SearchBar/SearchBar'
import ServiceTabBar from './components/ServiceTabBar/ServiceTabBar'
import StocksBar from './components/StocksBar/StocksBar'
import TvWidget from './components/TvWidget/TvWidget'
import Weather from './components/Weather/Weather'
import Widget from './components/Widget/Widget'

const appData = {
  logo: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Yandex_official_logo.svg',
  newsTabs: [
    { id: nanoid(), title: 'Сейчас в СМИ', link: '#', active: true },
    { id: nanoid(), title: 'в Германии', link: '#', active: false },
    { id: nanoid(), title: 'Рекомендуем', link: '#', active: false },
  ],
  news: [
    { id: nanoid(), icon: 'https://avatars.dzeninfra.ru/get-ynews-logo/135513/1002-1544074003449-square/logo-square', title: 'Важное событие в мире', link: '#' },
    { id: nanoid(), icon: 'https://avatars.dzeninfra.ru/get-ynews-logo/28627/254083361-1516267195536-square/logo-square', title: 'Экономические изменения', link: '#' },
    { id: nanoid(), icon: 'https://avatars.dzeninfra.ru/get-ynews-logo/117671/1027-1530099491421-square/logo-square', title: 'Технологические новинки', link: '#' },
  ],
  stockQuotes: [
    { id: nanoid(), title: 'USD', price: 63.52, change: 0.09, link: '#' },
    { id: nanoid(), title: 'EUR', price: 70.86, change: 0.14, link: '#' },
    { id: nanoid(), title: 'Нефть', price: 64.9, change: 1.64, units: '%', link: '#' },
  ],
  services: [
    { id: nanoid(), title: 'Видео', link: '#' },
    { id: nanoid(), title: 'Картинки', link: '#' },
    { id: nanoid(), title: 'Новости', link: '#' },
    { id: nanoid(), title: 'Карты', link: '#' },
    { id: nanoid(), title: 'Маркет', link: '#' },
    { id: nanoid(), title: 'Переводчик', link: '#' },
    { id: nanoid(), title: 'Эфир', link: '#' },
  ],
  weather: {
    now: { type: 'mixed', t: 3 },
    next: { t: 8, title: 'Утром' },
    later: { t: 10, title: 'днем' },
  },
  popular: [
    { id: nanoid(), title: 'Недвижимость', descr: 'о сталинках', link: '#' },
    { id: nanoid(), title: 'Маркет', descr: 'люстры и светильники', link: '#' },
    { id: nanoid(), title: 'Авто.ру', descr: 'привод 4x4 до 500 000', link: '#' },
  ],
  tvProgram: [
    { id: nanoid(), title: '02:00', hint: 'ТНТ.Best', link: '#' },
    { id: nanoid(), title: '02:12', hint: 'Джинглики', link: '#' },
    { id: nanoid(), title: '02:25', hint: 'Наедине со всеми', link: '#' },
  ],
  playlist: [
    { id: nanoid(), title: '▶️ Управление как искусство', hint: 'Успех', link: '#' },
    { id: nanoid(), title: '▶️ Ночь. Мир в это время', hint: 'earthTV', link: '#' },
  ],
}

function App() {
  return (
    <>
      <Container className="align-end">
        <NewsWidget tabs={appData.newsTabs} news={appData.news}>
          <StocksBar quotes={appData.stockQuotes} />
        </NewsWidget>

        <Widget className="promo-widget" title="Работа над ошибками" link="#">
          <p>Смотрите на <b>Яндексе</b> и запоминайте</p>
        </Widget>
      </Container>

      <Container className="main-block">
        <ServiceTabBar items={appData.services} />
        <SearchBar logo={appData.logo} />
        <Banner
          image="https://placehold.co/600x100/%23e0e0e0/%23666?text=Баннер"
          link="#"
        />
      </Container>

      <Container className="bottom-widgets">
        <Widget title="Погода" link="#">
          <Weather {...appData.weather} />
        </Widget>

        <Widget title="Посещаемое" link="#">
          <PopularList items={appData.popular} />
        </Widget>

        <Widget title="Карта Германии" link="#">
          <a href="#">Расписание</a>
        </Widget>

        <TvWidget items={appData.tvProgram} />

        <Widget title="Эфир" link="#">
          {appData.playlist.map((item) => (
            <ListItem key={item.id} {...item} />
          ))}
        </Widget>
      </Container>
    </>
  )
}

export default App