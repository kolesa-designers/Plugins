// Шаблон «Объявление_Легковые» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Страница объявления»,
// компонент 672:12375 (ключ c0df343ad9fbdf0cdf91e7db530798f496b131b4, id каталога ad/obyavlenie-legkovye).
// Свойство Figma: Backdrop call (шторка звонка поверх экрана).
// Собран на Steppe (Button, Label, TableCell, Input, SegmentedControl, BottomSheet, Icon Tanba) — как в макете.
// Блоки шаблона: _Top main, _Category, _Автокредит (Рассчитать кредит / New калькулятор), _Характеристики,
// _Комментарий, _История авто, _Средняя цена, _Seller card, _Автокредит рекомендации, Рекомендации,
// _Отзывы владельцев, _Футер, _Шапка, _Кнопки CTA.
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame, Photo, AndroidStatusBar } from '../shared'
import '../shared.css'
import './styles.css'
import clipboard from '../assets/clipboard.png'

export interface AdCar { title: string; price: string; image?: string; label?: string }

export interface AdProps {
  title?: string
  price?: string
  photos?: string[]
  photoCount?: number
  /** Характеристики: [название, значение] */
  specs?: [string, string][]
  comment?: string
  monthly?: string
  downPayment?: string
  seller?: string
  avgPrice?: { title: string; count: string; avg: string; diff: string }
  /** Блоки страницы — можно выключать */
  loanCalc?: boolean
  carHistory?: boolean
  averagePrice?: boolean
  loanRecs?: boolean
  similar?: boolean
  newCars?: boolean
  reviews?: boolean
  /** Backdrop call: шторка «Позвонить» поверх экрана */
  backdropCall?: boolean
  phones?: string[]
  loanOffers?: AdCar[]
  similarCars?: AdCar[]
  onBack?: () => void
  onWrite?: () => void
  onCall?: () => void
  onCloseCall?: () => void
  onCredit?: () => void
  onHistory?: () => void
}

export const adDefaults = {
  specs: [
    ['Город', 'Алматы'], ['Поколение', '2008 - 2012 F01/F02'], ['Кузов', 'Седан'], ['Двигатель', '4.4 (бензин)'],
    ['Пробег', '279 000 км'], ['Коробка передач', 'Автомат'], ['Привод', 'Задний привод'], ['Руль', 'Слева'],
    ['Цвет', 'Черный металлик'], ['Растаможен в Казахстане', 'Да'],
  ] as [string, string][],
  comment: 'Авто в исключительном состоянии! Все работает! Все в шикарном виде! Зимняя резина в подарок, всё обслуживание у официального дилера, вложений не требует, всё работает!',
  loanOffers: [
    { title: 'Toyota Camry, 2017', price: '12 530 000 ₸', label: 'Автокредит' },
    { title: 'Toyota Camry, 2023', price: '14 900 000 ₸', label: 'Автокредит' },
    { title: 'Toyota Camry, 2021', price: '18 500 000 ₸', label: 'Автокредит' },
    { title: 'Toyota Camry, 2011', price: '8 670 000 ₸', label: 'Автокредит' },
  ] as AdCar[],
  similarCars: [
    { title: 'Toyota Camry, 2020', price: '12 547 000 ₸' }, { title: 'Chevrolet Cobalt, 2022', price: '5 910 000 ₸' },
    { title: 'Kia Sportage, 2015', price: '8 612 569 ₸' }, { title: 'Toyota Corolla, 2021', price: '10 140 000 ₸' },
    { title: 'Hyundai Accent, 2021', price: '7 600 000 ₸' },
  ] as AdCar[],
  historyChecks: [
    ['team-people', 'Количество владельцев'], ['specialists', 'Юридическая чистота'], ['car-crash', 'Проверка на ДТП'],
    ['recycling', 'Утильсбор'], ['card', 'Штрафы'], ['services', 'Техосмотр'], ['cars-search', 'Проверка по базам РК и РФ'],
    ['scan-code', 'Расшифровка по VIN'], ['kolesa', 'Аналитика от Kolesa.kz'],
  ],
}

const Divider = () => <div className="tpl-ad__divider" />
const H = ({ children }: { children: ReactNode }) => <div className="tpl-ad__h">{children}</div>

function CarCard({ car, w = 160, h = 120, label }: { car: AdCar; w?: number; h?: number; label?: boolean }) {
  return (
    <div className="tpl-ad__car" style={{ width: w }}>
      <Photo src={car.image} height={h} radius={10} />
      <div className="tpl-ad__car-info">
        <span className="tpl-ad__car-title">{car.title}</span>
        <span className="tpl-ad__car-price">{car.price}</span>
        {label && car.label && <Steppe.Label label={car.label} type="alt-accent" size="2xs" />}
      </div>
    </div>
  )
}

function Review({ photo }: { photo?: boolean }) {
  return (
    <div className="tpl-ad__review">
      {photo && <Photo height={173} />}
      <div className="tpl-ad__review-body">
        <div><div className="tpl-ad__review-specs">2020 год, КПП вариатор, 2 л.</div><div className="tpl-ad__muted">Срок владения: более 2 лет</div></div>
        <div className="tpl-ad__review-text">Kamil: За 3 года могу лишь сказать, что если поменять диски с 19’ на 17’ будет намного мягче…</div>
        <span className="tpl-ad__link">Читать весь отзыв <Steppe.Icon name="chevron-right-small" size={24} /></span>
        <div className="tpl-ad__review-foot">
          <span><Steppe.Icon name="thumb-up" size={16} /> 12</span><span><Steppe.Icon name="thumb-down" size={16} /> 1</span>
          <span className="tpl-ad__review-date">10 октября</span>
        </div>
      </div>
    </div>
  )
}

/** Шаблон экрана «Объявление» (легковые) Kolesa.kz, Steppe (360 px). */
export function Ad({
  title = 'BMW 750, 2008 года', price = '10 500 000 ₸', photos = [], photoCount = 15,
  specs = adDefaults.specs, comment = adDefaults.comment, monthly = '246 961 ₸', downPayment = '800 000 ₸', seller = 'Ekibas',
  avgPrice = { title: 'BMW 750 2008 г.', count: 'сравнили 34 объявления', avg: '9 015 000 ₸', diff: 'Это авто на 1 485 000 ₸ (16.5%) дороже похожих' },
  loanCalc = true, carHistory = true, averagePrice = true, loanRecs = true, similar = true, newCars = true, reviews = true,
  backdropCall = false, phones = ['+7 777 123 45 67'], loanOffers = adDefaults.loanOffers, similarCars = adDefaults.similarCars,
  onBack, onWrite, onCall, onCloseCall, onCredit, onHistory,
}: AdProps) {
  const [term, setTerm] = useState('60')
  const [showOptions, setShowOptions] = useState(false)
  const top = (
    <div className="tpl-ad__head">
      <AndroidStatusBar time="12:30" dark />
      <div className="tpl-ad__head-row">
        <Steppe.RoundButton icon="arrow-left" color="black" aria-label="Назад" onClick={onBack} />
      </div>
    </div>
  )
  const bottom = backdropCall ? (
    <div className="tpl-ad__backdrop">
      <Steppe.BottomSheet title="Позвонить продавцу" right="close" onRight={onCloseCall}>
        {phones.map((p) => <Steppe.TableCell key={p} title={p} icon="call" right="arrow" onClick={onCall} />)}
      </Steppe.BottomSheet>
    </div>
  ) : (
    <div className="st tpl-ad__cta">
      <Steppe.Button label="Написать" fill onClick={onWrite} />
      <Steppe.Button label="Позвонить" color="green" fill onClick={onCall} />
    </div>
  )
  return (
    <ScreenFrame className="st tpl-ad" top={top} bottom={bottom}>
      <div className="tpl-ad__photo">
        <Photo src={photos[0]} height={346} />
        <span className="tpl-ad__photo-count"><Steppe.Label label={`1/${photoCount}`} type="neutral" size="xs" /></span>
      </div>

      <section className="tpl-ad__block tpl-ad__category">
        <div className="tpl-ad__cat-main">
          <div className="tpl-ad__cat-title">{title}</div>
          <div className="tpl-ad__cat-price-row">
            <span className="tpl-ad__cat-price">{price}</span>
            <Steppe.Label label="История авто" type="accent" priority="secondary" icon="sheet-fill" />
          </div>
          <span className="tpl-ad__price-change">Изменение цены <span className="tpl-ad__plus">PLUS</span></span>
        </div>
        <div className="tpl-ad__cat-actions">
          <button type="button" aria-label="Поделиться"><Steppe.Icon name="share-android" size={24} /></button>
          <button type="button" aria-label="В избранное"><Steppe.Icon name="like" size={24} /></button>
        </div>
      </section>
      <Divider />

      <section className="tpl-ad__block">
        <div className="tpl-ad__row"><span>Ежемесячный платёж</span><Steppe.Label label={monthly} type="alt-accent" /></div>
        <div className="tpl-ad__row"><span className="tpl-ad__muted">Первоначальный взнос от</span><b>{downPayment}</b></div>
        <Steppe.Button label="Рассчитать Кредит" color="red-kaspi" fill onClick={onCredit} />
      </section>
      <Divider />

      <section className="tpl-ad__block tpl-ad__specs-wrap">
        <dl className="tpl-ad__specs">
          {specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <Steppe.Button label="Проверить Историю авто" priority="secondary" fill onClick={onHistory} />
      </section>
      <Steppe.TableCell title={<span className="tpl-ad__link">Опции и характеристики</span>} right="arrow" onClick={() => setShowOptions(!showOptions)} bottomSeparator={false} />
      <Divider />

      <section className="tpl-ad__block">
        <H>Комментарий продавца</H>
        <div className="tpl-ad__comment">{comment}</div>
        <span className="tpl-ad__link tpl-ad__semibold">Показать перевод</span>
      </section>

      {loanCalc && <>
        <Divider />
        <section className="tpl-ad__block">
          <H>Автокредит</H>
          <div className="tpl-ad__plate"><span>Ежемесячный платёж</span><Steppe.Label label={monthly} type="alt-accent" /></div>
          <Steppe.Input label="Стоимость авто" defaultValue={price} />
          <Steppe.Input label="Первоначальный взнос" defaultValue="1 050 000 ₸" />
          <div className="tpl-ad__term">
            <span>Срок кредита, месяцев</span>
            <Steppe.SegmentedControl segments={['12', '24', '36', '48', '60']} value={term} onChange={setTerm} />
          </div>
          <Steppe.Button label="Узнать Решение" color="red-kaspi" fill onClick={onCredit} />
        </section>
      </>}

      {carHistory && <>
        <Divider />
        <section className="tpl-ad__history-wrap">
          <div className="tpl-ad__history">
            <div className="tpl-ad__history-head">
              <div><H>История авто</H><div>Проверьте авто перед покупкой</div></div>
              <img src={clipboard} alt="" className="tpl-ad__history-ill" />
            </div>
            <div className="tpl-ad__history-card">
              {adDefaults.historyChecks.map(([icon, text]) => (
                <div key={text} className="tpl-ad__check"><Steppe.Icon name={icon} size={24} />{text}</div>
              ))}
              <div className="tpl-ad__history-btns">
                <Steppe.Button label="Купить за 990 ₸" fill onClick={onHistory} />
                <Steppe.Button label="Пример Истории авто" priority="tertiary" fill />
              </div>
            </div>
          </div>
        </section>
      </>}

      {averagePrice && <>
        <Divider />
        <section className="tpl-ad__block">
          <H>Средняя цена на Kolesa.kz</H>
          <div><div>{avgPrice.title}</div><div className="tpl-ad__muted tpl-ad__small">{avgPrice.count}</div></div>
          <div className="tpl-ad__scale">
            <div className="tpl-ad__scale-bar"><span className="tpl-ad__scale-mid" /><span className="tpl-ad__scale-dot" /></div>
            <div className="tpl-ad__scale-avg"><b>{avgPrice.avg}</b><span>средняя цена</span></div>
            <div className="tpl-ad__scale-this"><span>{price}</span><span>это авто</span></div>
          </div>
          <div>{avgPrice.diff}</div>
        </section>
        <Steppe.TableCell title="Как рассчитывается средняя цена?" right="arrow" bottomSeparator={false} />
      </>}

      <Divider />
      <section className="tpl-ad__block tpl-ad__seller">
        <H>{seller}</H>
        <div className="tpl-ad__muted">Другие объявления продавца</div>
      </section>
      <Steppe.TableCell title="Легковые" right="action" rightText="1" bottomSeparator={false} />

      {loanRecs && (
        <section className="tpl-ad__block tpl-ad__loan-recs">
          <H>Вас могут заинтересовать</H>
          <div className="tpl-ad__grid">{loanOffers.slice(0, 4).map((c, i) => <CarCard key={i} car={c} w={156} h={110} label />)}</div>
          <Steppe.Button label="Смотреть все предложения" fill />
        </section>
      )}

      {similar && (
        <section className="tpl-ad__recs">
          <H>Похожие объявления</H>
          <div className="tpl-ad__hscroll">{similarCars.map((c, i) => <CarCard key={i} car={c} />)}</div>
        </section>
      )}

      {newCars && <>
        <Divider />
        <section className="tpl-ad__recs">
          <H>Новые авто для вас</H>
          <div className="tpl-ad__muted tpl-ad__pad">Без пробега, по похожей цене</div>
          <div className="tpl-ad__hscroll">{similarCars.map((c, i) => <CarCard key={i} car={{ ...c, label: 'Новая' }} label />)}</div>
        </section>
      </>}

      {reviews && <>
        <Divider />
        <section className="tpl-ad__block">
          <div className="tpl-ad__row"><H>Отзывы владельцев</H><span className="tpl-ad__link">3 отзыва <Steppe.Icon name="chevron-right-small" size={24} /></span></div>
          <Review photo />
          <Review />
          <Steppe.Button label="Смотреть все отзывы" priority="secondary-outline" fill />
        </section>
      </>}

      <Divider />
      <section className="tpl-ad__block tpl-ad__footer">
        <Steppe.Button label="Пожаловаться на объявление" priority="secondary-outline" fill />
        <div className="tpl-ad__footer-meta tpl-ad__muted">
          <span>ID: 123456789</span><span>12 сентября</span><span><Steppe.Icon name="eye" size={16} /> 2 088</span>
        </div>
      </section>

    </ScreenFrame>
  )
}

export default Ad
