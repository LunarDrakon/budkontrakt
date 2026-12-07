
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useRequests from '../hooks/useRequests'

export default function RequestDetailsPage() {
  const { requestId } = useParams()
  const navigate = useNavigate()

  const {
    requests,
    loading,
    error,
    refreshRequests,
    deleteRequest,
  } = useRequests()

  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const request = requests.find(
    (item) => String(item.id) === String(requestId)
  )

  if (!request && loading) {
    return (
      <section className="request-details-page">
        <div className="request-details-message">
          Завантаження заявки...
        </div>
      </section>
    )
  }

  if (!request && error) {
    return (
      <section className="request-details-page">
        <div className="request-details-message request-details-error">
          <h2>Не вдалося завантажити заявку</h2>
          <p>{error}</p>
          <button
            className="details-button details-button-primary"
            type="button"
            onClick={() => refreshRequests()}
          >
            Повторити завантаження
          </button>
          <Link className="details-back-link" to="/requests">
            Повернутися до заявок
          </Link>
        </div>
      </section>
    )
  }

  if (!request) {
    return (
      <section className="request-details-page">
        <div className="request-details-message">
          <h2>Заявку не знайдено</h2>
          <p>Можливо, її було видалено або вона більше недоступна.</p>
          <Link className="details-button details-button-primary" to="/requests">
            Повернутися до заявок
          </Link>
        </div>
      </section>
    )
  }

  async function handleDelete() {
    if (isDeleting) return

    const confirmed = window.confirm('Видалити цю заявку?')
    if (!confirmed) return

    setIsDeleting(true)
    setDeleteError('')

    try {
      const result = await deleteRequest(request.id)

      if (!result?.ok) {
        setDeleteError(
          result?.message || 'Не вдалося видалити заявку.'
        )
        return
      }

      navigate('/requests')
    } catch (error) {
      setDeleteError(
        error?.message || 'Сталася помилка під час видалення заявки.'
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section className="request-details-page">
      <div className="request-details-heading">
        <div>
          <span className="request-details-kicker">ІНФОРМАЦІЯ ПРО ЗАМОВЛЕННЯ</span>
          <h2>Перегляд заявки</h2>
          <p>Детальна інформація про звернення клієнта.</p>
        </div>

        <Link to="/requests" className="details-button details-button-secondary">
          До списку заявок
        </Link>
      </div>

      {deleteError && (
        <div className="request-details-alert" role="alert">
          {deleteError}
        </div>
      )}

      <div className="request-details-card">
        <div className="request-details-card-header">
          <div>
            <span className="request-details-label">Номер заявки</span>
            <h3>#{request.id}</h3>
          </div>
          <span className="request-details-status">Заявка</span>
        </div>

        <div className="request-details-grid">
          <div className="request-detail-item">
            <span>Послуга</span>
            <strong>{request.serviceId}</strong>
          </div>

          <div className="request-detail-item">
            <span>Замовник</span>
            <strong>{request.customerName}</strong>
          </div>

          <div className="request-detail-item">
            <span>Номер телефону</span>
            <strong>{request.phone}</strong>
          </div>

          <div className="request-detail-item">
            <span>Площа приміщення</span>
            <strong>{request.area} м²</strong>
          </div>

          <div className="request-detail-item request-detail-full">
            <span>Опис робіт</span>
            <strong>{request.description}</strong>
          </div>

          <div className="request-detail-item">
            <span>Потрібні заміри</span>
            <strong>{request.needsSurvey ? 'Так' : 'Ні'}</strong>
          </div>
        </div>

        <div className="request-details-actions">
          <Link
            to={`/requests/${encodeURIComponent(request.id)}/edit`}
            className="details-button details-button-primary"
          >
            Редагувати заявку
          </Link>

          <button
            type="button"
            className="details-button details-button-danger"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Видалення...' : 'Видалити заявку'}
          </button>
        </div>
      </div>
    </section>
  )
}
