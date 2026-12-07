
import { useSearchParams } from 'react-router'
import { services } from '../data/services.js'
import ServiceList from '../components/ServiceList.jsx'
import Section from '../components/Section.jsx'

function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const searchText = searchParams.get('search') || ''

  const visibleServices = services.filter((service) => {
    const search = searchText.toLowerCase()

    return (
      service.name.toLowerCase().includes(search) ||
      service.description.toLowerCase().includes(search)
    )
  })

  const handleSearchChange = (event) => {
    const value = event.target.value

    if (value) {
      setSearchParams({ search: value })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="services-page">
      <div className="services-page-heading">
        <span className="services-page-kicker">
          НАШІ МОЖЛИВОСТІ
        </span>
        <h1>Послуги компанії</h1>
        <p>
          Ознайомтеся з напрямами робіт та оберіть послугу,
          яка відповідає вашим потребам.
        </p>
      </div>

      <Section title="Усі послуги компанії">
        <div className="services-search-panel">
          <label
            htmlFor="service-search"
            className="services-search-label"
          >
            Знайти потрібну послугу
          </label>

          <input
            id="service-search"
            type="text"
            value={searchText}
            onChange={handleSearchChange}
            placeholder="Введіть назву або опис послуги..."
            className="form-control services-search-input"
          />

          <span className="services-search-count">
            Знайдено послуг: {visibleServices.length}
          </span>
        </div>

        {visibleServices.length === 0 ? (
          <div className="services-empty-state">
            <h3>Послуг не знайдено</h3>
            <p>
              Спробуйте змінити пошуковий запит або ввести іншу назву.
            </p>
          </div>
        ) : (
          <ServiceList services={visibleServices} />
        )}
      </Section>
    </div>
  )
}

export default ServicesPage
