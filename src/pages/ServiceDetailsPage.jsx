
import { Link, useParams } from 'react-router'
import { services } from '../data/services.js'

export default function ServiceDetailsPage() {
  const { serviceId } = useParams()

  const service = services.find(
    (item) => String(item.id) === String(serviceId)
  )

  if (!service) {
    return (
      <section className="service-details-page">
        <div className="service-not-found">
          <h2>Послугу не знайдено</h2>
          <p>
            Такої послуги немає або її ідентифікатор неправильний.
          </p>
          <Link to="/services" className="service-details-button">
            Повернутися до послуг
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="service-details-page">
      <div className="service-details-heading">
        <span className="service-details-kicker">
          ПОСЛУГИ КОМПАНІЇ
        </span>
        <h1>{service.name}</h1>
        <p>Детальна інформація про обрану послугу.</p>
      </div>

      <div className="service-details-card">
        <div className="service-details-card-header">
          <div>
            <span className="service-details-label">Категорія</span>
            <span className="service-details-category">
              {service.category}
            </span>
          </div>

          {service.available !== undefined && (
            <span
              className={
                service.available
                  ? 'service-details-availability is-available'
                  : 'service-details-availability is-unavailable'
              }
            >
              <span className="availability-dot" />
              {service.available
                ? 'Доступно'
                : 'Тимчасово недоступно'}
            </span>
          )}
        </div>

        <div className="service-details-content">
          <div className="service-details-description">
            <span className="service-details-label">Опис послуги</span>
            <p>{service.description}</p>
          </div>

          <div className="service-details-price">
            <span>Вартість послуги</span>
            <strong>{service.price}</strong>
          </div>
        </div>

        <div className="service-details-actions">
          <Link
            to="/requests/new"
            className="service-details-button service-details-button-primary"
          >
            Залишити заявку
          </Link>

          <Link
            to="/services"
            className="service-details-button service-details-button-secondary"
          >
            Усі послуги
          </Link>
        </div>
      </div>
    </section>
  )
}
