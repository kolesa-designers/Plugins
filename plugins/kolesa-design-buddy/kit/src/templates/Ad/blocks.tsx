// Блоки страницы объявления — сабкомпоненты страницы «Страница объявления» в Templates 2.0.
// Каждый блок — отдельный компонент: из них собираются все варианты T.Ad, их можно ставить в прототип по одному.
// Соответствие «блок Figma → компонент» — в manifest/templates.json (code.component у шаблона kind=block).
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { Photo, AndroidStatusBar } from '../shared'
import clipboard from '../assets/clipboard.png'
import dealerLogo from '../assets/dealer-kolesa.png'
import resaleBadge from '../assets/resale-badge.png'

export interface AdCar { title: string; price: string; image?: string; label?: string }

/** _Дивайдер */
export const AdDivider = () => <div className="tpl-ad__divider" />
const H = ({ children }: { children: ReactNode }) => <div className="tpl-ad__h">{children}</div>

/** _Шапка — статус-бар и кнопка «Назад» поверх фото. */
export function AdHeader({ onBack }: { onBack?: () => void }) {
  return (
    <div className="tpl-ad__head">
      <AndroidStatusBar time="12:30" dark />
      <div className="tpl-ad__head-row"><Steppe.RoundButton icon="arrow-left" color="black" aria-label="Назад" onClick={onBack} /></div>
    </div>
  )
}

/** _Label / _Lable — плашки у цены: История авто, Новая, Авто от Kolesa.kz. */
export type AdBadge = 'history' | 'new' | 'resale' | null
export function AdLabel({ type }: { type: Exclude<AdBadge, null> }) {
  if (type === 'new') return <Steppe.Label label="Новая" type="success" />
  if (type === 'resale') return <Steppe.Label label="Авто от Kolesa.kz" type="accent" priority="secondary" icon="verified-fill" />
  return <Steppe.Label label="История авто" type="accent" priority="secondary" icon="sheet-fill" />
}

/** _Изменение цены — ссылка «Изменение цены PLUS» или снижение цены (resale price change). */
export function AdPriceChange({ drop }: { drop?: string }) {
  if (drop) return <span className="tpl-ad__drop"><Steppe.Icon name="arrow-down" size={16} />{drop}<Steppe.Icon name="chevron-right-small" size={16} /></span>
  return <span className="tpl-ad__price-change">Изменение цены <span className="tpl-ad__plus">PLUS</span></span>
}

export interface AdTopMainProps {
  title?: string; price?: string; photo?: string; photoCount?: number
  badge?: AdBadge; priceDrop?: string; brandLogo?: boolean
}
/** _Top main — фото, название, цена, плашка, «Изменение цены», поделиться и избранное (_Category). */
export function AdTopMain({ title = 'BMW 750, 2008 года', price = '10 500 000 ₸', photo, photoCount = 15, badge = 'history', priceDrop, brandLogo }: AdTopMainProps) {
  return <>
    <div className="tpl-ad__photo">
      <Photo src={photo} height={346} />
      {brandLogo && <img className="tpl-ad__brand" src={dealerLogo} alt="" />}
      <span className="tpl-ad__photo-count"><Steppe.Label label={`1/${photoCount}`} type="neutral" size="xs" /></span>
    </div>
    <AdCategory title={title} price={price} badge={badge} priceDrop={priceDrop} brandLogo={brandLogo} />
  </>
}

/** _Category — название, цена, плашка и действия. */
export function AdCategory({ title = 'BMW 750, 2008 года', price = '10 500 000 ₸', badge = 'history', priceDrop, brandLogo }: Omit<AdTopMainProps, 'photo' | 'photoCount'>) {
  return (
    <section className={`tpl-ad__block tpl-ad__category${brandLogo ? ' tpl-ad__category--brand' : ''}`}>
      <div className="tpl-ad__cat-main">
        <div className="tpl-ad__cat-title">{title}</div>
        <div className="tpl-ad__cat-price-row">
          <span className="tpl-ad__cat-price">{price}</span>
          {badge && <AdLabel type={badge} />}
        </div>
        <AdPriceChange drop={priceDrop} />
      </div>
      <div className="tpl-ad__cat-actions">
        <button type="button" aria-label="Поделиться"><Steppe.Icon name="share-android" size={24} /></button>
        <button type="button" aria-label="В избранное"><Steppe.Icon name="like" size={24} /></button>
      </div>
    </section>
  )
}

/** Состояния _Автокредит (Figma «Состояние»). */
export type AdLoanState = 'calc' | 'kaspi' | 'owner' | 'calculator' | 'approved' | 'approved-visit' | 'booked'
export interface AdLoanProps {
  state?: AdLoanState; monthly?: string; downPayment?: string; price?: string; onCredit?: () => void; onMore?: () => void
}
const Rows = ({ monthly, downPayment, old }: { monthly: string; downPayment: string; old?: string }) => <>
  <div className="tpl-ad__row"><span>Ежемесячный платёж</span><Steppe.Label label={monthly} type="alt-accent" /></div>
  <div className="tpl-ad__row"><span className="tpl-ad__muted">Первоначальный взнос</span><b>{old && <s className="tpl-ad__old">{old}</s>}{downPayment}</b></div>
</>
/** _Автокредит — тизер, калькулятор и одобренный кредит. */
export function AdLoan({ state = 'calc', monthly = '246 961 ₸', downPayment = '800 000 ₸', price = '10 500 000 ₸', onCredit, onMore }: AdLoanProps) {
  const [term, setTerm] = useState('60')
  if (state === 'calculator') return (
    <section className="tpl-ad__block">
      <H>Автокредит</H>
      <div className="tpl-ad__plate"><span>Ежемесячный платёж</span><Steppe.Label label="290 017 ₸" type="alt-accent" /></div>
      <Steppe.Input label="Стоимость авто" defaultValue={price} />
      <Steppe.Input label="Первоначальный взнос" defaultValue="1 050 000 ₸" />
      <div className="tpl-ad__term">
        <span>Срок кредита, месяцев</span>
        <Steppe.SegmentedControl segments={['12', '24', '36', '48', '60']} value={term} onChange={setTerm} />
      </div>
      <Steppe.Button label="Узнать Решение" color="red-kaspi" fill onClick={onCredit} />
    </section>
  )
  if (state === 'owner') return (
    <section className="tpl-ad__block">
      <AdLoanAvailable onMore={onMore} />
      <Rows monthly={monthly} downPayment={downPayment} />
    </section>
  )
  if (state === 'approved' || state === 'approved-visit' || state === 'booked') return (
    <section className="tpl-ad__block">
      <div className="tpl-ad__ok"><Steppe.Icon name="checkmark-circle-fill" size={20} color="#19b526" />Автокредит одобрен</div>
      <div className="tpl-ad__kv">
        <div className="tpl-ad__row"><span>Платёж в месяц</span><Steppe.Label label={monthly} type="alt-accent" size="2xs" /></div>
        <div className="tpl-ad__row"><span>Первоначальный взнос</span><span>471 000 ₸</span></div>
        <div className="tpl-ad__row"><span>Сумма кредита</span><span>9 420 000 ₸</span></div>
        <div className="tpl-ad__row"><span>Срок кредита</span><span>60 месяцев</span></div>
      </div>
      {state === 'booked' ? (
        <div className="tpl-ad__steps">
          <b>Вы записаны в отделение Kolesa.kz</b>
          <span className="tpl-ad__muted"><Steppe.Icon name="calendar" size={16} /> 12 марта, 16:00</span>
          <span className="tpl-ad__muted"><Steppe.Icon name="location" size={16} /> г. Алматы, м/у пр. Сейфуллина и ул. Масанчи</span>
          <Steppe.Button label="Показать на карте" priority="secondary-outline" size="m" fill />
          <span className="tpl-ad__link tpl-ad__center">Изменить дату и время</span>
        </div>
      ) : (
        <div className="tpl-ad__steps">
          <b>Для покупки авто:</b>
          <ol>{(state === 'approved'
            ? ['Встретьтесь с продавцом и убедитесь, что авто вас устраивает', 'Запишитесь в отделение Kolesa.kz для оформления Автокредита', 'Подойдите к менеджеру Kolesa.kz']
            : ['Приезжайте в отделение Kolesa.kz по адресу: г. Алматы, Халиуллина, 194. Ежедневно с 09:00 до 20:00', 'Подойдите к менеджеру Kolesa.kz']).map((t, i) => <li key={i}>{t}</li>)}</ol>
          <Steppe.Button label={state === 'approved' ? 'Записаться' : 'Показать на карте'} color="yellow" size="m" fill onClick={onCredit} />
        </div>
      )}
    </section>
  )
  return (
    <section className="tpl-ad__block">
      <Rows monthly={monthly} downPayment={state === 'kaspi' ? '400 000 ₸' : downPayment} old={state === 'kaspi' ? '800 000 ₸' : undefined} />
      {state === 'kaspi' && <div className="tpl-ad__promo"><Steppe.Icon name="round-percent-fill" size={40} color="#ffb800" /><div><span>Для вас Kaspi.kz снизил первоначальный взнос до 5%</span></div></div>}
      <Steppe.Button label="Рассчитать Кредит" color="red-kaspi" fill onClick={onCredit} />
    </section>
  )
}

/** Авто доступно в кредит — плашка для владельца. Вариант «pledge» — авто в залоге, продажа без погашения кредита. */
export function AdLoanAvailable({ pledge = false, onMore }: { pledge?: boolean; onMore?: () => void }) {
  return <div className="tpl-ad__promo"><Steppe.Icon name="round-currency-tenge-fill" size={40} color="var(--st-accent-default)" />
    <div><b>{pledge ? 'Ваше авто доступно в кредит' : 'Ваше авто доступно покупателям в кредит'}</b>{pledge && <span>Продайте его без погашения кредита</span>}
    <span className="tpl-ad__link" onClick={onMore}>Узнать подробнее <Steppe.Icon name="chevron-right-small" size={16} /></span></div></div>
}

/** Преимущества Resale — «Авто от Kolesa.kz»: проверенные авто, гарантия, взнос от 5%. Image + Subtitle → image. */
export function AdResaleBenefits({ image = false, onMore }: { image?: boolean; onMore?: () => void }) {
  const items: [string, string][] = [['cars-fill', 'Проверенные авто'], ['safety-fill', 'Гарантия от Kolesa.kz'], ['round-percent-fill', 'Первоначальный взнос от 5%']]
  return (
    <section className="tpl-ad__block">
      <div className="tpl-ad__benefits">
        {image ? <div className="tpl-ad__benefits-head"><div><H>Авто от Kolesa.kz</H><span>Надёжный вариант авто, с преимуществами от Kolesa.kz</span></div><img src={resaleBadge} alt="" /></div>
          : <H>Преимущества Авто от Kolesa.kz</H>}
        {items.map(([icon, t]) => <div key={t} className="tpl-ad__benefit"><Steppe.Icon name={icon} size={20} />{t}<Steppe.Icon name="chevron-down" size={20} color="var(--st-fg-muted)" /></div>)}
        <span className="tpl-ad__link" onClick={onMore}>Узнать больше <Steppe.Icon name="chevron-right-small" size={16} /></span>
      </div>
    </section>
  )
}

/** Сабкомпоненты преимуществ: _Проверенные авто, _Гарантия от Kolesa.kz, _Первоначальный взнос от 5%. */
export function AdBenefit({ type }: { type: 'checked' | 'warranty' | 'down-payment' }) {
  const m = { checked: ['cars-fill', 'Проверенные авто'], warranty: ['safety-fill', 'Гарантия от Kolesa.kz'], 'down-payment': ['round-percent-fill', 'Первоначальный взнос от 5%'] }[type]
  return <div className="tpl-ad__benefit"><Steppe.Icon name={m[0]} size={20} />{m[1]}<Steppe.Icon name="chevron-down" size={20} color="var(--st-fg-muted)" /></div>
}

export const adSpecsByCategory: Record<string, [string, string][]> = {
  cars: [['Город', 'Алматы'], ['Поколение', '2008 - 2012 F01/F02'], ['Кузов', 'Седан'], ['Двигатель', '4.4 (бензин)'], ['Пробег', '279 000 км'],
    ['Коробка передач', 'Автомат'], ['Привод', 'Задний привод'], ['Руль', 'Слева'], ['Цвет', 'Черный металлик'], ['Растаможен в Казахстане', 'Да']],
  moto: [['Город', 'Алматы'], ['Объём двигателя', '999 см³'], ['Тип мотоцикла', 'Спорт-туризм'], ['Тип топлива', 'Бензин'], ['Состояние', 'Б/у'], ['Есть доставка', 'Да'], ['Кредит / рассрочка', 'Да']],
  commercial: [['Город', 'Алматы'], ['Состояние', 'С пробегом'], ['Тип техники', 'Автовоз'], ['Пробег', '350 000 км'], ['Двигатель', '13 л./480 л.с./Дизельный'],
    ['Привод', 'Задний'], ['Тип КПП', 'Автоматическая'], ['Колёсная формула', '4х2'], ['Руль', 'Слева'], ['Растаможен в Казахстане', 'Да']],
  water: [['Город', 'Усть-Каменогорск']],
}
/** _Характеристики (+ _Опции и характеристики / _Технические характеристики). Категория → category, История авто → history. */
export function AdSpecs({ specs = adSpecsByCategory.cars, history = false, link = 'Опции и характеристики', onHistory, onLink }:
  { specs?: [string, string][]; history?: boolean; link?: string | null; onHistory?: () => void; onLink?: () => void }) {
  return <>
    <section className="tpl-ad__block tpl-ad__specs-wrap">
      <dl className="tpl-ad__specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      {history && <Steppe.Button label="Проверить Историю авто" priority="secondary" fill onClick={onHistory} />}
    </section>
    {link && <AdSpecsLink label={link} onClick={onLink} />}
  </>
}
/** _Опции и характеристики / _Технические характеристики — строка-ссылка с шевроном. */
export function AdSpecsLink({ label = 'Опции и характеристики', onClick }: { label?: string; onClick?: () => void }) {
  return <button type="button" className="tpl-ad__speclink" onClick={onClick}>{label}<Steppe.Icon name="chevron-down" size={20} /></button>
}

/** _Акт проверки — «Это авто проверено». */
export function AdInspection({ onMore }: { onMore?: () => void }) {
  return (
    <section className="tpl-ad__block">
      <div className="tpl-ad__card">
        <div className="tpl-ad__h tpl-ad__inline">Это авто проверено <Steppe.Icon name="verified-fill" size={20} color="var(--st-accent-default)" /></div>
        <div>Специалисты Kolesa.kz провели комплексную проверку авто по 100+ параметрам</div>
        <Steppe.Button label="Что мы проверяем" fill onClick={onMore} />
      </div>
    </section>
  )
}

/** _Баннер «О новом авто» — ссылка на модель внутри комментария дилера. */
export function AdNewCarBanner({ model = 'Toyota Camry', image }: { model?: string; image?: string }) {
  return <div className="tpl-ad__newcar"><Photo src={image} width={40} height={40} radius={6} /><div><span>{model}</span><span className="tpl-ad__link">Подробнее о новом авто</span></div><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" /></div>
}

export const adComment = 'Авто в исключительном состоянии! Все работает! Все в шикарном виде! Зимняя резина, все есть! Авто в исключительном состоянии! Все работает!'
/** _Комментарий — комментарий продавца/дилера. Комментарий → who, Ещё → more, Баннер «О новом авто» → newCar. */
export function AdComment({ who = 'seller', text = adComment, more = true, newCar }: { who?: 'seller' | 'dealer'; text?: string; more?: boolean; newCar?: string }) {
  return (
    <section className="tpl-ad__block">
      <H>{who === 'dealer' ? 'Комментарий дилера' : 'Комментарий продавца'}</H>
      <div className={more ? 'tpl-ad__comment' : ''}>{text}{more && <span className="tpl-ad__link"> ещё</span>}</div>
      <span className="tpl-ad__semibold">Показать перевод</span>
      {newCar && <AdNewCarBanner model={newCar} />}
    </section>
  )
}

/** _История авто — блок покупки отчёта (Вариант: Доступна). */
export const adHistoryChecks: [string, string][] = [
  ['team-people', 'Количество владельцев'], ['specialists', 'Юридическая чистота'], ['car-crash', 'Проверка на ДТП'],
  ['recycling', 'Утильсбор'], ['card', 'Штрафы'], ['services', 'Техосмотр'], ['cars-search', 'Проверка по базам РК и РФ'],
  ['scan-code', 'Расшифровка по VIN'], ['kolesa', 'Аналитика от Kolesa.kz'],
]
export function AdCarHistory({ onBuy }: { onBuy?: () => void }) {
  return (
    <section className="tpl-ad__history-wrap">
      <div className="tpl-ad__history">
        <div className="tpl-ad__history-head">
          <div><H>История авто</H><div>Проверьте авто перед покупкой</div></div>
          <img src={clipboard} alt="" className="tpl-ad__history-ill" />
        </div>
        <div className="tpl-ad__history-card">
          {adHistoryChecks.map(([icon, text]) => <div key={text} className="tpl-ad__check"><Steppe.Icon name={icon} size={24} />{text}</div>)}
          <AdHistoryButtons onBuy={onBuy} />
        </div>
      </div>
    </section>
  )
}
/** _Кнопки История авто */
export function AdHistoryButtons({ onBuy }: { onBuy?: () => void }) {
  return <div className="tpl-ad__history-btns"><Steppe.Button label="Купить за 990 ₸" fill onClick={onBuy} /><Steppe.Button label="Пример Истории авто" priority="tertiary" fill /></div>
}

export interface AdAvgPrice { title: string; count: string; avg: string; diff: string }
/** Сумма и «дешевле» / «дороже» в тексте сравнения — цветом: зелёным или красным. */
function AdDiff({ text }: { text: string }) {
  const m = text.match(/\d[\d\s]*₸.*?(дешевле|дороже)/)
  if (!m) return <div>{text}</div>
  const start = m.index ?? 0
  return <div>{text.slice(0, start)}<b className={`tpl-ad__diff tpl-ad__diff--${m[1] === 'дешевле' ? 'low' : 'high'}`}>{m[0]}</b>{text.slice(start + m[0].length)}</div>
}
/** _Средняя цена (+ _Шкала). */
export function AdAveragePrice({ price = '10 500 000 ₸', avg = { title: 'BMW 750 2008 г.', count: 'сравнили 34 объявления', avg: '9 015 000 ₸', diff: 'Это авто на 1 485 000 ₸ (16.5%) дороже похожих' }, position, photo }: { price?: string; avg?: AdAvgPrice; position?: number; photo?: string }) {
  return <>
    <section className="tpl-ad__block">
      <H>Средняя цена на Kolesa.kz</H>
      <div><div>{avg.title}</div><div className="tpl-ad__muted tpl-ad__small">{avg.count}</div></div>
      <AdScale price={price} avg={avg.avg} position={position} photo={photo} />
      <AdDiff text={avg.diff} />
    </section>
    <Steppe.TableCell title="Как рассчитывается средняя цена?" right="arrow" bottomSeparator={false} />
  </>
}
/** _Шкала — шкала средней цены: сверху средняя, на шкале фото авто, под ним его цена. position — место авто, % слева. */
export function AdScale({ price = '10 500 000 ₸', avg = '9 015 000 ₸', position = 61.6, photo }: { price?: string; avg?: string; position?: number; photo?: string }) {
  return (
    <div className="tpl-ad__scale">
      <div className="tpl-ad__scale-avg"><b>{avg}</b><span>средняя цена</span></div>
      <span className="tpl-ad__scale-mid" />
      <div className="tpl-ad__scale-bar" />
      <span className="tpl-ad__scale-dot" style={{ left: `${position}%` }}><Photo src={photo} width={20} height={20} /></span>
      <div className="tpl-ad__scale-this" style={{ left: `${position}%` }}><span>{price}</span><span>это авто</span></div>
    </div>
  )
}

/** _Есть страница дилера — адрес (с «Показать на карте»), часы и ссылка/кнопка. */
export function AdDealerInfo({ address, hours, link, button, stock }: { address?: string; hours?: string; link?: string; button?: string; stock?: string }) {
  if (stock) return <div className="tpl-ad__dinfo tpl-ad__dinfo--rows">
    {address && <div className="tpl-ad__drow"><div><span>{address}</span>{hours && <small>{hours}</small>}</div><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" /></div>}
    {link && <div className="tpl-ad__drow"><div><span className="tpl-ad__link">{link}</span><small>{stock}</small></div><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" /></div>}
  </div>
  return <div className="tpl-ad__dinfo">
    {address && <div className="tpl-ad__dline"><Steppe.Icon name="location" size={20} color="var(--st-fg-muted)" /><div><span>{address}</span><span className="tpl-ad__link">Показать на карте</span></div></div>}
    {hours && <div className="tpl-ad__dline"><Steppe.Icon name="clock" size={20} color="var(--st-fg-muted)" /><span>{hours}</span></div>}
    {link && <span className="tpl-ad__link">{link} <Steppe.Icon name="chevron-right-small" size={16} /></span>}
    {button && <span><Steppe.Button label={button} size="s" /></span>}
  </div>
}

/** _Тип карточки продавца — шапка карточки бизнес-продавца. */
export type AdSellerType = 'parts' | 'dealer' | 'kolesa' | 'resale'
export interface AdBusiness { tag?: string; name: string; meta?: string; verified?: boolean; address?: string; hours?: string; link?: string; button?: string; stock?: string }
export const adBusiness: Record<AdSellerType, AdBusiness> = {
  parts: { name: 'Продавец запчастей', meta: '7 лет на Kolesa.kz' },
  dealer: { tag: 'Проверенный дилер', name: 'Toyota Almaty', meta: '1 год на Kolesa.kz • 20 объявлений', address: 'г. Алматы, ул. Суюнбая 151', hours: 'по будням с 10:00 - 20:00', link: 'Страница дилера' },
  kolesa: { name: 'Kolesa.kz', verified: true, meta: '167 авто в продаже', address: 'г. Алматы, ул. Халиуллина, 194', hours: 'Ежедневно 9:00-20:00', button: 'Посмотреть все авто' },
  resale: { name: 'Авто от Kolesa.kz', verified: true, meta: '167 авто в продаже', address: 'г. Алматы, Северное Кольцо, 53В', hours: 'ежедневно 9:00-20:00', link: 'Посмотреть все авто', stock: '258 авто в продаже' },
}
export function AdSellerType({ type = 'dealer', business }: { type?: AdSellerType; business?: AdBusiness }) {
  const b = business ?? adBusiness[type]
  return (
    <div className="tpl-ad__card">
      {b.tag && <span className="tpl-ad__tag">{b.tag}</span>}
      <div className="tpl-ad__h tpl-ad__inline">{b.name}{b.verified && <Steppe.Icon name="verified-fill" size={20} color="var(--st-accent-default)" />}</div>
      {b.meta && <div className="tpl-ad__muted">{b.meta}</div>}
      {(b.address || b.link || b.button) && <AdDealerInfo address={b.address} hours={b.hours} link={b.link} button={b.button} stock={b.stock} />}
    </div>
  )
}

/** _Seller card — карточка продавца. Option: Business → business (type: dealer | resale | kolesa | parts), Owner → owner (имя + другие объявления). */
export function AdSellerCard({ option = 'owner', type = 'dealer', business, name = 'Ekibas', meta, others = [['Легковые', '1'], ['Мототехника', '1'], ['Диски', '1']] }:
  { option?: 'owner' | 'business'; type?: AdSellerType; business?: AdBusiness; name?: string; meta?: string; others?: [string, string][] }) {
  if (option === 'business') return <section className="tpl-ad__block"><AdSellerType type={type} business={business} /></section>
  return <>
    <section className="tpl-ad__block tpl-ad__seller">
      <H>{name}</H>
      <div className="tpl-ad__muted">{meta ?? 'Другие объявления продавца'}</div>
    </section>
    {others.map(([t, n], i) => <Steppe.TableCell key={t} title={<span className="tpl-ad__link">{t}</span>} right="action" rightText={n} bottomSeparator={i < others.length - 1} />)}
  </>
}

/** _Предложения дилера */
export function AdDealerOffers({ offers = [['wheel-fill', 'Комплект шин в подарок'], ['safety-fill', 'Гарантия на ремонт'], ['price-tag-fill', 'Скидка на КАСКО'], ['clock-fill', 'Первоначальный взнос от 30%']] }: { offers?: [string, string][] }) {
  return (
    <section className="tpl-ad__block">
      <div className="tpl-ad__row"><H>Предложения дилера</H><span className="tpl-ad__link">Подробнее</span></div>
      <div className="tpl-ad__chips">{offers.map(([i, t]) => <span key={t}><Steppe.Icon name={i} size={16} />{t}</span>)}</div>
    </section>
  )
}

export function AdCarCard({ car, w = 160, h = 120, label }: { car: AdCar; w?: number; h?: number; label?: boolean }) {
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

export const adLoanOffers: AdCar[] = [
  { title: 'Toyota Camry, 2017', price: '12 530 000 ₸', label: 'Автокредит' }, { title: 'Toyota Camry, 2023', price: '14 900 000 ₸', label: 'Автокредит' },
  { title: 'Toyota Camry, 2021', price: '18 500 000 ₸', label: 'Автокредит' }, { title: 'Toyota Camry, 2011', price: '8 670 000 ₸', label: 'Автокредит' },
]
export const adSimilarCars: AdCar[] = [
  { title: 'Toyota Camry, 2020', price: '12 547 000 ₸' }, { title: 'Chevrolet Cobalt, 2022', price: '5 910 000 ₸' },
  { title: 'Kia Sportage, 2015', price: '8 612 569 ₸' }, { title: 'Toyota Corolla, 2021', price: '10 140 000 ₸' },
  { title: 'Hyundai Accent, 2021', price: '7 600 000 ₸' },
]
/** _Автокредит рекомендации — «Вас могут заинтересовать» (сетка 2×2). Кнопка → button. */
export function AdLoanRecs({ cars = adLoanOffers, button = true }: { cars?: AdCar[]; button?: boolean }) {
  return (
    <section className="tpl-ad__block tpl-ad__loan-recs">
      <H>Вас могут заинтересовать</H>
      <div className="tpl-ad__grid">{cars.slice(0, 4).map((c, i) => <AdCarCard key={i} car={c} w={156} h={110} label />)}</div>
      {button && <Steppe.Button label="Смотреть все предложения" fill />}
    </section>
  )
}
/** Рекомендации / _Похожие объявления / _Похожие авто от Kolesa.kz / _Другие объявления дилера — горизонтальная лента. */
export function AdRecommendations({ title = 'Похожие объявления', subtitle, cars = adSimilarCars, label }: { title?: string; subtitle?: string; cars?: AdCar[]; label?: boolean }) {
  return (
    <section className="tpl-ad__recs">
      <H>{title}</H>
      {subtitle && <div className="tpl-ad__muted tpl-ad__pad">{subtitle}</div>}
      <div className="tpl-ad__hscroll">{cars.map((c, i) => <AdCarCard key={i} car={c} label={label} />)}</div>
    </section>
  )
}
/** _Рекомендации — сетка 2×2 с кнопкой «Показать ещё объявления» (Тип: Похожие объявления). */
export function AdRecsGrid({ title = 'Похожие объявления', cars = adLoanOffers.map(c => ({ ...c, label: undefined })) }: { title?: string; cars?: AdCar[] }) {
  return (
    <section className="tpl-ad__block">
      <H>{title}</H>
      <div className="tpl-ad__grid">{cars.slice(0, 4).map((c, i) => <AdCarCard key={i} car={c} w={156} h={110} />)}</div>
      <Steppe.Button label="Показать ещё объявления" priority="secondary" fill />
    </section>
  )
}

/** _Отзыв */
export function AdReview({ photo }: { photo?: boolean }) {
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
/** _Отзывы владельцев. «2 отзыва» → two, «Кнопка «Все отзывы»» → button, «Link (N отзыва)» → link. */
export function AdReviews({ two = true, button = true, link = true }: { two?: boolean; button?: boolean; link?: boolean }) {
  return (
    <section className="tpl-ad__block">
      <div className="tpl-ad__row"><H>Отзывы владельцев</H>{link && <span className="tpl-ad__link">3 отзыва <Steppe.Icon name="chevron-right-small" size={24} /></span>}</div>
      <AdReview photo />
      {two && <AdReview />}
      {button && <Steppe.Button label="Смотреть все отзывы" priority="secondary-outline" fill />}
    </section>
  )
}

/** Платные услуги — «Ускорить продажу» (пакеты и разовые услуги). */
export function AdPaidServices({ onBuy }: { onBuy?: (id: string) => void }) {
  const packs = [['round-crown-fill', 'Пакет услуг Турбо х10', '-58%', 'Объявление просматривают в 10 раз больше', '21 121 ₸', '12 500 ₸', 'turbo'],
    ['round-crystal-fill', 'Пакет услуг Быстро х5', '-64%', 'Объявление просматривают в 5 раз больше', '13 978 ₸', '9 500 ₸', 'fast']]
  const single = [['round-cup-fill', '#f04438', 'Стать VIP на 3 дня', 'Выше и заметнее всех', 'vip'], ['round-fire-fill', '#f04438', 'Отправить в горячие', 'На главной Kolesa.kz', 'hot'],
    ['round-extend-fill', 'var(--st-accent-default)', 'Продлить на неделю', '', 'renew']]
  return (
    <section className="tpl-ad__block">
      <H>Ускорить продажу</H>
      {packs.map(([icon, t, off, sub, old, price, id]) => (
        <div key={id} className="tpl-ad__pack">
          <div className="tpl-ad__pack-head"><Steppe.Icon name={icon} size={24} color={id === 'turbo' ? '#f04438' : 'var(--st-accent-default)'} /><b>{t}</b><span className="tpl-ad__off">{off}</span></div>
          <span className="tpl-ad__muted">{sub}</span>
          <div className="tpl-ad__pack-price"><s>{old}</s><Steppe.Button label={price} size="s" onClick={() => onBuy?.(id)} /></div>
        </div>
      ))}
      {single.map(([icon, color, t, sub, id]) => (
        <div key={id} className="tpl-ad__service"><Steppe.Icon name={icon} size={24} color={color} /><div><span>{t}</span>{sub && <small>{sub}</small>}</div><Steppe.Button label="500 ₸" size="s" onClick={() => onBuy?.(id)} /></div>
      ))}
    </section>
  )
}

/** _Футер — «Пожаловаться» и мета; Property 1 = Футер ЛК → cabinet (дата удаления вместо кнопки). */
export function AdFooter({ cabinet = false, id = '123456789', date = '12 сентября', views = '2 088', deleteDate = '19 августа 2025' }: { cabinet?: boolean; id?: string; date?: string; views?: string; deleteDate?: string }) {
  return (
    <section className="tpl-ad__block tpl-ad__footer">
      {!cabinet && <Steppe.Button label="Пожаловаться на объявление" priority="secondary-outline" icon="alert" fill />}
      <div className="tpl-ad__footer-meta tpl-ad__muted"><span>ID: {id}</span><span>{date}</span><span><Steppe.Icon name="eye" size={16} /> {views}</span></div>
      {cabinet && <div className="tpl-ad__muted tpl-ad__small">Будет удалено {deleteDate}</div>}
    </section>
  )
}

/** _Кнопки CTA. Тип: Частник → private, Resale → call, Дилер → dealer, Часное из ЛК → owner. */
export type AdCtaType = 'private' | 'call' | 'dealer' | 'owner'
export function AdCta({ type = 'private', onWrite, onCall, onEdit, onUnpublish }: { type?: AdCtaType; onWrite?: () => void; onCall?: () => void; onEdit?: () => void; onUnpublish?: () => void }) {
  return (
    <div className="st tpl-ad__cta">
      {type === 'owner' ? <>
        <Steppe.Button label="Редактировать" priority="secondary" fill onClick={onEdit} />
        <Steppe.Button label="Снять с продажи" priority="secondary" fill onClick={onUnpublish} />
      </> : <>
        {type !== 'call' && <Steppe.Button label={type === 'dealer' ? 'Заказать звонок' : 'Написать'} fill onClick={onWrite} />}
        <Steppe.Button label="Позвонить" color="green" fill onClick={onCall} />
      </>}
    </div>
  )
}

/** _Контакт — содержимое шторки контактов. type: seller (с предупреждением о предоплате) | dealer (адрес) | protected (номер защищён от спама). */
export type AdContactType = 'seller' | 'dealer' | 'protected'
export function AdContact({ type = 'seller', phones = ['+ 7 777 123 45 67', '+ 7 777 123 45 67'], onCall, onClose }: { type?: AdContactType; phones?: string[]; onCall?: () => void; onClose?: () => void }) {
  const title = type === 'dealer' ? 'Контакты дилера' : type === 'protected' ? 'Номер защищён от спама' : 'Контакты продавца'
  const list = type === 'seller' ? phones : phones.slice(0, 1)
  return (
    <div className="tpl-ad__contact">
      <div className="tpl-ad__contact-head">{type === 'protected' && <Steppe.Icon name="safety-fill" size={20} color="#19b526" />}<b>{title}</b>
        <button type="button" aria-label="Закрыть" onClick={onClose}><Steppe.Icon name="close" size={24} color="var(--st-fg-muted)" /></button></div>
      {type === 'seller' && <div className="tpl-ad__warn">Внимание! Покупая, никогда не отправляйте предоплату. Вы можете потерять свои деньги! <span className="tpl-ad__link">Подробнее</span></div>}
      {type === 'protected' && <p className="tpl-ad__small-p">Это временный номер, не сохраняйте его. Отправить СМС или написать в мессенджер не получится. Позвоните, или напишите продавцу в приложении Kolesa.kz</p>}
      {type === 'dealer' && <button type="button" className="tpl-ad__crow"><Steppe.Icon name="location-fill" size={24} color="var(--st-fg-muted)" /><div><span>г. Алматы, Халиуллина, 194</span><small>Ежедневно 9:00-20:00</small></div><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" /></button>}
      {list.map((p, i) => <button key={i} type="button" className="tpl-ad__crow" onClick={onCall}><Steppe.Icon name="call-fill" size={24} color="#19b526" /><span>{p}</span><Steppe.Icon name="chevron-right" size={20} color="var(--st-fg-muted)" /></button>)}
    </div>
  )
}

/** _Call — шторка контактов поверх экрана (затемнение + _Контакт). type: seller | dealer. */
export function AdCallSheet({ type = 'seller', phones, onCall, onClose }: { type?: AdContactType; phones?: string[]; onCall?: () => void; onClose?: () => void }) {
  return <div className="tpl-ad__backdrop"><div className="tpl-ad__sheet"><span className="tpl-ad__grip" /><AdContact type={type} phones={phones} onCall={onCall} onClose={onClose} /></div></div>
}

/** _для запчастей — «Подходит на авто». expanded → «Показать меньше». */
export function AdPartsFit({ expanded = false, items = [['Lexus LX 570', '2015 - н.в. 3 поколение [2-й рестайлинг] (J2), 2012 - 2015 3 поколение рестайлинг (J2), 2007 - 2012 3 поколение (J2)'], ['Lexus LX 600', '2015 - н.в. 4 поколение'],
  ['Mercedes-Benz S 63 AMG', '2015 - 2017 W222/C217/A217'], ['Mercedes-Benz S 63 AMG', '2015 - 2017 W222/C217/A217'], ['Mercedes-Benz S 63 AMG', '2015 - 2017 W222/C217/A217'], ['Mercedes-Benz S 63 AMG', '2015 - 2017 W222/C217/A217']] }:
  { expanded?: boolean; items?: [string, string][] }) {
  const [open, setOpen] = useState(expanded)
  return (
    <section className="tpl-ad__block">
      <H>Подходит на авто</H>
      <div className="tpl-ad__fit">{(open ? items : items.slice(0, 2)).map(([m, g], i) => <div key={i}><span>{m}</span><small>{g}</small></div>)}</div>
      <button type="button" className="tpl-ad__speclink" onClick={() => setOpen(!open)}>{open ? 'Показать меньше' : 'Показать больше'}<Steppe.Icon name={open ? 'chevron-up-small' : 'chevron-down-small'} size={20} color="var(--st-fg-muted)" /></button>
    </section>
  )
}
