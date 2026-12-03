// Витрина кита: все пилотные компоненты и их основные варианты.
// Открывается по адресу /#kit — удобно сверять с Figma.
import { useState, type ReactNode } from 'react'
import { Badge, Button, ButtonBar, Cell, CellImage, ChipGroup, Chip, ChipSelect, Input, NavBar, ProductCard, TabBar, type BadgeColor,
  Checkbox, RadioButton, RadioGroup, Toggle, Select, SearchBar, InputSearch, Link } from '../components'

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
      <p className="sc-note">Новая ДС Kolesa. Легаси-ДС Steppe — <a href="#kit-steppe">#kit-steppe</a></p>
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
          { icon: 'home', label: 'Главная' }, { icon: 'heart', label: 'Избранное', counter: 2 }, { icon: 'add', label: 'Подать', accent: true },
          { icon: 'chat', label: 'Сообщения', counter: 5 }, { icon: 'user', label: 'Профиль' },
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
    </div>
  )
}
