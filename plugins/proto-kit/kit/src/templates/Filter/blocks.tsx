// Блоки фильтра из «🏛 Templates 2.0», страница «Фильтр (легковые/ресейл/мотоциклы)» — сабкомпоненты экрана T.Filter.
// Каждый блок — белая секция на сером фоне фильтра (обёртка .tpl-filter). Состояние (галочки, тумблеры, раскрытие) — внутри блока.
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import './styles.css'

const Block = ({ children, title }: { children: ReactNode; title?: ReactNode }) => (
  <section className="st tpl-filter__block">{title && <div className="tpl-filter__title">{title}</div>}{children}</section>
)
const Range = ({ label }: { label: string }) => <div className="tpl-filter__pad"><Steppe.InputRange label={label} from={{ placeholder: 'от' }} to={{ placeholder: 'до' }} /></div>
const Field = ({ label }: { label: string }) => <div className="tpl-filter__pad"><Steppe.Input label={label} placeholder="" /></div>
function Check({ title, subtitle, right = 'checkbox', checked, onChange }: { title: ReactNode; subtitle?: ReactNode; right?: 'checkbox' | 'toggle'; checked?: boolean; onChange?: (v: boolean) => void }) {
  const [on, setOn] = useState(!!checked)
  return <Steppe.TableCell title={title} subtitle={subtitle} size={subtitle ? 'l' : 's'} right={right} checked={on} onClick={() => { setOn(!on); onChange?.(!on) }} bottomSeparator={false} />
}
const Arrow = ({ title, action }: { title: string; action?: string }) =>
  <Steppe.TableCell title={title} right={action ? 'primary-action' : 'arrow'} rightText={action} bottomSeparator={false} />
const Plus = ({ children }: { children: ReactNode }) => <span className="tpl-filter__plus-row">{children} <span className="tpl-filter__plus">PLUS</span></span>
function Chips({ items, multiple = true, value: v0 = [] }: { items: string[]; multiple?: boolean; value?: string[] }) {
  const [v, setV] = useState(v0)
  return <Steppe.Chips items={items} scroll={false} multiple={multiple} value={v} onChange={setV} />
}
function Toggle({ open: o0 = false, children }: { open?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(o0)
  return (
    <>
      {open && children}
      <button type="button" className="tpl-filter__more" onClick={() => setOpen(!open)}>
        {open ? 'Скрыть расширенные фильтры' : 'Показать расширенный фильтр'}<Steppe.Icon name={open ? 'chevron-up' : 'chevron-down'} size={20} />
      </button>
    </>
  )
}

/** _Состояние — сегменты «Все / Новые / С пробегом» и регион */
export function FilterCondition({ region = 'Все регионы', onRegion }: { region?: string; onRegion?: () => void }) {
  const [c, setC] = useState('Все')
  return (
    <Block title="Состояние">
      <div className="tpl-filter__pad"><Steppe.SegmentedControl segments={['Все', 'Новые', 'С пробегом']} value={c} onChange={setC} /></div>
      <Steppe.TableCell title={region} subtitle="Регион" subtitleTop size="l" right="arrow" onClick={onRegion} bottomSeparator={false} />
    </Block>
  )
}

/** _Марка/модель/поколение — Статус: empty («Марка, модель · Добавить») | brand (+ «Поколение · Добавить») | generation (выбрано поколение) */
export function FilterBrand({ status = 'brand', brand = 'Toyota', model = 'Land Cruiser Prado', generation = '2023 - н.в. J250', showGeneration = true, resaleButton = false, onAdd }: {
  status?: 'empty' | 'brand' | 'generation'; brand?: string; model?: string; generation?: string; showGeneration?: boolean; resaleButton?: boolean; onAdd?: () => void
}) {
  if (status === 'empty') return <Block><Steppe.TableCell title="Марка, модель" right="primary-action" rightText="Добавить" onClick={onAdd} bottomSeparator={false} /></Block>
  return (
    <Block title="Марка, модель, поколение">
      <Steppe.TableCell title={brand} subtitle={model} size="l" right="reset" bottomSeparator={false} />
      {resaleButton ? <div className="tpl-filter__pad"><Steppe.Button label="Добавить марку" size="m" priority="secondary-outline" fill onClick={onAdd} /></div>
        : showGeneration && (status === 'generation'
          ? <Steppe.TableCell title={generation} right="reset" bottomSeparator={false} />
          : <Steppe.TableCell title="Поколение" right="primary-action" rightText="Добавить" onClick={onAdd} bottomSeparator={false} />)}
    </Block>
  )
}

/** _Чипсы — быстрые суммы «на 150 тыс ₸ / на 400 тыс ₸ / на 1 млн ₸» (Skeleton — серые заглушки) */
export function FilterPriceChips({ skeleton, value }: { skeleton?: boolean; value?: string[] }) {
  if (skeleton) return <div className="tpl-filter__pad tpl-filter__chips-sk"><span /><span /><span /></div>
  return <div className="tpl-filter__pad"><Chips items={['на 150 тыс ₸', 'на 400 тыс ₸', 'на 1 млн ₸']} multiple={false} value={value} /></div>
}

/** _Ежемесячный / первоначальный — два диапазона */
export function FilterMonthlyDown() {
  return <><Range label="Ежемесячный платеж, ₸" /><Range label="Первоначальный взнос, ₸" /></>
}

/** _доступны в кредит — тумблер; selected раскрывает «Ежемесячный / первоначальный» */
export function FilterCredit({ selected: s0 = false }: { selected?: boolean }) {
  const [on, setOn] = useState(s0)
  return (
    <>
      <Steppe.TableCell title="Доступны в кредит" subtitle="Оформление за 30 минут" size="l" right="toggle" checked={on} onClick={() => setOn(!on)} bottomSeparator={false} />
      {on && <FilterMonthlyDown />}
    </>
  )
}

/** _Год/цена/кредит — год, цена и «Доступны в кредит» */
export function FilterYearPrice({ credit = false }: { credit?: boolean }) {
  return <Block><Range label="Год выпуска" /><Range label="Цена, ₸" /><FilterCredit selected={credit} /></Block>
}

/** _Ниже средней цены / частные продавцы — статус: default | selected (с чипсами сумм) | private («Только от частных продавцов») */
export function FilterBelowAvg({ status = 'default' }: { status?: 'default' | 'selected' | 'private' }) {
  const [on, setOn] = useState(status === 'selected')
  if (status === 'private') return <Block><Check title={<Plus>Только от частных продавцов</Plus>} /></Block>
  return (
    <Block>
      <Steppe.TableCell title={<Plus>Ниже средней цены</Plus>} right="checkbox" checked={on} onClick={() => setOn(!on)} bottomSeparator={false} />
      {on && <FilterPriceChips value={['на 400 тыс ₸']} />}
    </Block>
  )
}

/** _История авто / расширенные — «История авто» и раскрывающийся расширенный фильтр легковых (Default | open) */
export function FilterHistory({ open = false }: { open?: boolean }) {
  return (
    <Block>
      <Check title="История авто" subtitle="ДТП, утильсбор и юридическая чистота" />
      <Toggle open={open}>
        <Arrow title="Коробка передач" /><Arrow title="Кузов" /><Arrow title="В наличии" /><Arrow title="Тип топлива" />
        <Arrow title="Объём двигателя" action="Указать" /><Arrow title="Руль" /><Arrow title="Привод" /><Arrow title="Цвет" />
        <Check title="Металлик" /><Arrow title="Аварийная / не на ходу" /><Check title="От дилеров" />
        <Field label="Пробег не более, км" /><Field label="Текст объявления" />
      </Toggle>
    </Block>
  )
}

/** _Расширенные фильтры_Ресейл (Скрыть | Показать) */
export function FilterExtendedResale({ open = false }: { open?: boolean }) {
  return (
    <Block>
      <Toggle open={open}>
        <Arrow title="Объём двигателя" action="Указать" />
        <div className="tpl-filter__pad"><Chips items={['Передний', 'Полный']} /></div>
        <Arrow title="Цвет" /><Check title="Металлик" /><Range label="Пробег, км" />
      </Toggle>
    </Block>
  )
}

/** _Расширенные фильтры_мотоциклы (скрыть | Показать) */
export function FilterExtendedMoto({ open = false }: { open?: boolean }) {
  return (
    <Block>
      <Toggle open={open}>
        <div className="tpl-filter__title">Тип топлива</div><div className="tpl-filter__pad"><Chips items={['Все', 'Бензин', 'Электро']} multiple={false} value={['Все']} /></div>
        <div className="tpl-filter__title">Наличие</div><div className="tpl-filter__pad"><Chips items={['Все', 'Бензин', 'Электро']} multiple={false} value={['Все']} /></div>
        <Check title="С фото" /><Check title="Есть доставка" /><Check title="Аварийный" /><Field label="Текст объявления" />
      </Toggle>
    </Block>
  )
}

/** _Авто от Kolesa.kz — галочка «Проверенные авто с гарантией» и «Узнать подробнее» */
export function FilterKolesaAuto() {
  return (
    <Block>
      <Check title={<span className="tpl-filter__plus-row">Авто от Kolesa.kz <Steppe.Icon name="verified-fill" size={20} color="var(--st-accent-default)" /></span>} subtitle="Проверенные авто с гарантией" />
      <Steppe.TableCell title="Узнать подробнее" right="arrow" bottomSeparator={false} />
    </Block>
  )
}

/** _Частники/ Растоможка — «Только от частных продавцов», «Растаможен в РК», «С фото» */
export function FilterPrivate() {
  return <Block><Check title="Только от частных продавцов" /><Arrow title="Растаможен в РК" /><Check title="С фото" /></Block>
}

/** _Чипсы-ресейл — Город | Коробка / кузов */
export function FilterResaleChips({ type = 'city' }: { type?: 'city' | 'gearbox-body' }) {
  if (type === 'city') return <Block title="Город"><div className="tpl-filter__pad"><Chips items={['Алматы', 'Шымкент', 'Астана', 'Актобе']} /></div></Block>
  return (
    <Block title="Коробка передач">
      <div className="tpl-filter__pad"><Chips items={['Механика', 'Автомат', 'Вариатор']} /></div>
      <div className="tpl-filter__title">Кузов</div>
      <div className="tpl-filter__pad"><Chips items={['Седан', 'Универсал', 'Хэтчбек', 'Внедорожник', 'Кроссовер', 'Лифтбек']} /></div>
    </Block>
  )
}

/** _Мотоциклы — заголовок раздела и регион */
export function FilterMotoHeader({ region = 'Все регионы' }: { region?: string }) {
  return <Block title={<b className="tpl-filter__semibold">Мотоциклы</b>}><Steppe.TableCell title={region} subtitle="Регион" subtitleTop size="l" right="arrow" bottomSeparator={false} /></Block>
}

/** _Блок — блок мотоциклов: объём, цена, рассрочка, состояние, год, тип */
export function FilterMotoBlock() {
  return (
    <Block>
      <Arrow title="Объём двигателя, см³" action="Добавить" /><Range label="Цена, ₸" /><Check title="Есть рассрочка или кредит" />
      <div className="tpl-filter__title">Состояние</div><div className="tpl-filter__pad"><Chips items={['Все', 'Б/у', 'Новый']} multiple={false} value={['Все']} /></div>
      <Range label="Год выпуска" /><Arrow title="Тип мотоцикла" />
    </Block>
  )
}

/** _Separator — серый разделитель 8 px между блоками */
export const FilterSeparator = () => <div className="tpl-filter__sep" />

/** _Sticked — низ фильтра: «Подписаться на поиск» и «Показать N объявлений» */
export function FilterSticky({ count = '203 434', onShow }: { count?: string; onShow?: () => void }) {
  return (
    <div className="st tpl-filter__sticky">
      <Check title="Подписаться на поиск" right="toggle" />
      <div className="tpl-filter__pad tpl-filter__show"><Steppe.Button label={`Показать ${count} объявления`} fill onClick={onShow} /></div>
    </div>
  )
}
