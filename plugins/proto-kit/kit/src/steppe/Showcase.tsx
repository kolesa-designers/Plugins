// Витрина библиотеки Steppe: /#kit-steppe. Сверять с «Steppe UI – Android library».
import { useState, type ReactNode } from 'react'
import * as Steppe from '.'

function Section({ id, title, children, pad = true }: { id?: string; title: string; children: ReactNode; pad?: boolean }) {
  return (
    <section id={id} className="sc-section">
      <h2 className="sc-h">{title}</h2>
      <div className={pad ? 'sc-body' : ''}>{children}</div>
    </section>
  )
}
const Row = ({ children }: { children: ReactNode }) => <div className="sc-row">{children}</div>
const typeStyles = ['h1', 'h2', 'h3', 'subtitle', 'headline', 'body-1', 'body-1-lh22', 'body-2', 'body-2-lh22', 'caption', 'caption-lh18', 'caption-2']
const shadowColors = ['black', 'blue', 'yellow', 'red', 'orange', 'green']
const shadowSteps = ['4-10', '4-30', '10-10', '10-30', '10-60', '30-30', '30-60']
const shadowExists = (c: string, st: string) => c === 'black' ? true : !st.endsWith('-10')
const tanbaTotal = Object.values(Steppe.tanbaGroups).reduce((a, g) => a + g.length, 0)
const types: Steppe.SteppeLabelType[] = ['accent', 'success', 'error', 'warning', 'alt-accent', 'neutral']

export default function SteppeShowcase() {
  const [tab, setTab] = useState<Steppe.SteppeTab>('main')
  const [toggle, setToggle] = useState(true)
  return (
    <div className="sc st">
      <p className="sc-note">Легаси-ДС <b>Steppe</b> (Android). Новая ДС — <a href="#kit">#kit</a></p>
      <Section title="Navigation bar" pad={false}>
        <div className="sc-col0">
          <Steppe.NavigationBar title="Title" right={[{ icon: 'settings' }, { icon: 'share-android-fill' }, { icon: 'menu-point-vertical' }]} />
          <Steppe.NavigationBar title="Toyota Camry" subtitle="2 450 объявлений" right="filter-sort" statusBar={false} />
          <Steppe.NavigationBar title="Фильтры" navigation="close" right={{ link: 'Сбросить' }} statusBar={false} />
          <Steppe.NavigationBar logo="kolesa" navigation="none" right={[{ icon: 'like' }]} search statusBar={false} />
        </div>
      </Section>
      <Section title="Button">
        {(['xl', 'l', 'm', 's'] as const).map((s) => (
          <Row key={s}><Steppe.Button size={s} label="Button text" /><Steppe.Button size={s} icon="like" /></Row>
        ))}
        <Steppe.Button size="xl" label="Button text" subText="Button subtext" fill />
        <Steppe.Button label="Смотреть объявления" priority="secondary" fill />
        <Steppe.Button label="Secondary-outline" priority="secondary-outline" fill />
        <Row>
          <Steppe.Button label="Tertiary" priority="tertiary" />
          <Steppe.Button label="С иконкой" icon="like" />
        </Row>
        <Row>
          <Steppe.Button label="Yellow" color="yellow" />
          <Steppe.Button label="Green" color="green" />
          <Steppe.Button label="Kaspi" color="red-kaspi" />
        </Row>
        <Row>
          <Steppe.Button label="Disabled" disabled />
          <Steppe.Button label="Loading" loading />
          <Steppe.Button label="Green 2" color="green" priority="secondary" />
        </Row>
        <div className="sc-dark">
          <Steppe.Button label="White" color="white" />
          <Steppe.Button label="Outline" color="white" priority="secondary-outline" />
          <Steppe.Button label="Tertiary" color="white" priority="tertiary" />
        </div>
      </Section>
      <Section title="Label">
        <Row>{types.map((t) => <Steppe.Label key={t} label="Label" type={t} />)}</Row>
        <Row>{types.map((t) => <Steppe.Label key={t} label="Label" type={t} priority="secondary" />)}</Row>
        <Row>
          <Steppe.Label label="В кредит" icon="like-fill" />
          <Steppe.Label label="Новая" size="2xs" type="success" priority="secondary" />
          <Steppe.Label label="Срочно" size="2xs" type="error" />
        </Row>
      </Section>
      <Section title="Chips" pad={false}>
        <div className="sc-col0">
          <Steppe.Chips items={['Все', 'Седан', 'Кроссовер', 'Хэтчбек', 'Минивэн']} defaultValue={['Седан']} />
          <div className="sc-row" style={{ padding: '0 16px' }}>
            <Steppe.Chip label="Алматы" selected rightIcon />
            <Steppe.Chip label="С фото" leftIcon="like" />
          </div>
        </div>
      </Section>
      <Section title="Search field" pad={false}>
        <div className="sc-col0">
          <Steppe.SearchField />
          <Steppe.SearchField defaultValue="Toyota Camry" />
        </div>
      </Section>
      <Section title="Table cell" pad={false}>
        <Steppe.TableCell title="Title" />
        <Steppe.TableCell title="Title" subtitle="Subtitle" icon="add-circle-fill" right="arrow" />
        <Steppe.TableCell title="Город" right="text" rightText="Алматы" />
        <Steppe.TableCell title="Марка" right="action" rightText="Toyota" />
        <Steppe.TableCell title="Год выпуска" right="primary-action" rightText="Выбрать" />
        <Steppe.TableCell title="Только с фото" right="toggle" checked={toggle} onClick={() => setToggle(!toggle)} />
        <Steppe.TableCell title="Растаможен" right="checkbox" checked />
        <Steppe.TableCell title="Новые" right="radio" checked />
        <Steppe.TableCell title="Седан" right="check" />
        <Steppe.TableCell title="Пробег" subtitle="Обязательное поле" subtitleTop right="error" rightText="Ошибка" />
        <Steppe.TableCell title="Сообщения" image="" imageSize="big" right="badge-arrow" />
      </Section>
      <Section title="Card (Templates 2.0)" pad={false}>
        <div className="sc-col0" style={{ background: 'var(--st-neutral-container-default)', padding: '8px 0' }}>
          <Steppe.Card title="Toyota Camry, 2021" price="12 000 000 ₸" priceDown monthly={{ amount: '453 303 ₸', term: 'x60' }}
            photoCount={88} params="2 л • Бензин • Автомат • 68 322 км • Передний привод" city="Усть-Каменогорск"
            labels={[{ text: 'Новая', kind: 'new' }, { text: 'От дилера' }, { text: 'Проверенный дилер' }, { text: 'История авто', kind: 'history' }]}
            date="15 минут назад" views="1 095" likes={4} />
          <Steppe.Card type="gold" title="Toyota Camry, 2021" price="12 000 000 ₸" monthly={{ amount: '453 303 ₸', term: 'x60' }}
            params="2 л • Бензин • Автомат • 68 322 км" city="Усть-Каменогорск" date="15 минут назад" views="1 095" likes={4} />
          <Steppe.Card type="vip" title="Toyota Camry, 2021" price="12 000 000 ₸" monthly={{ amount: '453 303 ₸', term: 'x60' }}
            params="2 л • Бензин • Автомат • 68 322 км" city="Усть-Каменогорск" labels={[{ text: 'Новая', kind: 'new' }]}
            date="15 минут назад" views="1 095" likes={4} />
          <Steppe.Card skeleton title="" price="" />
          <div className="sc-row" style={{ padding: '0 16px', alignItems: 'flex-start' }}>
            <Steppe.ColumnCard title="Toyota Corolla, 2007" price="4 850 000 ₸" monthly={{ amount: '134 011 ₸', term: 'x60' }} description="1.6 л, бензин, автомат, 240 000 км" city="Алматы" />
            <Steppe.ColumnCard subtype="inverse" title="Toyota Corolla, 2007" price="4 850 000 ₸" monthly={{ amount: '134 011 ₸', term: 'x60' }} description="1.6 л, бензин, автомат, 240 000 км" city="Алматы" />
          </div>
        </div>
      </Section>
      <Section title="Bottom app bar + Status bar" pad={false}>
        <div className="sc-col0">
          <Steppe.BottomAppBar selected={tab} onSelect={setTab} badges={{ messages: 3, profile: 'dot' }} />
          <Steppe.BottomAppBar product="krisha" selected="favorites" />
          <div style={{ background: '#1d2129' }}><Steppe.StatusBar mode="dark" /></div>
        </div>
      </Section>
      <Section id="st-typography" title="Typography · 24 стиля (Roboto)">
        <div style={{ display: 'grid', gap: 8 }}>
          {typeStyles.map((t) => (
            <div key={t} className="sc-row" style={{ alignItems: 'baseline', gap: 24 }}>
              <span style={{ width: 120, font: '11px/14px system-ui', color: '#808a9c' }}>{t}</span>
              <span className={`st-text-${t}-semibold`}>Semibold Объявление</span>
              <span className={`st-text-${t}-regular`}>Regular Объявление</span>
            </div>
          ))}
        </div>
      </Section>
      <Section id="st-shadows" title="Shadows · 32 effect styles">
        <div style={{ display: 'grid', gap: 16 }}>
          {shadowColors.map((c) => (
            <div key={c} className="sc-row" style={{ gap: 16 }}>
              {shadowSteps.filter((st) => shadowExists(c, st)).map((st) => (
                <div key={st} style={{ width: 84, height: 56, borderRadius: 12, background: '#fff', boxShadow: `var(--st-shadow-${c}-${st})`,
                  display: 'grid', placeItems: 'center', font: '10px/12px system-ui', color: '#808a9c', textAlign: 'center' }}>{c}<br />{st.replace('-', 'px · ')}%</div>
              ))}
            </div>
          ))}
        </div>
      </Section>
      <Section id="st-icons" title={`Icons · Tanba (${tanbaTotal})`}>
        {Object.entries(Steppe.tanbaGroups).map(([g, names]) => (
          <div key={g} className="sc-icons">
            <div className="sc-icons__g">{g} · {names.length}</div>
            <div className="sc-icons__grid">
              {names.map((n) => (
                <div key={n} className="sc-icons__i" title={n} style={{ color: '#242933' }}><Steppe.Icon name={n} /><span>{n}</span></div>
              ))}
            </div>
          </div>
        ))}
      </Section>
    </div>
  )
}
