
import { useEffect } from 'react'
import { Link } from 'react-router'
import { services } from '../data/services.js'
import ServiceList from '../components/ServiceList.jsx'
import Section from '../components/Section.jsx'
import { useServiceFilter } from '../hooks/useServiceFilter'
import { useSelectedService } from '../context/useSelectedService.js'

function HomePageContent() {
  const {
    searchText,
    setSearchText,
    visibleServices,
  } = useServiceFilter(services)

  const { selectedService } = useSelectedService()

  useEffect(() => {
    document.title = selectedService
      ? `Послуга: ${selectedService.name}`
      : 'Ремонтно-будівельна компанія'

    return () => {
      document.title = 'Ремонтно-будівельна компанія'
    }
  }, [selectedService])

  const requestLink = selectedService
    ? `/requests/new?serviceId=${selectedService.id}`
    : '/requests/new'

  return (
    <div className="home-page">

      {/* Головний екран */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            <span className="hero-label-dot" />
            НАДІЙНІСТЬ • ЯКІСТЬ • ПРОФЕСІОНАЛІЗМ
          </span>

          <h1>
            Створюємо простір,
            <br />
            <span>у якому хочеться жити.</span>
          </h1>

          <p>
            Ремонт квартир, будівництво будинків та інші
            будівельні роботи. Допоможемо втілити ваші
            ідеї в реальність.
          </p>

          <div className="hero-actions">
            <a className="btn btn-warning" href="#services">
              Переглянути послуги
            </a>

            <Link className="btn btn-light" to={requestLink}>
              Залишити заявку
            </Link>
          </div>

          <div className="hero-trust">
            <span>01 / Якість виконання</span>
            <span>02 / Увага до деталей</span>
            <span>03 / Зручна взаємодія</span>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="hero-decoration-frame">
            <span className="decoration-number">01</span>
            <span className="decoration-line" />
            <span className="decoration-text">BUILD YOUR FUTURE</span>
          </div>
        </div>
      </section>

      {/* Про компанію */}
      <section className="home-about-section">
        <Section title="Про компанію">
          <div className="about-intro">
            <span className="section-kicker">ХТО МИ</span>

            <p>
              Наша компанія виконує ремонтні та будівельні роботи
              для квартир, приватних будинків та інших об'єктів.
              Ми прагнемо забезпечити якісне виконання робіт
              і зручну взаємодію із замовниками.
            </p>
          </div>

          <div className="company-features">
            <article className="feature-item">
              <span className="feature-mark">01</span>
              <h3>Якість робіт</h3>
              <p>
                Увага до деталей на кожному етапі виконання.
              </p>
            </article>

            <article className="feature-item">
              <span className="feature-mark">02</span>
              <h3>Різні послуги</h3>
              <p>
                Ремонт і будівництво для різних типів об'єктів.
              </p>
            </article>

            <article className="feature-item">
              <span className="feature-mark">03</span>
              <h3>Зручна заявка</h3>
              <p>
                Можливість описати свої потреби через сайт.
              </p>
            </article>
          </div>
        </Section>
      </section>

      {/* Каталог послуг */}
      <div id="services" className="services-section">
        <Section title="Наші послуги">
          <p className="section-description">
            Оберіть потрібний напрям робіт або знайдіть послугу
            за допомогою пошуку.
          </p>

          <div className="service-search">
            <label className="form-label" htmlFor="service-search">
              Пошук послуги
            </label>

            <input
              id="service-search"
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Наприклад, ремонт квартири"
              className="form-control"
            />
          </div>

          {visibleServices.length === 0 ? (
            <div className="empty-services">
              <h3>Послуг не знайдено</h3>
              <p>Спробуйте змінити пошуковий запит.</p>
            </div>
          ) : (
            <ServiceList services={visibleServices} />
          )}

          {selectedService && (
            <div className="selected-service">
              Обрана послуга:{' '}
              <strong>{selectedService.name}</strong>
            </div>
          )}
        </Section>
      </div>

      {/* Заклик залишити заявку */}
      <section className="request-banner">
        <div className="request-banner-content">
          <span className="section-kicker">
            ВАШ ПРОЄКТ ПОЧИНАЄТЬСЯ ТУТ
          </span>

          <h2>Маєте ідею? Допоможемо її реалізувати.</h2>

          <p>
            Розкажіть про роботи, які потрібно виконати,
            залишивши заявку на сайті.
          </p>
        </div>

        <Link to={requestLink} className="btn btn-warning">
          Залишити заявку
        </Link>
      </section>

    </div>
  )
}

export default function HomePage() {
  return <HomePageContent />
}
