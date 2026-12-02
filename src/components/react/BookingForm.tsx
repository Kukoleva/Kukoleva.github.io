import { useState, type FormEvent } from 'react'

interface Props {
  whatsapp: string
}

export default function BookingForm({ whatsapp }: Props) {
  const [name, setName] = useState('')
  const [tel, setTel] = useState('')
  const [comment, setComment] = useState('')
  const [sent, setSent] = useState(false)
  const [blocked, setBlocked] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const lines = [
      'Заявка на запись с сайта Beauty Studio',
      `Имя: ${name}`,
      `Телефон: ${tel}`,
      comment && `Комментарий: ${comment}`,
    ].filter(Boolean)
    const url = `${whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    const win = window.open(url, '_blank')
    if (win) {
      setSent(true)
    } else {
      setBlocked(true)
    }
  }

  return (
    <section id="booking" className="booking">
      <div className="booking__inner">
        <h2 className="booking__title">Записаться на приём</h2>
        <p className="booking__lead">Оставьте контакты — заявка откроется в WhatsApp, останется нажать «отправить».</p>

        <form onSubmit={submit} className="booking__form">
          <label className="booking__field">
            <span className="booking__label">Ваше имя</span>
            <input required minLength={2} value={name} onChange={(e) => setName(e.target.value)} placeholder="Анна" />
          </label>
          <label className="booking__field">
            <span className="booking__label">Телефон</span>
            <input
              required
              type="tel"
              pattern="[0-9+\s()-]{7,18}"
              title="Например: +375 (29) 177-08-22"
              value={tel}
              onChange={(e) => setTel(e.target.value)}
              placeholder="+375 (__) ___-__-__"
            />
          </label>
          <label className="booking__field">
            <span className="booking__label">Комментарий</span>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              placeholder="Например: волнует чувствительность кожи"
            />
          </label>
          <button type="submit" className="booking__cta" disabled={sent}>
            Записаться
          </button>
          {sent && (
            <p className="booking__sent">Заявка подготовлена — проверьте открывшийся WhatsApp и нажмите «отправить».</p>
          )}
          {blocked && (
            <p className="booking__sent">
              Браузер заблокировал окно WhatsApp. Напишите напрямую:{' '}
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">открыть WhatsApp</a>
            </p>
          )}
        </form>
      </div>
    </section>
  )
}