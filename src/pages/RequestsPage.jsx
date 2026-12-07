
import { Link, useSearchParams } from 'react-router'
import useRequests from '../hooks/useRequests'

export default function RequestsPage() {
  const { requests, loading, error, refreshRequests } = useRequests()
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''

  const rawSurvey = searchParams.get('survey')
  const survey = ['yes', 'no'].includes(rawSurvey) ? rawSurvey : 'all'

  const rawSort = searchParams.get('sort')
  const sort = ['area-asc', 'area-desc'].includes(rawSort)
    ? rawSort
    : 'name'

  function updateParameter(name, value, defaultValue, replace = false) {
    const nextParams = new URLSearchParams(searchParams)

    if (value === defaultValue) {
      nextParams.delete(name)
    } else {
      nextParams.set(name, value)
    }

    setSearchParams(nextParams, { replace })
  }

  const normalizedQuery = query.trim().toLocaleLowerCase('uk')

  const visibleRequests = requests
    .filter((request) => {
      const searchableText = [
        request.customerName,
        request.description,
      ].filter(Boolean).join(' ').toLocaleLowerCase('uk')

      const matchesQuery = searchableText.includes(normalizedQuery)
      const matchesSurvey =
        survey === 'all' ||
        (survey === 'yes' && request.needsSurvey) ||
        (survey === 'no' && !request.needsSurvey)

      return matchesQuery && matchesSurvey
    })
    .sort((a, b) => {
      let comparison

      if (sort === 'area-asc') {
        comparison = Number(a.area) - Number(b.area)
      } else if (sort === 'area-desc') {
        comparison = Number(b.area) - Number(a.area)
      } else {
        comparison = (a.customerName ?? '').localeCompare(
          b.customerName ?? '',
          'uk'
        )
      }

      return comparison || String(a.id).localeCompare(String(b.id), 'uk')
    })

  function resetFilters() {
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('q')
    nextParams.delete('survey')
    nextParams.delete('sort')
    setSearchParams(nextParams)
  }

  return (
    <div className="requests-page">
      <div className="requests-heading">
        <div>
          <span className="requests-kicker">BUDKONTRAKT / КЕРУВАННЯ</span>
          <h2>Заявки клієнтів</h2>
          <p>Перегляд, пошук та керування заявками на будівельні роботи.</p>
        </div>

        <Link className="requests-primary-button" to="/requests/new">
          + Нова заявка
        </Link>
      </div>

      <div className="requests-toolbar">
        <div>
          <span className="requests-count">{requests.length}</span>
          <span>Усього заявок</span>
        </div>

        <button
          className="requests-refresh-button"
          type="button"
          onClick={() => refreshRequests().catch(() => {})}
          disabled={loading}
        >
          {loading ? 'Завантаження...' : '↻ Оновити список'}
        </button>
      </div>

      {loading ? (
        <div className="requests-message" role="status">
          Завантаження заявок...
        </div>
      ) : error ? (
        <div className="requests-message requests-error" role="alert">
          <p>Не вдалося завантажити заявки: {error}</p>
          <button
            type="button"
            className="requests-primary-button"
            onClick={() => refreshRequests().catch(() => {})}
          >
            Спробувати ще раз
          </button>
        </div>
      ) : (
        <>
          <section className="requests-filter-panel">
            <div className="requests-filter-heading">
              <div>
                <h3>Пошук і фільтрація</h3>
                <p>Знайдіть потрібну заявку за параметрами.</p>
              </div>
              <button
                className="requests-reset-button"
                type="button"
                onClick={resetFilters}
              >
                Скинути фільтри
              </button>
            </div>

            <div className="requests-filter-grid">
              <div className="requests-field">
                <label htmlFor="request-search">
                  Ім'я замовника або опис
                </label>
                <input
                  id="request-search"
                  type="search"
                  value={query}
                  onChange={(event) =>
                    updateParameter('q', event.target.value, '', true)
                  }
                  placeholder="Введіть текст для пошуку"
                />
              </div>

              <div className="requests-field">
                <label htmlFor="survey-filter">Потреба в замірах</label>
                <select
                  id="survey-filter"
                  value={survey}
                  onChange={(event) =>
                    updateParameter('survey', event.target.value, 'all')
                  }
                >
                  <option value="all">Усі заявки</option>
                  <option value="yes">Потрібні заміри</option>
                  <option value="no">Без потреби в замірах</option>
                </select>
              </div>

              <div className="requests-field">
                <label htmlFor="request-sort">Сортування</label>
                <select
                  id="request-sort"
                  value={sort}
                  onChange={(event) =>
                    updateParameter('sort', event.target.value, 'name')
                  }
                >
                  <option value="name">За ім'ям замовника</option>
                  <option value="area-asc">За зростанням площі</option>
                  <option value="area-desc">За спаданням площі</option>
                </select>
              </div>
            </div>
          </section>

          {requests.length === 0 ? (
            <div className="requests-empty">
              <h3>Поки що немає заявок</h3>
              <p>Створіть першу заявку, щоб вона з'явилася у списку.</p>
              <Link className="requests-primary-button" to="/requests/new">
                Створити заявку
              </Link>
            </div>
          ) : visibleRequests.length === 0 ? (
            <div className="requests-empty">
              <h3>Заявок не знайдено</h3>
              <p>Спробуйте змінити пошуковий запит або фільтри.</p>
            </div>
          ) : (
            <section className="requests-results">
              <div className="requests-results-heading">
                <h3>Список заявок</h3>
                <span>Знайдено: {visibleRequests.length}</span>
              </div>

              <div className="requests-list">
                {visibleRequests.map((request) => {
                  const requestPath =
                    `/requests/${encodeURIComponent(request.id)}`

                  return (
                    <article className="request-list-card" key={request.id}>
                      <div className="request-list-info">
                        <span className="request-list-id">
                          ЗАЯВКА № {request.id}
                        </span>
                        <h4>{request.customerName}</h4>
                        <p>
                          Площа об'єкта: <strong>{request.area} м²</strong>
                        </p>
                      </div>

                      <div className="request-list-actions">
                        <Link to={requestPath}>Переглянути</Link>
                        <Link to={`${requestPath}/edit`}>Редагувати</Link>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  )
}
