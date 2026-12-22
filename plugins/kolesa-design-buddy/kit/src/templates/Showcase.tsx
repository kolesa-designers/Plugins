// Витрина шаблонов экранов (/#kit-templates): каждый шаблон во всех вариантах — сверять с Templates 2.0.
import type { ReactNode } from 'react'
import * as Steppe from '../steppe'
import * as T from '.'

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame">{children}</div></figure>
)
/** Блок (сабкомпонент) — рамка по высоте содержимого; wrap — класс экрана, чьи стили нужны блоку. */
const Blk = ({ title, wrap = '', children }: { title: string; wrap?: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className={`tplsc__frame tplsc__frame--block st ${wrap}`}>{children}</div></figure>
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
      <h2 className="sc-h">Блоки главной · home/*</h2>
      <div className="tplsc__row">
        <Blk title="сar loan, State=Default" wrap="tpl-home"><div style={{ background: '#f3f6f8', padding: 8 }}><T.HomeLoanBanner /></div></Blk>
        <Blk title="сar loan, State=Recording" wrap="tpl-home"><div style={{ background: '#f3f6f8', padding: 8 }}><T.HomeLoanBanner state="recording" /></div></Blk>
        <Blk title="_Promo, photo / no photo" wrap="tpl-home"><T.HomePromo /><T.HomePromo photo={false} /></Blk>
        <Blk title="_снижение цены" wrap="tpl-home"><div style={{ background: '#f3f6f8', paddingBottom: 8 }}><T.HomePriceDrop /></div></Blk>
        <Blk title="_Podborka, ru / kz" wrap="tpl-home"><T.HomePodborka /><T.HomePodborka lang="kz" /></Blk>
        <Blk title="_kredit, ru / eng" wrap="tpl-home"><div style={{ display: 'grid', gap: 8, padding: '8px 0' }}><T.HomeCreditBanner /><T.HomeCreditBanner lang="eng" /></div></Blk>
        <Blk title="_add, banner / text" wrap="tpl-home"><div style={{ display: 'grid', gap: 8, padding: '8px 0', background: '#f3f6f8' }}><T.HomeAd /><T.HomeAd type="text" /></div></Blk>
        <Blk title="_нет интернета, IOS / Android" wrap="tpl-home"><T.HomeOffline platform="ios" /><T.HomeOffline /></Blk>
      </div>
      <h2 className="sc-h">Блоки фильтра · filter/*</h2>
      <div className="tplsc__row">
        <Blk title="_Состояние" wrap="tpl-filter"><T.FilterCondition /></Blk>
        <Blk title="_Марка/модель/поколение: Марка+модель / с поколением / Default" wrap="tpl-filter"><T.FilterBrand status="empty" /><T.FilterBrand /><T.FilterBrand status="generation" /></Blk>
        <Blk title="_Год/цена/кредит" wrap="tpl-filter"><T.FilterYearPrice /></Blk>
        <Blk title="_доступны в кредит, selected" wrap="tpl-filter"><div className="st tpl-filter__block"><T.FilterCredit selected /></div></Blk>
        <Blk title="_Ниже средней цены: Default / Selected / частные" wrap="tpl-filter"><T.FilterBelowAvg /><T.FilterBelowAvg status="selected" /><T.FilterBelowAvg status="private" /></Blk>
        <Blk title="_Чипсы: Default / Skeleton" wrap="tpl-filter"><div className="st tpl-filter__block"><T.FilterPriceChips /><T.FilterPriceChips skeleton /></div></Blk>
        <Blk title="_История авто / расширенные, open" wrap="tpl-filter"><T.FilterHistory open /></Blk>
        <Blk title="_Расширенные фильтры_Ресейл, Показать" wrap="tpl-filter"><T.FilterExtendedResale open /></Blk>
        <Blk title="_Расширенные фильтры_мотоциклы, Показать" wrap="tpl-filter"><T.FilterExtendedMoto open /></Blk>
        <Blk title="_Авто от Kolesa.kz + _Частники/ Растоможка" wrap="tpl-filter"><T.FilterKolesaAuto /><T.FilterSeparator /><T.FilterPrivate /></Blk>
        <Blk title="_Чипсы-ресейл: Город / Коробка, кузов" wrap="tpl-filter"><T.FilterResaleChips /><T.FilterSeparator /><T.FilterResaleChips type="gearbox-body" /></Blk>
        <Blk title="_Мотоциклы + _Блок" wrap="tpl-filter"><T.FilterMotoHeader /><T.FilterSeparator /><T.FilterMotoBlock /></Blk>
        <Blk title="_Sticked" wrap="tpl-filter"><T.FilterSticky /></Blk>
      </div>
      <h2 className="sc-h">Блоки ЛС · messages/*</h2>
      <div className="tplsc__row">
        <Blk title="_Чаты: Сообщение / Чат-бот" wrap="tpl-msg"><T.ChatRow c={T.messagesChats[2]} /><T.ChatRow c={T.messagesChats[4]} /></Blk>
        <Blk title="_Chat bot: все виды" wrap="tpl-msg"><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: 8 }}>{(['kolesa', 'car-history', 'support', 'reviews', 'ads-check', 'search', 'my-ads', 'loan', 'kolesa-auto', 'buyout'] as const).map((k) => <T.MsgBotAvatar key={k} kind={k} />)}</div></Blk>
        <Blk title="_Left: Default / Long tap / Select / Бот" wrap="tpl-msg"><T.MsgAvatar /><T.MsgAvatar state="long-tap" /><T.MsgAvatar state="select" /><T.MsgAvatar type="bot" /></Blk>
        <Blk title="_Right + _Контент" wrap="tpl-msg"><div style={{ display: 'flex' }}><T.MsgRight /><T.MsgRight status="pinned" /><T.MsgRight status="none" /></div>{(['text', 'photo', 'audio', 'geo', 'file', 'link'] as const).map((k) => <div key={k} style={{ padding: '4px 16px' }}><T.MsgPreview kind={k} /></div>)}</Blk>
        <Blk title="_Чат-бот: Текст / Объявление" wrap="tpl-chat"><T.ChatBotMessage /><T.ChatBotMessage type="ad" /></Blk>
        <Blk title="_Чат-бот: Resale / Подборки" wrap="tpl-chat"><T.ChatBotMessage type="resale" /><T.ChatBotMessage type="selection" /></Blk>
        <Blk title="_Чат-бот: Кредит одобрен" wrap="tpl-chat"><T.ChatBotMessage type="loan-approved" /></Blk>
        <Blk title="_Автокредит: resale / Одобрение" wrap="tpl-chat"><T.ChatLoanCard from="resale" /><T.ChatLoanCard from="booked" /></Blk>
        <Blk title="_Превью объявления в закрепе + _Объявка" wrap="tpl-chat"><T.PinnedAdPreview /><T.PinnedAdPreview removed /><div style={{ padding: 8 }}><T.MsgAdMini /></div></Blk>
        <Blk title="_Типы кнопок в ЛС" wrap="tpl-chat"><div className="tpl-chat__bot" style={{ margin: 8 }}><T.MsgButtons /><T.MsgButtons type="no-app" /><T.MsgButtons type="two" /></div></Blk>
        <Blk title="_Content" wrap="tpl-chat"><T.ChatFeed /></Blk>
        <Blk title="_Empty state: Обмен" wrap="tpl-msg"><T.MessagesEmpty tab="exchange" /></Blk>
        <Blk title="Navigation Tabs + _Tab (поле ввода)" wrap="tpl-msg"><T.MessagesTabs /><T.ChatInput /></Blk>
      </div>
      <h2 className="sc-h">Блоки избранного · favorites/*</h2>
      <div className="tplsc__row">
        <Blk title="_Image / _vector" wrap="tpl-fav"><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: 8 }}>{(['ads', 'searches', 'sellers', 'news'] as const).map((k) => <T.FavIllustration key={k} kind={k} />)}</div></Blk>
        <Blk title="_Table cell_favourites + _Badge" wrap="tpl-fav"><T.FavSearchCell /><T.FavSearchCell notification /><div style={{ padding: 16, display: 'flex', gap: 8 }}><T.FavBadge active /><T.FavBadge /></div></Blk>
        <Blk title="_Уведомления: On / off" wrap="tpl-fav"><T.FavNotifications on /><T.FavNotifications /></Blk>
        <Blk title="_Favorite search item" wrap="tpl-fav"><T.FavSearchItem /></Blk>
        <Blk title="_Empty state" wrap="tpl-fav"><T.FavEmpty /></Blk>
      </div>
      <h2 className="sc-h">Выдача и разделы · listing/*</h2>
      <div className="tplsc__row">
        <Item title="Раздел Машины (Хотлистинг)"><T.Listing /></Item>
        <Item title="Выдача легковых, С фильтрами"><T.Listing results="filters" /></Item>
        <Item title="Раздел Машины, Авто в кредит"><T.Listing preset="loan" /></Item>
        <Item title="Раздел Машины, Новое авто"><T.Listing preset="new-cars" /></Item>
        <Item title="Раздел Машины, No internet connection"><T.Listing state="offline" /></Item>
        <Item title="Раздел Машины, Skeleton"><T.Listing state="skeleton" /></Item>
        <Item title="Раздел коммерческая техника"><T.Listing preset="commercial" /></Item>
        <Item title="Раздел Ремонт и услуги"><T.Listing preset="services" /></Item>
        <Item title="Раздел Мототехника"><T.Listing preset="moto" /></Item>
        <Item title="Запчасти, Категории"><T.Listing preset="parts" /></Item>
        <Item title="Выдача Запчасти категория"><T.Listing preset="parts-category" /></Item>
        <Item title="Выдача Шины и диски"><T.Listing preset="tires" /></Item>
        <Item title="Выдача Авто на разбор"><T.Listing preset="dismantle" /></Item>
        <Item title="Выдача Магазины и авторазборы"><T.Listing preset="shops" /></Item>
        <Item title="Выдача Аксессуары и мультимедиа"><T.Listing preset="accessories" /></Item>
        <Item title="Выдача Масла и автохимия, С фильтрами"><T.Listing preset="oils" results="filters" /></Item>
      </div>
      <h2 className="sc-h">Блоки выдачи · listing/*</h2>
      <div className="tplsc__row">
        <Blk title="Recommendations, State=Autocredit" wrap="tpl-lst"><T.ListingRecommendations /></Blk>
        <Blk title="Recommendations, State=Resale" wrap="tpl-lst"><T.ListingRecommendations variant="resale" /></Blk>
        <Blk title="Recommendations, State=Resale accent" wrap="tpl-lst"><T.ListingRecommendations variant="resale-accent" /></Blk>
        <Blk title="Button see all: Gray / Blue / Transparent" wrap="tpl-lst"><div style={{ display: 'flex', gap: 8, padding: 8, background: '#1d2129' }}><T.ListingSeeAll /><T.ListingSeeAll variant="blue" /><T.ListingSeeAll variant="transparent" /></div></Blk>
        <Blk title="Разделы (строки)" wrap="tpl-lst"><T.ListingSections items={[{ title: 'Авто в кредит', badge: 'за 30 минут', count: '124 084' }, { title: 'Новые авто', count: '4 926' }]} /></Blk>
        <Blk title="_Promo — своё объявление" wrap="tpl-lst"><T.ListingOwnAdPromo /></Blk>
        <Blk title="Новые авто: карточка модели" wrap="tpl-lst"><T.ListingNewCarCard /></Blk>
        <Blk title="Баннер Автокредит" wrap="tpl-lst"><div style={{ padding: '8px 0' }}><T.ListingLoanBanner /></div></Blk>
      </div>
      <h2 className="sc-h">Объявление_Легковые · ad/obyavlenie-legkovye</h2>
      <div className="tplsc__row">
        <Item title="Default"><T.Ad /></Item>
        <Item title="Backdrop call"><T.Ad backdropCall /></Item>
        <Item title="Объявление_Resale"><T.Ad type="resale" /></Item>
        <Item title="Объявление_Новые авто"><T.Ad type="new" /></Item>
        <Item title="Объявление_Мототехника"><T.Ad type="moto" /></Item>
        <Item title="Объявление_Комтранс — Дилер"><T.Ad type="commercial-dealer" /></Item>
        <Item title="Объявление_Комтранс — Частник"><T.Ad type="commercial" /></Item>
        <Item title="Объявление_Водный транспорт"><T.Ad type="water" /></Item>
        <Item title="Объявление_Предпросмотр из ЛК"><T.Ad type="preview-cabinet" /></Item>
        <Item title="Объявление_Предпросмотр из Избранное"><T.Ad type="preview-favorites" /></Item>
      </div>
      <h2 className="sc-h">Блоки страницы объявления · ad/*</h2>
      <div className="tplsc__row">
        <Blk title="_Top main" wrap="tpl-ad"><T.AdTopMain /></Blk>
        <Blk title="_Авто / _Category, Resale" wrap="tpl-ad"><T.AdCategory title="Cadillac XT5 Sport, 2023 года" price="38 000 000 ₸" badge="resale" priceDrop="−500 000 ₸" /></Blk>
        <Blk title="_Автокредит, Рассчитать кредит" wrap="tpl-ad"><T.AdLoan /></Blk>
        <Blk title="_Автокредит, Kaspi" wrap="tpl-ad"><T.AdLoan state="kaspi" /></Blk>
        <Blk title="_Автокредит, Авто в залоге" wrap="tpl-ad"><T.AdLoan state="owner" /></Blk>
        <Blk title="_Автокредит, New калькулятор" wrap="tpl-ad"><T.AdLoan state="calculator" /></Blk>
        <Blk title="_Автокредит, Одобрен" wrap="tpl-ad"><T.AdLoan state="approved" /></Blk>
        <Blk title="_Автокредит, Записан" wrap="tpl-ad"><T.AdLoan state="booked" /></Blk>
        <Blk title="Авто доступно в кредит" wrap="tpl-ad"><T.AdLoanAvailable pledge /></Blk>
        <Blk title="Преимущества Resale, Image" wrap="tpl-ad"><T.AdResaleBenefits image /></Blk>
        <Blk title="_Акт проверки" wrap="tpl-ad"><T.AdInspection /></Blk>
        <Blk title="_Комментарий дилера + «О новом авто»" wrap="tpl-ad"><T.AdComment who="dealer" newCar="Toyota Camry" /></Blk>
        <Blk title="_Предложения дилера" wrap="tpl-ad"><T.AdDealerOffers /></Blk>
        <Blk title="_Тип карточки продавца" wrap="tpl-ad"><div className="tpl-ad__block"><T.AdSellerType type="parts" /><T.AdSellerType type="dealer" /><T.AdSellerType type="kolesa" /><T.AdSellerType type="resale" /></div></Blk>
        <Blk title="_Seller card, Owner" wrap="tpl-ad"><T.AdSellerCard /></Blk>
        <Blk title="_для запчастей" wrap="tpl-ad"><T.AdPartsFit /></Blk>
        <Blk title="_Контакт" wrap="tpl-ad"><T.AdContact type="dealer" /><T.AdContact /><T.AdContact type="protected" /></Blk>
        <Blk title="Платные услуги" wrap="tpl-ad"><T.AdPaidServices /></Blk>
        <Blk title="_Рекомендации" wrap="tpl-ad"><T.AdRecsGrid /></Blk>
        <Blk title="_Футер / Футер ЛК" wrap="tpl-ad"><T.AdFooter /><T.AdFooter cabinet /></Blk>
        <Blk title="_Кнопки CTA" wrap="tpl-ad"><T.AdCta /><T.AdCta type="call" /><T.AdCta type="dealer" /><T.AdCta type="owner" /></Blk>
      </div>
      <h2 className="sc-h">Фильтр- легковые · filter/filtr-legkovye</h2>
      <div className="tplsc__row">
        <Item title="легковые"><T.Filter /></Item>
        <Item title="Авто от колеса"><T.Filter variant="kolesa" /></Item>
        <Item title="мотоциклы"><T.Filter variant="moto" brand={null} /></Item>
      </div>
      <h2 className="sc-h">Подача · posting/podacha</h2>
      <div className="tplsc__row">
        <Item title="Category=Машины"><T.Posting /></Item>
        <Item title="Category=Запчасти"><T.Posting category="parts" /></Item>
        <Item title="Category=Коммерческие"><T.Posting category="commercial" /></Item>
        <Item title="Category=Ремонт и услуги"><T.Posting category="services" /></Item>
      </div>
      <h2 className="sc-h">Избранные · favorites</h2>
      <div className="tplsc__row">
        <Item title="Объявления"><T.Favorites /></Item>
        <Item title="Поиски"><T.Favorites chapter="searches" /></Item>
        <Item title="Продавцы"><T.Favorites chapter="sellers" /></Item>
        <Item title="Новости (не опубликовано)"><T.Favorites chapter="news" /></Item>
        <Item title="Объявления, Empty"><T.Favorites empty /></Item>
        <Item title="Новости, Empty"><T.Favorites chapter="news" empty /></Item>
      </div>
      <h2 className="sc-h">Авторизация · auth</h2>
      <div className="tplsc__row">
        <Item title="Авторизация"><T.Auth /></Item>
        <Item title="Ввод телефона"><T.Auth step="phone" /></Item>
        <Item title="Активный пароль"><T.Auth step="password-active" /></Item>
        <Item title="Ввод пароля"><T.Auth step="password" /></Item>
        <Item title="Забыл пароль"><T.Auth step="forgot" /></Item>
      </div>
      <h2 className="sc-h">Личный кабинет · cabinet</h2>
      <div className="tplsc__row">
        <Item title="ЛК, Тип=Частник"><T.Cabinet /></Item>
        <Item title="ЛК, Тип=Продавец"><T.Cabinet type="seller" /></Item>
        <Item title="ЛК, Тип=Дилер"><T.Cabinet type="dealer" /></Item>
        <Item title="Настройки кабинета"><T.CabinetSettings /></Item>
        <Item title="ЛК iOS"><T.CabinetIOS /></Item>
        <Item title="ЛК iOS, без Resale баннера"><T.CabinetIOS resaleBanner={false} /></Item>
        <Item title="Мои объявления iOS, Chapter=На сайте"><T.MyAdsIOS /></Item>
        <Item title="Мои объявления iOS, Chapter=У модератора"><T.MyAdsIOS chapter="moderation" /></Item>
        <Item title="Мои объявления iOS, Chapter=В архиве"><T.MyAdsIOS chapter="archive" /></Item>
        <Item title="Мои объявления iOS, Chapter=В неоплаченных"><T.MyAdsIOS chapter="unpaid" /></Item>
        <Item title="Мои объявления iOS, Chapter=Черновик"><T.MyAdsIOS chapter="draft" /></Item>
        <Item title="Мои объявления iOS, Chapter=Удалённые"><T.MyAdsIOS chapter="deleted" /></Item>
        <Item title="О приложении"><T.AboutApp /></Item>
      </div>
      <h2 className="sc-h">Результат, ошибки, саксессы, промо, карточки · остальные блоки</h2>
      <div className="tplsc__row">
        <Blk title="result/_image: Check / Warring / Error"><div style={{ display: 'flex', gap: 8, padding: 16 }}><T.ResultImage /><T.ResultImage kind="warning" /><T.ResultImage kind="error" /></div></Blk>
        <Blk title="result/_Тип ошибки"><T.ResultContent kind="warning" /></Blk>
        <Blk title="errors/_Тип ошибки, 404"><T.ErrorContent type="404" /></Blk>
        <Blk title="_Card preview: Start / Gold"><div style={{ padding: '16px 50px', display: 'flex', flexDirection: 'column', gap: 24 }}><T.SuccessCardPreview /><T.SuccessCardPreview tier="gold" /></div></Blk>
        <Blk title="_Card preview: Premium + favorites"><div style={{ padding: '16px 60px' }}><T.SuccessCardPreview tier="premium" favorites /></div></Blk>
        <Blk title="_Миниатюра: Мототехника · _imageplaceholder s/m/l"><div style={{ padding: '16px 55px', display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}><T.SuccessMiniature type="moto" /><T.SuccessImagePlaceholder size="s" /><T.SuccessImagePlaceholder /><T.SuccessImagePlaceholder size="l" /></div></Blk>
        <Blk title="promo/Promo · .Function Description"><div style={{ padding: 16 }}><T.PromoCard /></div><T.PromoDescription /></Blk>
        <Blk title="cards/_Top content: Premium middle / Gold last / 1 photo"><Steppe.CardTopContent position="middle" /><Steppe.CardTopContent type="gold" position="last" /><Steppe.CardTopContent type="gold" photos="one" /></Blk>
        <Blk title="cards/_Image: Start / Gold"><div style={{ display: 'flex', gap: 8, padding: 16 }}><Steppe.CardImage size="start" /><Steppe.CardImage size="gold" /></div></Blk>
      </div>
      <h2 className="sc-h">Сторис · stories/*</h2>
      <div className="tplsc__row">
        <Blk title="_Navigation bar"><div className="tpl-story__blk"><T.StoryNavBar current={1} /></div></Blk>
        <Blk title="_Horisontal steps 5 / _.Step"><div className="tpl-story__blk tpl-story__blk--steps"><T.StorySteps count={5} current={2} /></div></Blk>
        <Blk title="_Text content"><div className="tpl-story__blk"><T.StoryText /></div></Blk>
        <Blk title="_image / _bottom bar"><div className="tpl-story__blk"><T.StoryImage /><T.StoryBottomBar /></div></Blk>
      </div>
      <h2 className="sc-h">Галерея · gallery/*</h2>
      <div className="tplsc__row">
        <Blk title="Navigation bar / Контакты"><T.GalleryNavBar /><T.GalleryContacts /></Blk>
        <Blk title="Кнопки: Позвонить / Рассчитать кредит"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.GalleryButtons type="call" /><T.GalleryButtons type="credit" /></div></Blk>
        <Blk title="Контент: Калькулятор + З/П Kaspi"><T.GalleryContent kaspiSalary /></Blk>
        <Blk title="Контент: Частный продавец"><T.GalleryContent type="private" /></Blk>
        <Blk title="Backdrop: Обратный звонок"><T.GalleryBackdrop variant="callback" /></Blk>
      </div>
      <h2 className="sc-h">Авторизация · auth/*</h2>
      <div className="tplsc__row">
        <Blk title="Input Container: Ввод / Пароль введён"><T.AuthInputContainer state="typing" /><T.AuthInputContainer state="password-filled" /></Blk>
        <Blk title="Поле кода: Ввод / Отправить повторно"><T.AuthCodeField state="typing" /><T.AuthCodeField state="resend" /></Blk>
        <Blk title="Смена пароля: Ошибки"><T.AuthPasswordChange state="errors" /></Blk>
        <Blk title="Смена пароля: Надёжность низкая"><T.AuthPasswordChange state="weak" /></Blk>
        <Blk title="Ввод номера, error"><T.AuthKeyboard error /></Blk>
      </div>
      <h2 className="sc-h">Онбординг · onboarding/screen</h2>
      <div className="tplsc__row">
        <Item title="_Screen, Cars from Kolesa.kz"><T.OnboardingScreen state="kolesa-cars" /></Item>
        <Item title="_Screen, Car loan online, KZ"><T.OnboardingScreen state="loan" lang="kz" /></Item>
        <Item title="_Screen, Reviews, EN"><T.OnboardingScreen state="reviews" lang="en" /></Item>
        <Item title="_Screen, News and stories"><T.OnboardingScreen state="news" /></Item>
      </div>
      <h2 className="sc-h">Боттомшиты · bottom-sheets/*</h2>
      <div className="tplsc__row">
        <Blk title="Bottom sheet layout, Центр, без картинки"><T.BottomSheetLayout /></Blk>
        <Blk title="Bottom sheet layout, Сверху + Carousel"><T.BottomSheetLayout image="top" carousel /></Blk>
        <Blk title="Bottom sheet layout, Слева, Сверху full"><T.BottomSheetLayout align="left" image="top-full" title="Заголовок" carousel /></Blk>
        <Blk title="Bottom sheet layout, Снизу"><T.BottomSheetLayout image="bottom" /></Blk>
        <Blk title="Carousel / Dots"><div style={{ padding: 16, display: 'flex', gap: 16 }}><T.SheetCarousel selected={3} /><T.SheetDots current /></div></Blk>
        <Blk title="Preview frame 2 / Content-бото 4"><T.SheetAdPreview /><T.SheetRestoreHero /></Blk>
        <Blk title="Content — Лизинг / Bottom sheet img"><T.SheetLeasing /></Blk>
        <Blk title="Content — Покупают, когда доверяют"><T.SheetTrust /></Blk>
        <Blk title="3 в 1 / Conten — уведомления"><T.Sheet3in1 /><T.SheetNotifications /></Blk>
        <Blk title="Content info — История изменений"><T.SheetPriceHistory /></Blk>
      </div>
      <h2 className="sc-h">Баннеры · banners/*</h2>
      <div className="tplsc__row">
        <Blk title="banner, Small / Medium / Large"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.Banner illustration="small" /><T.Banner brandTop /><T.Banner illustration="large" description="Онлайн-одобрение за 10 минут и минимум документов" button="Смотреть технику" brandBottom /></div></Blk>
        <Blk title="banner, Inverse / Content Absolute"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.Banner inverse description="Онлайн-одобрение за 10 минут" /><T.Banner absolute /></div></Blk>
        <Blk title="left-content / right-content / brand-label / illustration"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.BannerContent description="Онлайн-одобрение за 10 минут и минимум документов" button="Смотреть технику" brandBottom /><T.BannerContent side="right" button="Смотреть технику" /><T.BannerBrandLabel /><T.BannerIllustration size="large" /></div></Blk>
        <Blk title="With button / Sale / Content KZ"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.BannerPromo /><T.BannerSale /><div style={{ background: '#13294a', padding: 12, borderRadius: 12 }}><T.BannerSaleContent lang="kz" /></div></div></Blk>
      </div>
      <h2 className="sc-h">Kolesa Plus · kolesa-plus/*</h2>
      <div className="tplsc__row">
        <Blk title="_image/Content, Ниже средней"><T.PlusImageContent feature="below-average" /></Blk>
        <Blk title="_Function Description, Уведомления"><T.PlusFunctionDescription feature="notifications" /></Blk>
        <Blk title="_Carousel / _Dots / _BG"><div style={{ padding: 16 }}><T.PlusCarousel selected={4} /></div><T.PlusBg /></Blk>
        <Blk title="_Преимущества, Label / _Banner_Plus"><T.PlusAdvantage label /><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}><T.PlusBanner /><T.PlusBanner active /><T.PlusBanner active web /></div></Blk>
      </div>
      <h2 className="sc-h">Блоки пейвола · paywalls/*</h2>
      <div className="tplsc__row">
        <Blk title="_Header, Подача / Лк"><T.PaywallHeader /><T.PaywallHeader type="cabinet" tier="gold" /></Blk>
        <Blk title="_Mockup, Gold Big / Premium Small"><T.PaywallMockup tier="gold" /><T.PaywallMockup tier="premium" small /></Blk>
        <Blk title="_Cards, Premium / Muted · _Shadow"><T.PaywallCards tier="premium" /><T.PaywallCards muted /><T.PaywallShadow /></Blk>
        <Blk title="_Type select / _Item Pressed"><div style={{ padding: '0 12px' }}><T.PaywallTypeSelect tier="gold" /></div><T.PaywallItem pressed title="1 день / 2 ТОПа" price="500 ₸" /></Blk>
        <Blk title="_Package, Gold, Selected=3"><div style={{ padding: '0 16px' }}><T.PaywallPackage tier="gold" selected={3} /></div></Blk>
        <Blk title="_Block · _Button One / Two"><T.PaywallBlock tier="premium" /><T.PaywallButton tier="premium" /><T.PaywallButton two /></Blk>
        <Blk title="_Bg, Premium"><T.PaywallBg tier="premium" /></Blk>
        <Blk title="ЛК: _TOP / _3 in 1 / _VIP and Hot / _Auto"><div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}><T.PaywallLkTop sevenDays={false} /><T.PaywallLk3in1 /><T.PaywallLkVipHot /><T.PaywallLkAuto on /></div></Blk>
        <Blk title="Сверхлимит: _Card Продавец / Дилер" wrap="tpl-co"><div className="tpl-co__cards" style={{ padding: 16 }}><T.CabinetOfferCard /><T.CabinetOfferCard type="dealer" /></div></Blk>
      </div>
      <h2 className="sc-h">Блоки оплаты · payment-sheets/*</h2>
      <div className="tplsc__row">
        <Blk title="_Top content_2, Предчек и оплата"><T.PayTopContent /></Blk>
        <Blk title="_Top content_2, Пополнение"><T.PayTopContent type="top-up" /></Blk>
        <Blk title="_Top content_2, Сверхлимит оплачен"><T.PayTopContent type="overlimit-paid" /></Blk>
        <Blk title="_Услуга_2: Описание + чекбокс / Плашка / Сверхлимит"><T.PayService type="checkbox" /><T.PayService type="bubble" /><T.PayService type="overlimit" /></Blk>
        <Blk title="_Bubble Without icons · _Line · _icons"><div style={{ padding: '0 16px' }}><T.PayBubble icons={false} /></div><T.PayLine icon={false} /><T.PayIcons many /></Blk>
        <Blk title="_Card M / S · _Banner"><div style={{ padding: '0 16px' }}><T.PayAdCard /><T.PayAdCard size="s" icon={false} /></div><T.PayBanner /></Blk>
        <Blk title="_Методы оплаты · _Button set Kaspi, 2 button"><T.PayMethods /><T.PayButtonSet kaspi two /></Blk>
        <Blk title="_Оплата на стороне, Каспи"><T.PayExternal kaspi /></Blk>
      </div>
      <h2 className="sc-h">Блоки ЛК Android · cabinet/*</h2>
      <div className="tplsc__row">
        <Blk title="_Head, Resale"><T.CabinetHead resale /></Blk>
        <Blk title="_Main info / _Title Edit / _Label"><T.CabinetMainInfo /><T.CabinetTitle edit /><div style={{ display: 'flex', gap: 4, padding: 8 }}><T.CabinetUserLabel type="private" /><T.CabinetUserLabel type="seller" /><T.CabinetUserLabel type="professional" /><T.CabinetUserLabel type="profi" /></div></Blk>
        <Blk title="_Top block, Dealer + Plus business"><T.CabinetTop type="dealer" plusBusiness /></Blk>
        <Blk title="_Plus business, Disabled / Promo / Active"><T.CabinetPlusBusiness type="disabled" /><T.CabinetPlusBusiness /><T.CabinetPlusBusiness type="active" /></Blk>
        <Blk title="_Wallet"><T.CabinetWallet /></Blk>
        <Blk title="_Resale banner"><T.CabinetResaleBanner /></Blk>
        <Blk title="_Controls / _Tabs (В архиве)"><T.CabinetControls /><T.CabinetTabs selected="archive" /></Blk>
        <Blk title="paychart 1–7 / набор Add, Done"><div style={{ display: 'flex', gap: 4, padding: 8 }}>{([1, 2, 3, 4, 5, 6, 7] as const).map((n) => <T.CabinetPaychart key={n} step={n} />)}</div><T.CabinetTechPassport /><T.CabinetTechPassport done /></Blk>
        <Blk title="_search place / _Icons"><T.CabinetSearchPlace /><T.CabinetSearchPlace low /><T.CabinetIcons /><T.CabinetIcons many={false} /></Blk>
        <Blk title="_Banners, Many"><T.CabinetBanners many /></Blk>
        <Blk title="_Promotion, все типы"><T.CabinetPromotion type="hot" /><T.CabinetPromotion /><T.CabinetPromotion type="top" /><T.CabinetPromotion type="vip" /><T.CabinetPromotion type="auto-renewal" /><T.CabinetPromotion type="pack-x5" /><T.CabinetPromotion type="pack-x10" stroke /></Blk>
        <Blk title="_Image, Photo / No photo"><T.CabinetAdImage /><T.CabinetAdImage photo={false} /></Blk>
        <Blk title="_Card Android, На сайте"><T.MyAdIOSCard platform="android" chapter="site-s" /></Blk>
        <Blk title="_Card Android, В черновиках"><T.MyAdIOSCard platform="android" chapter="draft-full" /></Blk>
        <Blk title="_Adverts, У модератора / пусто"><T.CabinetAdverts section="moderation" /><T.CabinetAdverts content={false} /></Blk>
      </div>
      <h2 className="sc-h">Блоки ЛК iOS · cabinet/*</h2>
      <div className="tplsc__row">
        <Blk title="_Top block" wrap="tpl-ios"><T.CabinetIOSTop /></Blk>
        <Blk title="_Wallet" wrap="tpl-ios"><T.CabinetIOSWallet /></Blk>
        <Blk title="_Resale Реактивационные баннеры" wrap="tpl-ios"><T.CabinetIOSResaleBanner /></Blk>
        <Blk title="_Adverts" wrap="tpl-ios"><T.CabinetIOSAdverts /></Blk>
        <Blk title="_Card iOS, Chapter=На сайте S" wrap="tpl-ios"><T.MyAdIOSCard chapter="site-s" /></Blk>
        <Blk title="_Card iOS, Chapter=На сайте XL" wrap="tpl-ios"><T.MyAdIOSCard chapter="site-xl" /></Blk>
        <Blk title="_Card iOS, Мототехника, У модератора" wrap="tpl-ios"><T.MyAdIOSCard chapter="moderation" category="moto" /></Blk>
        <Blk title="_Card iOS, В архиве" wrap="tpl-ios"><T.MyAdIOSCard chapter="archive" /></Blk>
        <Blk title="_Card iOS, Черновик (year)" wrap="tpl-ios"><T.MyAdIOSCard chapter="draft-year" /></Blk>
        <Blk title="_Card iOS, Запчасти, Удаленные" wrap="tpl-ios"><T.MyAdIOSCard chapter="deleted" category="parts" params="Свеча зажигания NGK" /></Blk>
        <Blk title="_User block, Profi/dealer" wrap="tpl-ios"><T.CabinetIOSUserBlock type="dealer" /></Blk>
        <Blk title="_Plus block, Promo / Active" wrap="tpl-ios"><T.CabinetIOSPlusBlock /><T.CabinetIOSPlusBlock active /></Blk>
        <Blk title="_Username, Filled / Empty" wrap="tpl-ios"><T.CabinetIOSUsername /><T.CabinetIOSUsername empty /></Blk>
        <Blk title="_Resale status banner" wrap="tpl-ios"><T.CabinetIOSResaleStatus /></Blk>
        <Blk title="_Promotion iOS, все типы" wrap="tpl-ios"><T.CabinetPromotion type="hot" /><T.CabinetPromotion type="renewal" /><T.CabinetPromotion type="pack-x5" /></Blk>
        <Blk title="Navigation bar / Bottom app bar iOS" wrap="tpl-ios"><T.IOSNavBar title="Мой кабинет" /><T.IOSTabBar /></Blk>
      </div>
      <h2 className="sc-h">Ошибки · errors/error-screen</h2>
      <div className="tplsc__row">
        <Item title="Нет интернета"><T.ErrorScreen /></Item>
        <Item title="500"><T.ErrorScreen type="500" /></Item>
        <Item title="404, без кнопки"><T.ErrorScreen type="404" button={null} /></Item>
        <Item title="403, Bottom App Bar"><T.ErrorScreen type="403" bottomAppBar /></Item>
      </div>
      <h2 className="sc-h">Саксессы · result, success-posting</h2>
      <div className="tplsc__row">
        <Item title="Экран успеха"><T.SuccessScreen /></Item>
        <Item title="Экран успеха, Кнопки"><T.SuccessScreen buttons /></Item>
        <Item title="Success_подача авто_new"><T.SuccessPosting /></Item>
      </div>
      <h2 className="sc-h">Онбординг · onboarding</h2>
      <div className="tplsc__row">
        <Item title="Шаг 1"><T.Onboarding /></Item>
      </div>
      <h2 className="sc-h">Сторис · stories/storis</h2>
      <div className="tplsc__row">
        <Item title="Сторис"><T.Stories /></Item>
      </div>
      <h2 className="sc-h">ЛС · messages</h2>
      <div className="tplsc__row">
        <Item title="Messages=есть сообщения"><T.Messages /></Item>
        <Item title="Messages=Обмен"><T.Messages tab="exchange" /></Item>
        <Item title="Messages=Спам"><T.Messages tab="spam" /></Item>
        <Item title="Messages=Empty State"><T.Messages empty /></Item>
        <Item title="Чат с пользователем"><T.Chat /></Item>
        <Item title="Чат-бот"><T.ChatBot /></Item>
        <Item title="Служба заботы"><T.SupportChat /></Item>
      </div>
      <h2 className="sc-h">Галерея · gallery/galereya</h2>
      <div className="tplsc__row">
        <Item title="Вертикальная, Backdrop"><T.Gallery /></Item>
        <Item title="Вертикальная, Скрыть интерфейс"><T.Gallery hideUi /></Item>
        <Item title="Горизонтальная"><T.Gallery orientation="horizontal" /></Item>
      </div>
      <h2 className="sc-h">Пейволы · paywalls</h2>
      <div className="tplsc__row">
        <Item title="Пейвол _ new, Selected=Basic"><T.Paywall /></Item>
        <Item title="Пейвол _ new, Selected=Gold"><T.Paywall tier="gold" /></Item>
        <Item title="Пейвол _ new, Selected=Premium"><T.Paywall tier="premium" /></Item>
        <Item title="Пейвол _ лк"><T.PaywallCabinet /></Item>
        <Item title="Сверхлимит"><T.OverLimit /></Item>
        <Item title="Выбор кабинета"><T.CabinetOffer /></Item>
        <Item title="Выбор кабинета, Тип=Продавец"><T.PublishCabinet /></Item>
        <Item title="Выбор кабинета, Тип=Дилер"><T.PublishCabinet type="dealer" /></Item>
      </div>
      <h2 className="sc-h">Оплата и промо · payment-sheets, promo</h2>
      <div className="tplsc__row">
        <Item title="Оплата, Тип=ТОП"><T.PaymentSheet /></Item>
        <Item title="Оплата, Тип=VIP, со счёта"><T.PaymentSheet service="vip" methods={false} /></Item>
        <Item title="Оплата, Тип=Сверхлимит"><T.PaymentSheet service="overlimit" method="kaspi" /></Item>
        <Item title="Оплата, Успех"><T.PaymentSheet success /></Item>
        <Item title="Сверхлимит, не оплачено"><T.PaymentSheet service="overlimit-unpaid" /></Item>
        <Item title="Способы оплаты"><T.PaymentMethodsSheet /></Item>
        <Item title="Акция на продвижение"><T.PromoSheet /></Item>
      </div>
      <h2 className="sc-h">Kolesa Plus · kolesa-plus</h2>
      <div className="tplsc__row">
        <Item title="Подписка Kolesa Plus"><T.KolesaPlus /></Item>
        <Item title="Plus active"><T.KolesaPlus active /></Item>
        <Item title="Преимущество: изменение цены"><T.PlusFeatureSheet /></Item>
        <Item title="Преимущество: частные продавцы"><T.PlusFeatureSheet feature="private-sellers" /></Item>
      </div>
    </div>
  )
}
