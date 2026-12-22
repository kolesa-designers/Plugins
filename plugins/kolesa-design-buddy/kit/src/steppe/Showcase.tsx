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

function FormsDemo() {
  const [radio, setRadio] = useState('Любой')
  const [radio2, setRadio2] = useState('Новый')
  const [on, setOn] = useState(true)
  return (
    <>
      <Section id="st-checkbox" title="Checkbox · TextCheckbox">
        <Row>
          <Steppe.Checkbox /><Steppe.Checkbox defaultChecked /><Steppe.Checkbox checked="indeterminate" />
          <Steppe.Checkbox disabled /><Steppe.Checkbox checked disabled /><Steppe.Checkbox checked="indeterminate" disabled />
        </Row>
        <Row>
          <Steppe.Checkbox label="С фото" defaultChecked /><Steppe.Checkbox label="Только новые" />
          <Steppe.Checkbox label="Text size S" textSize="s" defaultChecked /><Steppe.Checkbox label="Disabled" disabled />
        </Row>
      </Section>
      <Section id="st-radio" title="Radio button">
        <Row>
          <Steppe.RadioGroup options={['Любой', 'Новый', 'С пробегом']} value={radio} onChange={setRadio} />
          <Steppe.RadioGroup options={['Любой', 'Новый', 'С пробегом']} value={radio2} onChange={setRadio2} checkmark />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Steppe.Radio label="Disabled" disabled /><Steppe.Radio label="Disabled" selected disabled /><Steppe.Radio label="Disabled" selected checkmark disabled />
          </div>
        </Row>
      </Section>
      <Section id="st-toggle" title="Toggle">
        <Row>
          <Steppe.Toggle selected={on} onChange={setOn} /><Steppe.Toggle /><Steppe.Toggle disabled /><Steppe.Toggle selected disabled />
        </Row>
      </Section>
      <Section id="st-input" title="Input">
        <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
          <Steppe.Input label="Марка" leftIcon="search" placeholder="Поиск" supportingText="Supporting text" />
          <Steppe.Input label="Цена" required defaultValue="12 000 000" supportingText="Нажми, чтобы увидеть Reset button" />
          <Steppe.Input label="VIN" defaultValue="JTDKB20U" error="Неверный VIN" />
          <Steppe.Input label="Город" placeholder="Недоступно" disabled supportingText="Supporting text" />
          <Steppe.Input type="textarea" label="Описание" placeholder="Расскажите об автомобиле" counter="12/300" supportingText="Supporting text" />
          <Steppe.InputRange label="Год выпуска" from={{ defaultValue: '2015' }} to={{ placeholder: 'до' }} supportingText="Supporting text" />
        </div>
      </Section>
      <Section id="st-buttons-extra" title="Reset button · Round button · Button container">
        <Row>
          <Steppe.ResetButton /><Steppe.ResetButton disabled />
          <div style={{ background: '#f0f2f5', padding: 8, borderRadius: 12, display: 'flex', gap: 8 }}>
            <Steppe.RoundButton /><Steppe.RoundButton color="black" /><Steppe.RoundButton icon="share-android-fill" />
          </div>
        </Row>
        <div style={{ maxWidth: 360, border: '1px dashed #d5d9e3' }}>
          <Steppe.ButtonContainer primary="Применить" secondary="Сбросить" />
          <Steppe.ButtonContainer layout="vertical" primary="Позвонить" secondary="Написать" />
          <Steppe.ButtonContainer primary="Показать 2 450 объявлений" />
        </div>
      </Section>
    </>
  )
}

function FeedbackDemo() {
  return (
    <>
      <Section id="st-badge" title="Badge">
        <Row>
          <Steppe.Badge /><Steppe.Badge text={1} /><Steppe.Badge text={12} /><Steppe.Badge text={3} color="white" />
          <span style={{ position: 'relative', display: 'inline-flex' }}><Steppe.Icon name="message" /><span style={{ position: 'absolute', top: -4, right: -6 }}><Steppe.Badge text={3} stroke /></span></span>
          <span style={{ position: 'relative', display: 'inline-flex' }}><Steppe.Icon name="bell" /><span style={{ position: 'absolute', top: 0, right: 0 }}><Steppe.Badge stroke /></span></span>
        </Row>
      </Section>
      <Section id="st-banner" title="Banner">
        <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
          <Steppe.Banner type="info" title="Проверьте объявление" description="Модерация займёт до 30 минут" onClose={() => {}} primary="Button" secondary="Button" />
          <Steppe.Banner type="success" title="Оплата прошла" description="Услуга подключена" />
          <Steppe.Banner type="error" title="Не удалось загрузить фото" link="Повторить" />
          <Steppe.Banner type="warning" description="Объявление скоро будет снято с публикации" onClose={() => {}} />
          <Steppe.Banner type="neutral" title="Ожидает проверки" description="Мы сообщим о результате" primary="Понятно" />
        </div>
      </Section>
      <Section id="st-toast" title="Toast">
        <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
          <Steppe.Toast text="Добавлено в избранное" action="Действие" />
          <Steppe.Toast type="success" text="Объявление опубликовано" />
          <Steppe.Toast type="error" text="Нет соединения" subtitle="Проверьте интернет" action="Повторить" />
          <Steppe.Toast type="timer" seconds={5} text="Объявление удалено" action="Отменить" />
        </div>
      </Section>
      <Section id="st-tooltip" title="Tooltip">
        <Row>
          <Steppe.Tooltip text="Tooltip description" />
          <Steppe.Tooltip color="black" position="top-center" text="Tooltip description" />
          <Steppe.Tooltip color="white" position="bottom-right" title="Tooltip title" text="Tooltip description" onClose={() => {}} />
          <Steppe.Tooltip color="black" position="center-left" text="Слева" />
        </Row>
      </Section>
      <Section id="st-dialog" title="Dialog · Backdrop">
        <Row>
          <Steppe.Dialog headline="Удалить объявление?" description="Его нельзя будет восстановить, а платные услуги сгорят." buttons={['Отмена', 'Удалить']} />
          <Steppe.Dialog description="Без заголовка, одна кнопка." buttons={['Понятно']} />
          <Steppe.Dialog headline="Заголовок" description="Кнопки друг под другом." buttons={['Длинное действие', 'Отмена']} stacked />
        </Row>
        <div style={{ position: 'relative', height: 260, maxWidth: 360, borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
          <Steppe.Dialog backdrop headline="Выйти?" description="Несохранённые изменения пропадут." buttons={['Отмена', 'Выйти']} />
        </div>
      </Section>
      <Section id="st-progress" title="Loading · Skeleton">
        <Row><Steppe.Loading size="2xs" /><Steppe.Loading size="xs" /><Steppe.Loading size="s" /><Steppe.Loading size="m" /></Row>
        <div style={{ display: 'grid', gap: 8, maxWidth: 260 }}>
          <Steppe.Skeleton height={71} /><Steppe.Skeleton width="70%" /><Steppe.Skeleton width="40%" />
        </div>
      </Section>
    </>
  )
}

function NavDemo() {
  const [tab, setTab] = useState('Все')
  const [seg, setSeg] = useState('Продажа')
  return (
    <>
      <Section id="st-tab" title="Tab" pad={false}>
        <div style={{ padding: '16px 0', display: 'grid', gap: 12 }}>
          <Steppe.TabGroup tabs={['Все', { label: 'На сайте', icon: 'like-fill', counter: 1 }, 'Архив', 'Черновики']} value={tab} onChange={setTab} />
        </div>
      </Section>
      <Section id="st-segmented" title="Segmented control">
        <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
          <Steppe.SegmentedControl segments={['Продажа', 'Аренда']} value={seg} onChange={setSeg} />
          <Steppe.SegmentedControl segments={['Любой', 'Новый', 'С пробегом']} value="Новый" />
          <Steppe.SegmentedControl segments={['1', '2', '3', '4', { label: '5+', counter: 2 }]} value="1" />
        </div>
      </Section>
      <Section id="st-steps" title="Steps">
        <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
          <Steppe.HorizontalSteps total={4} current={1} />
          <Steppe.HorizontalSteps total={8} current={5} />
          <Steppe.VerticalSteps steps={[
            { type: 'done', title: 'Заявка', subtitle: '24 февраля' },
            { type: 'processing', title: 'Оценка авто', subtitle: 'Оценка пройдёт в течение 2-х часов', action: 'Подробнее' },
            { type: 'active', title: 'Подписание договора', subtitle: 'Нужно приехать в салон' },
            { type: 'error', title: 'Оплата', subtitle: 'Платёж отклонён', action: 'Повторить' },
            { type: 'disabled', title: 'Получение денег' },
          ]} />
        </div>
      </Section>
      <Section id="st-sheet" title="Bottom sheet">
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ width: 360, background: '#d5d9e3', paddingTop: 24 }}>
            <Steppe.BottomSheet title="Сортировка" left={{ icon: 'sort' }} right="reset" primary="Применить">
              <Steppe.TableCell title="Сначала новые" right="check" checked />
              <Steppe.TableCell title="Сначала дешёвые" />
              <Steppe.TableCell title="Сначала дорогие" />
            </Steppe.BottomSheet>
          </div>
          <div style={{ position: 'relative', width: 360, height: 420, background: '#fff', overflow: 'hidden' }}>
            <Steppe.BottomSheet overlay title="Удалить объявление?" right="close" text="Объявление будет перемещено в архив. Его можно восстановить в течение 30 дней." primary="Удалить" secondary="Отмена" secondaryPriority="tertiary" />
          </div>
        </div>
      </Section>
      <Section id="st-image-logo" title="Image · Project logo">
        <Row>
          <Steppe.Image size={40} shape="rounded" /><Steppe.Image size={40} /><Steppe.Image size={40} shape="square" />
          <Steppe.Image size={32} shape="rounded" /><Steppe.Image size={32} />
        </Row>
        <div style={{ display: 'grid', gap: 12 }}>
          {(['kolesa', 'krisha', 'avtoelon', 'kolesa-group'] as const).map((p) => (
            <div key={p} className="sc-row" style={{ gap: 12 }}>
              <Steppe.ProjectLogo project={p} />
              <span style={{ background: p === 'krisha' ? '#ffdc4f' : '#1a7beb', padding: 8, borderRadius: 8 }}><Steppe.ProjectLogo project={p} background={p === 'krisha' ? 'yellow' : 'blue'} /></span>
              <span style={{ background: '#1d2129', padding: 8, borderRadius: 8 }}><Steppe.ProjectLogo project={p} background="dark" size="small" /></span>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}

export default function SteppeShowcase({ web = false }: { web?: boolean }) {
  const [tab, setTab] = useState<Steppe.SteppeTab>('main')
  const [toggle, setToggle] = useState(true)
  return (
    <div className={`sc st${web ? ' st-web' : ''}`}>
      {web
        ? <p className="sc-note">Легаси-ДС <b>Steppe — веб</b> (Open Sans, наведение и фокус). Android — <a href="#kit-steppe">#kit-steppe</a></p>
        : <p className="sc-note">Легаси-ДС <b>Steppe</b> (Android). Веб — <a href="#kit-steppe-web">#kit-steppe-web</a>, новая ДС — <a href="#kit">#kit</a></p>}
      {web && (
        <Section title="Веб · Button 2xl, Chips M / S, Hover и Focus (наведи или нажми Tab)">
          <Row><Steppe.Button size="2xl" label="Button text" /><Steppe.Button label="Secondary" priority="secondary" /><Steppe.Button label="Outline" priority="secondary-outline" /><Steppe.Button label="Tertiary" priority="tertiary" /></Row>
          <Row><Steppe.Button label="Yellow" color="yellow" /><Steppe.Button label="Green" color="green" /><Steppe.Button label="Kaspi" color="red-kaspi" /></Row>
          <Row><Steppe.Chip label="Chip M" /><Steppe.Chip label="Chip M" selected /><Steppe.Chip label="Chip S" size="s" /><Steppe.Chip label="Chip S" size="s" selected /><Steppe.Chip label="Disabled" disabled /></Row>
        </Section>
      )}
      {web && <WebFormsSection />}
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
      <Section title="Card: саб-компоненты (_Main info, _Parameters, _Labels, _Down payment, _Icons, _Bottom content, _Buttons)">
        <div className="sc-col0" style={{ gap: 12 }}>
          <Steppe.CardMainInfo title="Toyota Camry, 2021" price="12 000 000 ₸" priceDown monthly={{ amount: '453 303 ₸', term: 'x60' }} />
          <Steppe.CardParameters params="2 л • Бензин • Автомат • 68 322 км • Передний привод" onOrder />
          <Steppe.CardParameters params="2 л • Бензин • Автомат • 68 322 км • Передний привод" oneLine />
          <Steppe.CardLabels labels={[{ text: 'Новая', kind: 'new' }, { text: 'От дилера' }, { text: 'Проверенный дилер' }, { text: 'История авто', kind: 'history' }]} />
          <Steppe.CardLabels background="gray" labels={[{ text: 'От дилера' }, { text: 'История авто', kind: 'history' }]} />
          <div className="sc-row"><Steppe.CardDownPayment /><Steppe.CardDownPayment background="gray" /><Steppe.CardIcons /><Steppe.CardIcons services={['up']} /></div>
          <Steppe.CardBottom date="15 минут назад" views="1 095" likes={4} />
          <Steppe.CardButtons />
        </div>
      </Section>
      <Section title="Bottom app bar + Status bar" pad={false}>
        <div className="sc-col0">
          <Steppe.BottomAppBar selected={tab} onSelect={setTab} badges={{ messages: 3, profile: 'dot' }} />
          <Steppe.BottomAppBar product="krisha" selected="favorites" />
          <div style={{ background: '#1d2129' }}><Steppe.StatusBar mode="dark" /></div>
        </div>
      </Section>
      <FormsDemo />
      <FeedbackDemo />
      <NavDemo />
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

const CITIES = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе', 'Тараз', 'Павлодар', 'Усть-Каменогорск']
const MARKS = [
  { value: 'toyota', label: 'Toyota', subtitle: '12 450 объявлений' },
  { value: 'hyundai', label: 'Hyundai', subtitle: '8 120 объявлений' },
  { value: 'kia', label: 'Kia', subtitle: '5 300 объявлений' },
  { value: 'lexus', label: 'Lexus', subtitle: '2 010 объявлений' },
]

function WebFormsSection() {
  return (
    <>
      <Section title="Веб · Select (нажми на поле)">
        <div className="sc-col" style={{ maxWidth: 360, gap: 16 }}>
          <Steppe.Select label="Город" placeholder="Выберите город" options={CITIES} supportingText="Supporting text" />
          <Steppe.Select label="Город" required options={CITIES} defaultValue="Алматы" searchable supportingText="Можно искать по названию" />
          <Steppe.Select label="Марка" multiple options={MARKS} defaultValue={['toyota', 'kia']} supportingText="Compact: через запятую" />
          <Steppe.Select label="Марка" multiple compact={false} searchable options={MARKS} defaultValue={['toyota', 'kia', 'lexus']} supportingText="Чипсами" />
          <Steppe.Select label="Город" options={CITIES} error="Выберите город" />
          <Steppe.Select label="Город" options={CITIES} defaultValue="Астана" disabled supportingText="Disabled" />
        </div>
      </Section>
      <Section title="Веб · Dropdown: строки, мультиселект, загрузка, пусто">
        <div className="sc-col" style={{ maxWidth: 360, gap: 16 }}>
          <Steppe.Dropdown options={CITIES.slice(0, 3)} />
          <Steppe.Dropdown options={MARKS.slice(0, 3)} multiple selected={['kia']} />
          <Steppe.Dropdown options={[]} loading />
          <Steppe.Dropdown options={[]} />
        </div>
      </Section>
      <Section title="Веб · Search с подсказками и кнопкой (нажми на поле)">
        <div className="sc-col" style={{ maxWidth: 480, gap: 16, paddingBottom: 260 }}>
          <Steppe.SearchField placeholder="Марка, модель" buttonText="Найти"
            recent={['Toyota Camry 70', 'Hyundai Tucson']} recommend={['Kia Sportage', 'Lexus RX']} />
          <Steppe.SearchField placeholder="Поиск" defaultValue="Toyota" />
        </div>
      </Section>
    </>
  )
}
