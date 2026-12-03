// Витрина шаблонов экранов (/#kit-templates): каждый шаблон во всех вариантах — сверять с Templates 2.0.
import type { ReactNode } from 'react'
import * as T from '.'

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame">{children}</div></figure>
)

export default function TemplatesShowcase() {
  return (
    <div className="tplsc">
      <p className="sc-note">Шаблоны экранов (Templates 2.0). Компоненты: <a href="#kit">#kit</a> · Steppe: <a href="#kit-steppe">#kit-steppe</a></p>
      <h2 className="sc-h">Главная · home/glavnaya</h2>
      <div className="tplsc__row">
        <Item title="State=Default"><T.Home /></Item>
        <Item title="Без Loan banner / MTZ promo / Price drop"><T.Home loanBanner={false} mtzPromo={false} priceDrop={false} /></Item>
        <Item title="State=Skeleton"><T.Home state="skeleton" /></Item>
        <Item title="State=Что-то пошло не так"><T.Home state="error" /></Item>
      </div>
      <h2 className="sc-h">Объявление_Легковые · ad/obyavlenie-legkovye</h2>
      <div className="tplsc__row">
        <Item title="Default"><T.Ad /></Item>
        <Item title="Backdrop call"><T.Ad backdropCall /></Item>
      </div>
      <h2 className="sc-h">Фильтр- легковые · filter/filtr-legkovye</h2>
      <div className="tplsc__row">
        <Item title="легковые"><T.Filter /></Item>
        <Item title="Авто от колеса"><T.Filter variant="kolesa" /></Item>
        <Item title="мотоциклы"><T.Filter variant="moto" brand={null} /></Item>
      </div>
    </div>
  )
}
