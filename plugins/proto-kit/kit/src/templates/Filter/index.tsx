// Шаблон «Фильтр- легковые» — Templates 2.0 (y6jS12lk7TKj4gNIn0HyFx), страница «Фильтр (легковые/ресейл/мотоциклы)»,
// набор 25:66643 (ключ 17e9fdd857a2fefdc2d9bc950042d591b6cd56ab, id каталога filter/filtr-legkovye).
// Ось Figma: Property 1 = легковые | Авто от колеса | мотоциклы → проп variant: 'cars' | 'kolesa' | 'moto'.
// Собран на Steppe (NavigationBar, TableCell, SegmentedControl, InputRange, Chips, Button, Icon) — как в макете.
// Галочки, тумблеры, чипсы и сегменты работают (состояние внутри шаблона); onShow получает выбранное.
import { useState, type ReactNode } from 'react'
import * as Steppe from '../../steppe'
import { ScreenFrame } from '../shared'
import '../shared.css'
import './styles.css'
export * from './blocks'

export type FilterVariant = 'cars' | 'kolesa' | 'moto'

export interface FilterProps {
  variant?: FilterVariant
  /** Выбранная марка и модель (блок «Марка, модель, поколение»); null — пустой блок «Добавить» */
  brand?: { brand: string; model: string } | null
  region?: string
  count?: string
  onBack?: () => void
  onReset?: () => void
  onShow?: (state: Record<string, boolean | string | string[]>) => void
  onBrand?: () => void
  onRegion?: () => void
}

const Block = ({ children, title }: { children: ReactNode; title?: ReactNode }) => (
  <section className="tpl-filter__block">{title && <div className="tpl-filter__title">{title}</div>}{children}</section>
)

/** Шаблон экрана «Фильтр» Kolesa.kz (легковые / Авто от Kolesa.kz / мотоциклы), Steppe, 360 px. */
export function Filter({
  variant = 'cars', brand = { brand: 'Toyota', model: 'Land Cruiser Prado' }, region = 'Все регионы',
  count = '203 434', onBack, onReset, onShow, onBrand, onRegion,
}: FilterProps) {
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  const [condition, setCondition] = useState('Все')
  const [chips, setChips] = useState<Record<string, string[]>>({ moto: ['Все'] })
  const toggle = (k: string) => setChecks((c) => ({ ...c, [k]: !c[k] }))
  const cell = (k: string, title: ReactNode, right: 'checkbox' | 'toggle', subtitle?: ReactNode, extra?: { size?: 's' | 'l'; icon?: string }) => (
    <Steppe.TableCell key={k} title={title} subtitle={subtitle} size={extra?.size ?? (subtitle ? 'l' : 's')} icon={extra?.icon}
      right={right} checked={!!checks[k]} onClick={() => toggle(k)} bottomSeparator={false} />
  )
  const chipGroup = (k: string, items: string[], multiple = true) => (
    <Steppe.Chips items={items} scroll={false} multiple={multiple} value={chips[k] ?? []} onChange={(v) => setChips((c) => ({ ...c, [k]: v }))} />
  )
  const brandBlock = brand ? (
    <Block title="Марка, модель, поколение">
      <Steppe.TableCell title={brand.brand} subtitle={brand.model} size="l" right="reset" onClick={onBrand} bottomSeparator={false} />
      {variant === 'kolesa'
        ? <div className="tpl-filter__pad"><Steppe.Button label="Добавить марку" size="m" priority="secondary-outline" fill onClick={onBrand} /></div>
        : <Steppe.TableCell title="Поколение" right="primary-action" rightText="Добавить" bottomSeparator={false} />}
    </Block>
  ) : null
  const addBrand = <Block><Steppe.TableCell title="Марка, модель" right="action" rightText="Добавить" onClick={onBrand} bottomSeparator={false} /></Block>
  const range = (label: string) => <div className="tpl-filter__pad"><Steppe.InputRange label={label} from={{ placeholder: 'от' }} to={{ placeholder: 'до' }} /></div>
  const extended = <Steppe.TableCell title={<span className="tpl-filter__link">Показать расширенный фильтр</span>} right="arrow" bottomSeparator={false} />

  const top = (
    <Steppe.NavigationBar title="Фильтр" navigation="back" onNavigation={onBack} right={{ link: 'Сбросить', onClick: () => { setChecks({}); setChips({}); onReset?.() } }} />
  )
  const bottom = (
    <div className="st tpl-filter__sticky">
      {cell('subscribe', 'Подписаться на поиск', 'toggle', undefined, { icon: 'bell' })}
      <div className="tpl-filter__pad tpl-filter__show">
        <Steppe.Button label={`Показать ${count} объявления`} fill onClick={() => onShow?.({ ...checks, condition, ...chips })} />
      </div>
    </div>
  )

  return (
    <ScreenFrame className="st tpl-filter" top={top} bottom={bottom}>
      <div className="tpl-filter__list">
        {variant === 'cars' && <>
          <Block title="Состояние">
            <div className="tpl-filter__pad"><Steppe.SegmentedControl segments={['Все', 'Новые', 'С пробегом']} value={condition} onChange={setCondition} /></div>
            <Steppe.TableCell title={region} subtitle="Регион" subtitleTop size="l" right="arrow" onClick={onRegion} bottomSeparator={false} />
          </Block>
          {brandBlock}
          {addBrand}
          <Block>
            {range('Год выпуска')}
            {range('Цена, ₸')}
            {cell('credit', 'Доступны в кредит', 'toggle', 'Оформление за 30 минут')}
          </Block>
          <Block>{cell('belowAvg', <span className="tpl-filter__plus-row">Ниже средней цены <span className="tpl-filter__plus">PLUS</span></span>, 'checkbox')}</Block>
          <Block>
            {cell('history', 'История авто', 'checkbox', 'ДТП, утильсбор и юридическая чистота')}
            {extended}
          </Block>
          <Block>
            {cell('kolesa', <span className="tpl-filter__plus-row">Авто от Kolesa.kz <Steppe.Icon name="verified-fill" size={20} color="var(--st-accent-default)" /></span>, 'checkbox', 'Проверенные авто с гарантией')}
            <Steppe.TableCell title="Узнать подробнее" right="arrow" bottomSeparator={false} />
          </Block>
          <Block>
            {cell('private', 'Только от частных продавцов', 'checkbox')}
            <Steppe.TableCell title="Растаможен в РК" right="arrow" bottomSeparator={false} />
            {cell('photo', 'С фото', 'checkbox')}
          </Block>
        </>}

        {variant === 'kolesa' && <>
          <Block title="Город">{chipGroup('city', ['Алматы', 'Шымкент', 'Астана', 'Актобе'])}</Block>
          {brandBlock}
          {addBrand}
          <Block>{range('Год выпуска')}{range('Цена, ₸')}</Block>
          <Block>{range('Ежемесячный платеж, ₸')}{range('Первоначальный взнос, ₸')}</Block>
          <Block title="Коробка передач">
            {chipGroup('gearbox', ['Механика', 'Автомат', 'Вариатор'])}
            <div className="tpl-filter__title">Кузов</div>
            {chipGroup('body', ['Седан', 'Универсал', 'Хэтчбек', 'Внедорожник', 'Кроссовер', 'Лифтбек'])}
            {extended}
          </Block>
        </>}

        {variant === 'moto' && <>
          <Block title={<b className="tpl-filter__semibold">Мотоциклы</b>}>
            <Steppe.TableCell title={region} subtitle="Регион" subtitleTop size="l" right="arrow" onClick={onRegion} bottomSeparator={false} />
          </Block>
          {addBrand}
          <Block>
            <Steppe.TableCell title="Объём двигателя, см³" right="action" rightText="Добавить" bottomSeparator={false} />
            {range('Цена, ₸')}
            {cell('installment', 'Есть рассрочка или кредит', 'checkbox')}
            <div className="tpl-filter__title">Состояние</div>
            {chipGroup('moto', ['Все', 'Б/у', 'Новый'], false)}
            {range('Год выпуска')}
            <Steppe.TableCell title="Тип мотоцикла" right="arrow" bottomSeparator={false} />
            {extended}
          </Block>
        </>}
      </div>
    </ScreenFrame>
  )
}

export default Filter
