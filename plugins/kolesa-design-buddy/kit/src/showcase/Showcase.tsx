// Витрина кита: все пилотные компоненты и их основные варианты.
// Открывается по адресу /#kit — удобно сверять с Figma.
import { useState, type ReactNode } from 'react'
import { Badge, Button, ButtonBar, Cell, CellImage, ChipGroup, Chip, ChipSelect, Input, NavBar, ProductCard, TabBar, type BadgeColor,
  Checkbox, RadioButton, RadioGroup, Toggle, Select, SearchBar, InputSearch, Link,
  Divider, Spinner, ProgressBar, ProgressCircle, StepBar, Tooltip, Rating, PaidIconsGroup, Logo, BadgePlus, Image, FAB,
  NoticeBanner, ResultState, EmptyState, UnavailableState,
  CellCard, CategoryCard, StoriesGroup, CabinetCard, ServiceCard, Icon, coreIconGroups, illustrations, illustrationNames } from '../core-ui'

function Section({ id, title, children, pad = true }: { id: string; title: string; children: ReactNode; pad?: boolean }) {
  return (
    <section id={id} className="sc-section">
      <h2 className="sc-h">{title}</h2>
      <div className={pad ? 'sc-body' : ''}>{children}</div>
    </section>
  )
}
const Row = ({ children }: { children: ReactNode }) => <div className="sc-row">{children}</div>

const colors: BadgeColor[] = ['gray', 'dark-gray', 'green', 'green-soft', 'blue-soft', 'blue-light', 'blue-alt', 'yellow', 'red', 'orange', 'dark-transparent', 'white', 'red-soft']

function RadioDemo() {
  const [v, setV] = useState('Любой')
  return <RadioGroup options={['Любой', 'Новый', 'С пробегом']} value={v} onChange={setV} />
}

export default function Showcase() {
  return (
    <div className="sc">
      <p className="sc-note">Новая ДС <b>Core UI</b>. Легаси-ДС Steppe — <a href="#kit-steppe">#kit-steppe</a></p>
      <Section id="button" title="Button">
        {(['l', 'm', 's', 'xs'] as const).map((s) => (
          <Row key={s}>
            <Button size={s} label="Label" icon="placeholder" />
            <Button size={s} label="Label" />
            <Button size={s} icon="placeholder" />
          </Row>
        ))}
        <Row>
          <Button size="m" label="Accent" />
          <Button size="m" label="Secondary" priority="secondary" />
          <Button size="m" label="Tertiary" priority="tertiary" />
        </Row>
        <Row>
          <Button size="m" label="Green" variant="green" />
          <Button size="m" label="Green 2" variant="green" priority="secondary" />
          <Button size="m" label="Red" variant="red" />
        </Row>
        <Row>
          <Button size="m" label="Neutral" variant="neutral" />
          <Button size="m" label="Neutral 2" variant="neutral" priority="secondary" />
          <Button size="m" label="Yellow" variant="yellow" />
        </Row>
        <Row>
          <Button size="m" label="Plus" variant="plus" />
          <Button size="m" loading />
          <Button size="l" label="Оплатить" subText="1 500 ₸" />
        </Row>
        <div className="sc-dark">
          <Button size="m" label="Inverse" variant="inverse" />
          <Button size="m" label="Inverse 2" variant="inverse" priority="secondary" />
          <Button size="m" label="Tertiary" variant="inverse" priority="tertiary" />
        </div>
      </Section>

      <Section id="buttonbar" title="ButtonBar" pad={false}>
        <ButtonBar>
          <Button label="Label" />
          <Button label="Label" priority="secondary" />
        </ButtonBar>
        <div style={{ height: 8 }} />
        <ButtonBar layout="horizontal" divider>
          <Button label="Label" />
          <Button label="Label" variant="green" />
        </ButtonBar>
        <div style={{ height: 8 }} />
        <ButtonBar layout="horizontal" size="m">
          <Button label="Позвонить" variant="green" />
          <Button icon="chat" priority="secondary" />
          <Button icon="heart" variant="neutral" priority="secondary" />
        </ButtonBar>
      </Section>

      <Section id="cell" title="Cell" pad={false}>
        <Cell size="m" title="Title" subtitle="SubTitle" subtitleIcon="placeholder" value="Value" subValue="SubValue"
          badge={<Badge label="Plus" size="s" color="blue-soft" />} left={<CellImage />} counter={1} right="chevron" />
        <Cell size="s" title="Маленькая ячейка" subtitle="Size S" left={<CellImage />} right="chevron" />
        <Cell size="l" title="Большая ячейка" subtitle="Size L" value="12 500 ₸" left={<CellImage />} right="chevron" />
        <Cell title="Жирные заголовок и значение" titleHeavy valueHeavy value="Value" subValueBadge={<Badge label="Скидка" size="s" color="green" />} />
        <Cell title="Подзаголовок сверху" subtitle="Subtitle First" subtitleFirst />
        <Cell title="Подзаголовок-ссылка" subtitle="Подробнее" subtitleLink right="chevron" />
        <Cell variant="secondary" title="Style = Secondary" subtitle="фон back/layer2" divider={false} />
      </Section>

      <Section id="input" title="Input">
        <div className="sc-col">
          <Input label="Label" required hint="Hint" />
          <Input label="Label" required defaultValue="Value" hint="Hint" />
          <Input label="Label" defaultValue="Value" forceActive hint="Active" />
          <Input label="Телефон" mask="phone" defaultValue="7777777777" error="Неверный номер" />
          <Input label="Цена" mask="number" unit="₸" defaultValue="1500000" />
          <Input label="Disabled" defaultValue="Value" disabled required hint="Hint" />
          <Input size="s" label="Size S" leftIcon="search" rightIcon="placeholder" />
        </div>
      </Section>

      <Section id="checkbox" title="Checkbox · RadioButton · Toggle">
        <Row>
          <Checkbox defaultChecked /><Checkbox /><Checkbox checked disabled /><Checkbox disabled />
          <RadioButton checked /><RadioButton /><RadioButton checked disabled /><RadioButton disabled />
        </Row>
        <Row>
          <Toggle defaultChecked /><Toggle /><Toggle checked disabled /><Toggle disabled />
        </Row>
        <div className="sc-col">
          <Checkbox label="Только с фото" defaultChecked />
          <RadioDemo />
        </div>
      </Section>

      <Section id="select" title="Select">
        <div className="sc-col">
          <Select label="Марка" required hint="Hint" options={['Toyota', 'Hyundai', 'Kia', 'Chevrolet']} />
          <Select label="Марка" value="Toyota" hint="Hint" />
          <Select label="Марка" value="Toyota" forceActive />
          <Select label="Марка" required error="Выберите марку" />
          <Select label="Disabled" disabled hint="Hint" />
          <Select size="s" label="Size S" value="Алматы" />
        </div>
      </Section>

      <Section id="searchbar" title="SearchBar · InputSearch" pad={false}>
        <SearchBar placeholder="Поиск" />
        <SearchBar defaultValue="Toyota Camry" forceActive />
        <SearchBar compact placeholder="Compact" />
        <div className="sc-body"><InputSearch placeholder="InputSearch отдельно" /></div>
      </Section>

      <Section id="link" title="Link">
        <Row><Link size="s" text="Link S" iconLeft="placeholder" iconRight="placeholder" /><Link size="s" text="Link S" /></Row>
        <Row><Link size="m" text="Link M" iconLeft="placeholder" iconRight="placeholder" /><Link size="m" text="Link M" /></Row>
        <Row><Link size="l" text="Link L" iconLeft="placeholder" iconRight="placeholder" /><Link size="l" text="Все объявления" iconRight="chevron-right" /></Row>
      </Section>

      <Section id="indicators" title="Spinner · ProgressBar · ProgressCircle · StepBar">
        <Row>
          {(['xxs', 'xs', 's', 'm', 'l'] as const).map((z) => <Spinner key={z} size={z} />)}
          <Spinner color="green" /><Spinner color="black" /><Spinner color="gray" />
          <span style={{ background: '#1a7beb', borderRadius: 8, padding: 4, display: 'flex' }}><Spinner color="white" /></span>
        </Row>
        <div className="sc-col">
          <ProgressBar value={33} size="s" /><ProgressBar value={50} /><ProgressBar value={75} size="l" color="graph-purple" />
        </div>
        <Row>
          <ProgressCircle value={0} /><ProgressCircle value={75} /><ProgressCircle value={100} />
          <ProgressCircle variant="arc" value={0} /><ProgressCircle variant="arc" value={75} /><ProgressCircle variant="arc" value={100} />
        </Row>
        <div className="sc-col">
          <StepBar completed={0} /><StepBar completed={1} /><StepBar completed={3} />
        </div>
      </Section>

      <Section id="tooltip" title="Tooltip">
        <div className="sc-col" style={{ alignItems: 'flex-start', gap: 20 }}>
          <Tooltip title="Title" description="Description" />
          <Tooltip color="dark" description="Подсказка без заголовка" tailPosition="top" />
          <Tooltip title="Новое" description="Здесь можно сравнить объявления и сохранить подборку" closable={false} tailPosition="bottom-end" />
        </div>
      </Section>

      <Section id="rating" title="Rating · PaidIconsGroup · BadgePlus · Logo">
        <Row><Rating value={4.9} text="128 отзывов" /><Rating value={4.9} text="128" size="m" /><Rating value={4.9} text="128 отзывов" size="l" isLink /></Row>
        <Row><Rating variant="full" value={4.5} text="128 отзывов" /><Rating variant="full" size="m" value={4.5} text="128 отзывов" isLink /></Row>
        <Row><PaidIconsGroup /><PaidIconsGroup size="s" items={['crystal', 'fire', 'top']} /></Row>
        <Row>
          <BadgePlus size="s" /><BadgePlus /><BadgePlus size="l" />
          <span style={{ background: '#1a7beb', padding: 4, borderRadius: 8, display: 'flex', gap: 4 }}><BadgePlus color="white" size="s" /><BadgePlus color="white" /></span>
        </Row>
        <div className="sc-col"><Logo /><Logo product="krisha.kz" /><Logo product="avtoelon.uz" /></div>
      </Section>

      <Section id="image" title="Image · Divider · FAB">
        <Row>
          <Image width={100} height={100} state="loading" /><Image width={100} height={100} state="empty" />
        </Row>
        <Divider /><Divider style="secondary" />
        <Row><span>Слева</span><Divider type="vertical" length={24} /><span>Справа</span></Row>
        <Row><FAB label="Label" /><FAB label="На карте" icon="placeholder" /><FAB icon="placeholder" /></Row>
      </Section>

      <Section id="notice" title="NoticeBanner">
        <div className="sc-col">
          <NoticeBanner title="Title" description="Description" link="Link" />
          <NoticeBanner size="m" color="destructive" icon="warning" title="Оплата не прошла" description="Проверьте данные карты и попробуйте ещё раз" link="Подробнее" />
          <NoticeBanner color="warning" icon="warning" description="Объявление скоро снимется с публикации" closable={false} />
          <NoticeBanner color="success" icon="checkmark" title="Объявление опубликовано" link="Открыть" />
        </div>
      </Section>

      <Section id="states" title="ResultState · EmptyState · UnavailableState" pad={false}>
        <ResultState title="Заявка отправлена" description="Риелтор свяжется с вами в течение дня" />
        <ResultState type="error" title="Оплата не прошла" description="Попробуйте ещё раз" />
        <ResultState type="warning" title="Объявление на проверке" />
        <EmptyState title="Нет избранных объявлений" description="Сохраняйте объявления, чтобы вернуться к ним позже" action={{ label: 'Перейти к поиску' }} />
        <EmptyState size="m" title="Нет сохранённых поисков" />
        <UnavailableState variant="no-internet" />
        <UnavailableState variant="not-found" action={false} />
      </Section>

      <Section id="cards" title="CellCard · ServiceCard · CabinetCard">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, background: 'var(--colors-back-layer2)', margin: -16, padding: 16 }}>
          <CellCard title="Мои объявления" caption="12" subtitle="3 активных" left={<CellImage />} right="chevron" onClick={() => {}} />
          <CellCard size="m" title="Кошелёк" subtitle="Баланс 5 000 ₸" right="chevron" onClick={() => {}} />
          <ServiceCard icon="placeholder" title="Турбо х10" subtitle="10 поднятий в топ за 7 дней" price="2 500 ₸" discount="−50%" onClick={() => {}} />
          <ServiceCard color="promo" icon="placeholder" title="Стать VIP на 3 дня" price="1 200 ₸" onClick={() => {}} />
          <CabinetCard title="13 000 ₸" subtitle="2-комнатная квартира · 58 м² посуточно" label="Алматы" id="ID 182736455" badge="Активно" services={['crown', 'fire']} onClick={() => {}}>
            <span style={{ color: 'var(--colors-text-secondary)' }}>23 просмотра · +1 сегодня</span>
          </CabinetCard>
          <CabinetCard skeleton />
        </div>
      </Section>

      <Section id="categories" title="CategoryCard · Stories" pad={false}>
        <div style={{ display: 'flex', gap: 8, padding: '0 16px', flexWrap: 'wrap' }}>
          <CategoryCard size="xl" title="Легковые" isNew />
          <CategoryCard size="l" title="Спецтехника" />
          <CategoryCard size="xl" title="Легковые" skeleton />
        </div>
        <div style={{ display: 'flex', gap: 8, padding: '16px 16px 0', flexWrap: 'wrap' }}>
          <CategoryCard size="m" title="Мото" isNew />
          <CategoryCard size="m" title="Запчасти" />
          <CategoryCard size="s" title="Шины" isNew />
          <CategoryCard size="s" title="Диски" />
          <CategoryCard size="s" title="Шины" skeleton />
        </div>
        <div style={{ paddingTop: 16 }}>
          <StoriesGroup items={[{ label: 'Новинки недели' }, { label: 'Скидки' }, { label: 'Как продать' }, { label: 'Кредит', state: 'viewed' }, { state: 'skeleton' }]} />
        </div>
      </Section>

      <Section id="chips" title="ChipGroup" pad={false}>
        <ChipGroup padded items={[
          { label: 'Label', count: 12, selected: true }, { label: 'Label', count: 'Все' }, { label: 'С иконкой', icon: 'placeholder' },
          { label: 'С бейджем', badge: <Badge label="new" size="s" color="red" /> }, { type: 'select', label: 'Марка' },
          { type: 'select', label: 'Город', values: ['Алматы', 'Астана', 'Шымкент'] },
        ]} />
        <div style={{ height: 12 }} />
        <ChipGroup size="xs" layout="scroll" padded selection="single" items={['Все', 'Седан', 'Кроссовер', 'Хэтчбек', 'Универсал', 'Минивэн'].map((l, i) => ({ label: l, selected: i === 0 }))} />
        <div style={{ height: 12 }} />
        <div className="sc-body"><div className="sc-row">
          <Chip label="Chip S" /><Chip label="Selected" selected size="xs" count={3} /><ChipSelect label="Select" size="xs" />
        </div></div>
      </Section>

      <Section id="badge" title="Badge">
        {(['l', 'm', 's'] as const).map((s) => (
          <Row key={s}>
            <Badge size={s} label="Label" iconLeft="placeholder" iconRight="placeholder" />
            <Badge size={s} label="Label" pill />
            <Badge size={s} label="Label" color="yellow" iconLeft="placeholder" hint="Hint" />
          </Row>
        ))}
        <div className="sc-wrap">{colors.map((c) => <Badge key={c} label={c} color={c} />)}</div>
      </Section>

      <Section id="navbar" title="NavBar" pad={false}>
        <div className="sc-col0">
          <NavBar title="Title" description="Description" left="back" right={[{ icon: 'search' }, { icon: 'share' }, { icon: 'heart' }]} />
          <NavBar platform="android" title="Объявления" left="back" right={{ filter: true, count: 3 }} />
          <NavBar title="Избранное" right={{ text: 'Готово' }} />
          <NavBar mode="logo" right={[{ icon: 'search' }]} />
          <NavBar inverse title="Inverse" description="Description" left="close" />
          <NavBar platform="web" mode="logo" left="back" right={[{ icon: 'user' }]} />
        </div>
      </Section>

      <Section id="tabbar" title="TabBar" pad={false}>
        <TabBar active={0} items={[
          { icon: 'home', label: 'Главная' }, { icon: 'like', label: 'Избранное', counter: 2 }, { icon: 'add', label: 'Подать', accent: true },
          { icon: 'message', label: 'Сообщения', counter: 5 }, { icon: 'user', label: 'Профиль' },
        ]} />
        <div style={{ height: 8 }} />
        <TabBar active={1} items={[{ icon: 'home', label: 'Главная' }, { icon: 'search', label: 'Поиск' }, { icon: 'user', label: 'Профиль' }]} />
      </Section>
      <Section id="productcard" title="ProductCard">
        <ProductCard title="Changan CS75 Plus Luxe 4WD, 2026" price="12 500 000 ₸" priceChange="down" loan={{ amount: '409 795 ₸', term: '×60' }}
          priceBadge="Есть лизинг" photoCount={15} lines={['2 л • Бензин • Автомат • 68 322 км', 'Алматы']}
          badges={[{ text: 'Новая', kind: 'new' }, { text: 'Гарантия' }, { text: 'История авто' }, { text: 'От дилера', kind: 'gray' }]}
          buttons={{ secondary: 'Написать', primary: 'Позвонить' }} note="Позвонить после 18:00" date="11 февраля" views="6 104" likes={12} />
        <ProductCard size="m" color="yellow" title="Toyota Camry, 2021" price="14 200 000 ₸" loan={{ amount: '450 000 ₸', term: '×60' }}
          photoCount={22} lines={['2.5 л • Бензин • Автомат', 'Астана']} badges={[{ text: 'Проверенный продавец', kind: 'gray' }]} date="вчера" views={340} likes={3} liked />
        <ProductCard recipe="archive" title="Hyundai Elantra, 2019" price="8 000 000 ₸" lines={['Снято с продажи', 'Шымкент']} date="3 марта" views={98} likes={1} />
        <ProductCard product="krisha" title="2-комнатная квартира · 54 м² · 5/9 этаж" price="32 000 000 ₸" pricePerMeter="592 593 ₸/м²"
          priceChange="down" priceChangeText="−1 000 000 ₸" rating={{ value: '4.9', text: 'ЖК Комфорт' }}
          tags={[{ text: 'Ипотека', kind: 'yellow' }, { text: 'Рассрочка', kind: 'blue' }]} photoCount={12} lines={['Алматы, Бостандыкский р-н', 'ул. Розыбакиева']}
          badges={[{ text: 'Хозяин недвижимости', kind: 'yellow' }, { text: 'Новостройка', kind: 'green' }]} buttons={{ secondary: 'Написать', primary: 'Позвонить' }} date="сегодня" views={210} likes={5} />
        <ProductCard recipe="skeleton" title="" price="" />
      </Section>
      <Section id="icons" title="Icons · Core Icons (551)">
        {Object.entries(coreIconGroups).map(([g, names]) => (
          <div key={g} className="sc-icons">
            <div className="sc-icons__g">{g} · {names.length}</div>
            <div className="sc-icons__grid">
              {names.map((n) => (
                <div key={n} className="sc-icons__i" title={n}><Icon name={n} /><span>{n}</span></div>
              ))}
            </div>
          </div>
        ))}
      </Section>
      <Section id="illustrations" title={`Illustrations · Core Illustrations (${illustrationNames.length})`}>
        <div className="sc-ills">
          {illustrationNames.map((n) => (
            <div key={n} className="sc-ills__i" title={n}><img src={illustrations[n]} alt="" /><span>{n}</span></div>
          ))}
        </div>
      </Section>
    </div>
  )
}
