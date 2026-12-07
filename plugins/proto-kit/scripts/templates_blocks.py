"""Код в ките для шаблонов по id каталога (в основном блоки-сабкомпоненты).

Дополняет IMPLEMENTED из build_templates_catalog.py (там — по ключу Figma). Формат записи:
  "id": C("T.Component", "Папка", props={...}, data="...", unsupported=[...])
props: ось/свойство Figma → {"prop": имя пропа, "map": {значение Figma: значение пропа}}; без map — boolean как есть.
prop "*": значение map — готовые JSX-атрибуты (одна ось Figma задаёт несколько пропов).
unsupported: значения вариантов, которые в ките рисуются вариантом по умолчанию (сказать дизайнеру в отчёте).
"""


def C(component, folder, props=None, data=None, unsupported=None, file=None):
    d = {"component": component, "implemented": True, "file": file or f"kit/src/templates/{folder}/index.tsx"}
    if props:
        d["props"] = props
    if data:
        d["data"] = data
    if unsupported:
        d["unsupported"] = unsupported
    return d


def P(prop, mapping=None):
    return {"prop": prop, "map": mapping} if mapping else {"prop": prop}


AD = "Ad"
ADB = "kit/src/templates/Ad/blocks.tsx"
SC = "kit/src/steppe/Card/index.tsx"
FB = "kit/src/templates/Filter/blocks.tsx"
MB = "kit/src/templates/Messages/blocks.tsx"
FAB = "kit/src/templates/Favorites/blocks.tsx"
CB = "kit/src/templates/Cabinet/blocks.tsx"
GB = "kit/src/templates/Gallery/blocks.tsx"
AB = "kit/src/templates/Auth/blocks.tsx"
SPB = "kit/src/templates/SuccessPosting/blocks.tsx"
PWB = "kit/src/templates/Paywalls/blocks.tsx"
MOB = "kit/src/templates/Monetization/blocks.tsx"
BN_CONTENT = {"Desctiption": P("*", {"True": 'description="Онлайн-одобрение за 10 минут и минимум документов"', "False": ""}), "Button": P("*", {"True": 'button="Смотреть технику"', "False": ""}),
              "Brand Label Bottom": P("brandBottom", {"True": True, "False": False}), "Inverse": P("inverse", {"True": True, "False": False})}
PLUS_F = {"Изменение цены": "price-history", "Ниже средней": "below-average", "От частных": "private-sellers", "Реклама": "no-ads", "Скрытие объявлений": "hide-ads-count",
          "Уведомления": "notifications", "свежие объявления": "fresh-ads", "отчёты": "reports"}
TIER = {"Start": "start", "Basic": "start", "Gold": "gold", "Premium": "premium"}
PROMO = {"Hot": "hot", "Renewal": "renewal", "Top": "top", "VIP": "vip", "Auto-renewal": "auto-renewal", "Пакет x5": "pack-x5", "Пакет x10": "pack-x10"}
SECT = {"На сайте": "site", "У модератора": "moderation", "В архиве": "archive", "В неоплаченных": "unpaid", "В черновиках": "drafts", "Удалённые": "deleted"}

BY_ID = {
    # ── Страница объявления: экраны
    "ad/obyavlenie-resale": C("T.Ad", AD, props={"Backdrop call": P("backdropCall")}, data='type="resale"'),
    "ad/obyavlenie-novye-avto": C("T.Ad", AD, data='type="new"'),
    "ad/obyavlenie-mototekhnika": C("T.Ad", AD, data='type="moto"'),
    "ad/obyavlenie-komtrans-diler": C("T.Ad", AD, data='type="commercial-dealer"'),
    "ad/obyavlenie-komtrans-chastnik": C("T.Ad", AD, data='type="commercial"'),
    "ad/obyavlenie-vodnyy-transport": C("T.Ad", AD, data='type="water"'),
    "ad/obyavlenie-predprosmotr-iz-lk": C("T.Ad", AD, props={"Автокредит доступен": P("loanAvailable")}, data='type="preview-cabinet"'),
    "ad/obyavlenie-predprosmotr-iz-izbrannoe": C("T.Ad", AD, props={"Автокредит доступен": P("loanAvailable")}, data='type="preview-favorites"'),
    # ── Страница объявления: блоки
    "ad/avtokredit": C("T.AdLoan", AD, file=ADB, props={"Состояние": P("state", {
        "Рассчитать кредит": "calc", "New калькулятор": "calculator", "OLD Кредитный калькулятор": "calculator", "Авто в залоге": "owner",
        "Частник Автокредит одобрен": "approved", "Resale Автокредит одобрен": "approved-visit",
        "Частник Запись в отделение": "booked", "Resale Запись в отделение": "booked", "Спецсегмент": "kaspi"})}, data="monthly, downPayment, price"),
    "ad/kharakteristiki": C("T.AdSpecs", AD, file=ADB, props={"История авто": P("history")},
                            data="specs — по категории из adSpecsByCategory (cars, moto, commercial, water) или свои пары [название, значение]"),
    "ad/optsii-i-kharakteristiki": C("T.AdSpecsLink", AD, file=ADB),
    "ad/optsii-i-kharakteristiki-set": C("T.AdSpecsLink", AD, file=ADB),
    "ad/tekhnicheskie-kharakteristiki": C("T.AdSpecsLink", AD, file=ADB, data='label="Технические характеристики"'),
    "ad/est-stranitsa-dilera": C("T.AdDealerInfo", AD, file=ADB, data="address, hours, link, button, stock — показываются те, что переданы"),
    "ad/tip-kartochki-prodavtsa": C("T.AdSellerType", AD, file=ADB, props={"Тип": P("type", {"Дилер": "dealer", "Профи": "parts", "Resale": "resale", "NEW Resale": "kolesa"})}),
    "ad/seller-card": C("T.AdSellerCard", AD, file=ADB, props={"Option": P("option", {"Business": "business", "Owner": "owner"})}),
    "ad/label": C("T.AdSellerType", AD, file=ADB, data="плашка над именем дилера: business.tag («Дилер», «Официальный дилер», «Проверенный дилер»)"),
    "ad/lable": C("T.AdLabel", AD, file=ADB, props={"State": P("type", {"Авто от Kolesa.kz": "resale", "История авто": "history", "Новая": "new"})}),
    "ad/rekomendatsii": C("T.AdRecsGrid", AD, file=ADB, data="title: Похожие объявления | Другие объявления дилера | Похожие авто от Kolesa.kz"),
    "ad/pokhozhie-obyavleniya": C("T.AdRecommendations", AD, file=ADB, data='title="Похожие объявления"'),
    "ad/pokhozhie-avto-ot-kolesa-kz": C("T.AdRecommendations", AD, file=ADB, data='title="Похожие авто от Kolesa.kz"'),
    "ad/drugie-obyavleniya-dilera": C("T.AdRecommendations", AD, file=ADB, data='title="Другие объявления дилера"'),
    "ad/istoriya-avto": C("T.AdCarHistory", AD, file=ADB, unsupported=["Вариант=Недоступна", "Вариант=запрос отправлен", "Вариант=Есть пакет", "Язык=kz"]),
    "ad/knopki-istoriya-avto": C("T.AdHistoryButtons", AD, file=ADB, unsupported=["State=Куплено"]),
    "ad/shkala": C("T.AdScale", AD, file=ADB, data="position — положение точки в % (меньше 50 — дешевле средней)"),
    "ad/srednyaya-tsena": C("T.AdAveragePrice", AD, file=ADB),
    "ad/knopki-cta": C("T.AdCta", AD, file=ADB, props={"Тип": P("type", {"Частник": "private", "Resale": "call", "Дилер": "dealer", "Часное из ЛК": "owner"})}),
    "ad/dlya-zapchastey": C("T.AdPartsFit", AD, file=ADB, props={"Состояние": P("expanded", {"Сокращенный": False, "Полный": True})}),
    "ad/kommentariy": C("T.AdComment", AD, file=ADB, props={"Комментарий": P("who", {"Дилера": "dealer", "Продавца": "seller"}), "Ещё": P("more")},
                        data="newCar — модель для «Баннер «О новом авто»» (пусто — без баннера)"),
    "ad/banner-o-novom-avto": C("T.AdNewCarBanner", AD, file=ADB),
    "ad/otzyv": C("T.AdReview", AD, file=ADB, props={"Состояние": P("photo", {"С фото": True, "Без фото": False})}),
    "ad/otzyvy-vladeltsev": C("T.AdReviews", AD, file=ADB, props={"2 отзыва": P("two"), "Кнопка «Все отзывы»": P("button"), "Link (N отзыва)": P("link")}),
    "ad/category": C("T.AdCategory", AD, file=ADB, unsupported=["State=Ремонт и услуги"]),
    "ad/avto": C("T.AdTopMain", AD, file=ADB, props={"Logo": P("brandLogo", {"Show": True, "Hide": False})}, data="badge, priceDrop (Resale скидка)"),
    "ad/top-main": C("T.AdTopMain", AD, file=ADB),
    "ad/proverennye-avto": C("T.AdBenefit", AD, file=ADB, data='type="checked"'),
    "ad/garantiya-ot-kolesa-kz": C("T.AdBenefit", AD, file=ADB, data='type="warranty"'),
    "ad/pervonachalnyy-vznos-ot-5": C("T.AdBenefit", AD, file=ADB, data='type="down-payment"'),
    "ad/preimushchestva-resale": C("T.AdResaleBenefits", AD, file=ADB, props={"Image + Subtitle": P("image", {"Yes": True, "No": False})}),
    "ad/futer": C("T.AdFooter", AD, file=ADB, props={"Property 1": P("cabinet", {"Футер": False, "Футер ЛК": True})}),
    "ad/shapka": C("T.AdHeader", AD, file=ADB, unsupported=["Состояние=Scroll"]),
    "ad/avto-dostupno-v-kredit": C("T.AdLoanAvailable", AD, file=ADB, props={"В залоге": P("pledge", {"Yes": True, "No": False})}),
    "ad/call": C("T.AdCallSheet", AD, file=ADB, props={"Property 1": P("type", {"_Backdrop call": "seller", "_Backdrop call resale": "dealer"})}),
    "ad/kontakt": C("T.AdContact", AD, file=ADB, props={"Property 1": P("type", {"Owner": "seller", "Resale": "dealer", "Security number": "protected"})}),
    "ad/izmenenie-tseny": C("T.AdPriceChange", AD, file=ADB, data="drop — сумма снижения (State=down); без drop — «Изменение цены PLUS»", unsupported=["State=up"]),
    "ad/resale-price-change": C("T.AdPriceChange", AD, file=ADB, unsupported=["State=Up"]),
    "ad/predlozheniya-dilera": C("T.AdDealerOffers", AD, file=ADB),
    "ad/avtokredit-rekomendatsii": C("T.AdLoanRecs", AD, file=ADB, props={"Кнопка": P("button")}),
    "ad/divayder": C("T.AdDivider", AD, file=ADB),
    "ad/akt-proverki": C("T.AdInspection", AD, file=ADB),
    "ad/platnye-uslugi": C("T.AdPaidServices", AD, file=ADB),
    # ── ЛК iOS и «Мои объявления iOS»
    "cabinet/lk-ios": C("T.CabinetIOS", "CabinetIOS", props={"Show Resale Реактивационный баннер": P("resaleBanner")}),
    "cabinet/moi-obyavleniya-ios": C("T.MyAdsIOS", "CabinetIOS", props={"Chapter": P("chapter", {
        "На сайте": "site", "У модератора": "moderation", "В архиве": "archive", "В неоплаченных": "unpaid", "Черновик": "draft", "Удалённые": "deleted"})}),
    "cabinet/card": C("T.MyAdIOSCard", "CabinetIOS", props={
        "Category": P("category", {"Легковые": "cars", "Мототехника": "moto", "Водный транспорт": "water", "Запчасти": "parts", "Коммерческие": "commercial", "Ремонт и услуги": "services"}),
        "Chapter": P("chapter", {"Удаленные": "deleted", "На сайте S": "site-s", "На сайте XL": "site-xl", "У модератора": "moderation", "В архиве (лимит)": "archive-limit",
                                 "В архиве": "archive", "В неоплаченых": "unpaid", "Черновик (full)": "draft-full", "Черновик (min)": "draft-min", "Черновик (year)": "draft-year", "Черновик (price)": "draft-price"})}),
    "cabinet/top-block": C("T.CabinetIOSTop", "CabinetIOS", data="name, phone", unsupported=["User type Seller/Dealer/Professional", "Companies", "Resale block"]),
    "cabinet/adverts-comp": C("T.CabinetIOSAdverts", "CabinetIOS", data="counts — счётчики разделов (булевы разделов показываются все)"),
    "cabinet/wallet-comp": C("T.CabinetIOSWallet", "CabinetIOS", data="balance, account"),
    "cabinet/resale-reaktivatsionnye-bannery": C("T.CabinetIOSResaleBanner", "CabinetIOS", data="title, price, image"),
    "cabinet/user-block": C("T.CabinetIOSUserBlock", "CabinetIOS", props={"User type": P("type", {"Profi/dealer": "dealer", "Default user": "default", "Seller": "seller"}), "Мои компании": P("companies")}, data="phone"),
    "cabinet/plus-block": C("T.CabinetIOSPlusBlock", "CabinetIOS", props={"State": P("active", {"Promo": False, "Active": True})}, data="until"),
    "cabinet/username": C("T.CabinetIOSUsername", "CabinetIOS", props={"State": P("empty", {"Empty": True, "Filled": False})}, data="name"),
    "cabinet/resale-status-banner": C("T.CabinetIOSResaleStatus", "CabinetIOS", data="image"),
    "cabinet/promotion-ios": C("T.CabinetPromotion", "Cabinet", file=CB, props={"Type": P("type", PROMO), "Stroke": P("stroke", {"No": False, "Yes": True})}),
    # ── ЛК Android: саб-компоненты (Cabinet/blocks.tsx)
    "cabinet/card-set": C("T.MyAdIOSCard", "CabinetIOS", props={
        "Type": P("category", {"Авто": "cars", "Авто/пу снаружи": "cars", "Мототехника": "moto", "Водный транспорт": "water", "Запчасти": "parts", "Коммерческие": "commercial", "Ремонт и услуги": "services"}),
        "Section": P("*", {"На сайте": 'platform="android" chapter="site-s"', "У модератора": 'platform="android" chapter="moderation"', "В архиве": 'platform="android" chapter="archive"',
                           "В неоплаченных": 'platform="android" chapter="unpaid"', "В черновиках": 'platform="android" chapter="draft-full"', "Удалённые": 'platform="android" chapter="deleted"'})},
        unsupported=["Fill у черновика — задайте chapter draft-min | draft-year | draft-price вручную", "Banners / Paychart / Promotion's icons / Limit reached (на сайте XL — chapter site-xl)"]),
    "cabinet/image": C("T.CabinetAdImage", "Cabinet", file=CB, props={"Photo": P("photo", {"Yes": True, "No": False}), "Price": P("price")}, unsupported=["Type заглушки (без фото всегда иконка авто)", "Version"]),
    "cabinet/adverts": C("T.CabinetAdverts", "Cabinet", file=CB, props={"Section": P("section", SECT), "Content": P("content", {"Yes": True, "No": False})}),
    "cabinet/tabs": C("T.CabinetTabs", "Cabinet", file=CB, props={"Selecred": P("selected", SECT), "В черновиках": P("drafts"), "В неоплаченных": P("unpaid"), "У модератора": P("moderation")}, data="counts"),
    "cabinet/promotion": C("T.CabinetPromotion", "Cabinet", file=CB, props={"Type": P("type", PROMO), "Stroke": P("stroke", {"No": False, "Yes": True}), "Сбросить просмотры": P("resetViews")}),
    "cabinet/label": C("T.CabinetUserLabel", "Cabinet", file=CB, props={"Type": P("type", {"Privat": "private", "Seller": "seller", "Professional": "professional", "Dealer": "dealer", "Profi": "profi"})}),
    "cabinet/paychart": C("T.CabinetPaychart", "Cabinet", file=CB, props={"Property 1": P("*", {str(i): "step={%d}" % i for i in range(1, 8)})}),
    "cabinet/paychart-set": C("T.CabinetTechPassport", "Cabinet", file=CB, props={"step": P("done", {"Add": False, "Done": True})}),
    "cabinet/plus-business": C("T.CabinetPlusBusiness", "Cabinet", file=CB, props={"Type": P("type", {"Disabled": "disabled", "Promo": "promo", "Active": "active"})}, data="until"),
    "cabinet/top-block-set": C("T.CabinetTop", "Cabinet", file=CB, props={"Type": P("type", {"Privat": "private", "Seller": "seller", "Dealer": "dealer"}), "Plus business": P("plusBusiness"), "Special offers": P("specialOffers"), "Companies": P("companies")}, data="name, phone, promocodes"),
    "cabinet/search-place": C("T.CabinetSearchPlace", "Cabinet", file=CB, props={"Placement": P("low", {"Default": False, "Very down": True})}),
    "cabinet/head": C("T.CabinetHead", "Cabinet", file=CB, props={"Type": P("resale", {"Default": False, "Resale": True})}),
    "cabinet/icons": C("T.CabinetIcons", "Cabinet", file=CB, props={"Number": P("many", {"Many": True, "One": False})}),
    "cabinet/banners": C("T.CabinetBanners", "Cabinet", file=CB, props={"Number": P("many", {"Many": True, "One": False})}),
    "cabinet/banner": C("T.CabinetBanner", "Cabinet", file=CB, data="kind: expiring | low-views"),
    "cabinet/title": C("T.CabinetTitle", "Cabinet", file=CB, props={"Type": P("edit", {"Name": False, "Edit": True})}, data="name"),
    "cabinet/main-info": C("T.CabinetMainInfo", "Cabinet", file=CB, props={"Label and experience": P("label"), "Experience": P("experience")}, data="name, type"),
    "cabinet/wallet": C("T.CabinetWallet", "Cabinet", file=CB, data="balance, account"),
    "cabinet/controls": C("T.CabinetControls", "Cabinet", file=CB, props={"Search": P("search")}),
    "cabinet/resale-banner": C("T.CabinetResaleBanner", "Cabinet", file=CB, data="image"),
    # ── Пейволы: саб-компоненты «Новый пейвол», «Пейвол в ЛК», «Сверхлимит» (Basic = tier start)
    "paywalls/mockup": C("T.PaywallMockup", "Paywalls", file=PWB, props={"Type": P("tier", TIER), "Size": P("small", {"Big": False, "Small": True})}),
    "paywalls/item": C("T.PaywallItem", "Paywalls", file=PWB, props={"State": P("*", {"Default": "", "Pressed": "pressed", "Selected": "selected"})}, data="title, price, note"),
    "paywalls/header": C("T.PaywallHeader", "Paywalls", file=PWB, props={"Property 1": P("type", {"Подача": "posting", "Лк": "cabinet"})}, data="tier — цвет фона, title"),
    "paywalls/package": C("T.PaywallPackage", "Paywalls", file=PWB, props={"Selected": P("*", {"1": "selected={0}", "2": "selected={1}", "3": "selected={3}"}), "Type": P("tier", TIER), "7 дней": P("sevenDays")}),
    "paywalls/cards": C("T.PaywallCards", "Paywalls", file=PWB, props={"Property 1": P("*", {"Basic": 'tier="start"', "Gold": 'tier="gold"', "Premium": 'tier="premium"', "Muted": "muted"})}),
    "paywalls/card": C("T.CabinetOfferCard", "Paywalls", props={"Property 1": P("type", {"Frame 27299": "seller", "Frame 27306": "dealer"})}),
    "paywalls/bg": C("T.PaywallBg", "Paywalls", file=PWB, props={"Property 1": P("tier", TIER)}),
    "paywalls/type-select": C("T.PaywallTypeSelect", "Paywalls", file=PWB, props={"Selected": P("tier", {"1": "start", "2": "gold", "3": "premium"})}),
    "paywalls/button": C("T.PaywallButton", "Paywalls", file=PWB, props={"Buttons": P("two", {"One": False, "Two": True})}, data="tier — текст кнопки"),
    "paywalls/block": C("T.PaywallBlock", "Paywalls", file=PWB, data="tier, selected"),
    "paywalls/shadow": C("T.PaywallShadow", "Paywalls", file=PWB),
    "paywalls/3-in-1": C("T.PaywallLk3in1", "Paywalls"),
    "paywalls/top": C("T.PaywallLkTop", "Paywalls", props={"7 дней / 14 топов": P("sevenDays")}),
    "paywalls/item-comp": C("T.PaywallLkItem", "Paywalls", props={"Separator": P("separator")}, data="title, subtitle, price"),
    "paywalls/vip-and-hot": C("T.PaywallLkVipHot", "Paywalls"),
    "paywalls/auto": C("T.PaywallLkAuto", "Paywalls", data="on, price"),
    # ── Способы оплаты: саб-компоненты боттомшитов (Monetization/blocks.tsx)
    "payment-sheets/top-content-2": C("T.PayTopContent", "Monetization", file=MOB, props={"Type": P("type", {"Сверхлимит оплачен": "overlimit-paid", "Услуга подключена": "service-on", "Объявление продлено": "renewed",
        "Способы оплаты": "methods", "Пополнение": "top-up", "Предчек и оплата": "precheck"})}, unsupported=["булево «Способы оплаты» (список показывается всегда)"]),
    "payment-sheets/usluga-2": C("T.PayService", "Monetization", file=MOB, props={"Type": P("type", {"Описание": "description", "Описание + чекбокс": "checkbox", "Плашка": "bubble", "Сверхлимит": "overlimit"})}, data="title, price, description"),
    "payment-sheets/oplata-na-storone": C("T.PayExternal", "Monetization", file=MOB, props={"Property 1": P("kaspi", {"Оплата выбранным способом": False, "Каспи": True})}),
    "payment-sheets/bubble": C("T.PayBubble", "Monetization", file=MOB, props={"Type": P("icons", {"With icons": True, "Without icons": False})}, data="subtitle, items"),
    "payment-sheets/button-set": C("T.PayButtonSet", "Monetization", file=MOB, props={"Type": P("kaspi", {"Kaspi": True, "Primary": False}), "2 button": P("two")}, data="price"),
    "payment-sheets/icons": C("T.PayIcons", "Monetization", file=MOB, props={"Number": P("many", {"Many": True, "One": False})}),
    "payment-sheets/line": C("T.PayLine", "Monetization", file=MOB, props={"Icon": P("icon", {"Yes": True, "No": False}), "Price": P("showPrice")}, data="text, price"),
    "payment-sheets/card": C("T.PayAdCard", "Monetization", file=MOB, props={"Size": P("size", {"M": "m", "S": "s"}), "Icon": P("icon")}, data="title, image"),
    "payment-sheets/metody-oplaty": C("T.PayMethods", "Monetization", file=MOB, data="value"),
    "payment-sheets/placeholder": C("T.PayPlaceholder", "Monetization", file=MOB),
    "payment-sheets/banner": C("T.PayBanner", "Monetization", file=MOB, data="price"),
    # ── Боттомшиты (BottomSheets)
    "bottom-sheets/bottom-sheet-layout": C("T.BottomSheetLayout", "BottomSheets", props={"Выравнивание": P("align", {"Центр": "center", "Слева": "left"}),
        "Тип изображения": P("*", {"Сверху": 'image="top"', "Снизу": 'image="bottom"', "Сверху full": 'image="top-full"', "—": ""}), "Carousel": P("carousel"), "Close icon": P("close")},
        data="title, description, media (своё изображение), button, children", unsupported=["Изображение=No — просто не передавайте image"]),
    "bottom-sheets/carousel": C("T.SheetCarousel", "BottomSheets", props={"Selected": P("*", {str(i): "selected={%d}" % i for i in range(1, 8)})}),
    "bottom-sheets/dots": C("T.SheetDots", "BottomSheets", props={"State": P("current", {"Current": True, "Default": False})}),
    "bottom-sheets/preview-frame-2": C("T.SheetAdPreview", "BottomSheets", data="status, title, price, image"),
    "bottom-sheets/content-boto-4": C("T.SheetRestoreHero", "BottomSheets", data="title, price, image"),
    "bottom-sheets/bottom-sheet-img": C("T.SheetImage", "BottomSheets"),
    "bottom-sheets/content": C("T.SheetLeasing", "BottomSheets"),
    "bottom-sheets/content-comp": C("T.SheetTrust", "BottomSheets", data="title, price"),
    "bottom-sheets/3-v-1": C("T.Sheet3in1", "BottomSheets", data="price"),
    "bottom-sheets/content-info": C("T.SheetPriceHistory", "BottomSheets", data="title, subtitle"),
    "bottom-sheets/conten": C("T.SheetNotifications", "BottomSheets", data="value, night"),
    # ── Баннеры (Banners)
    "banners/left-content": C("T.BannerContent", "Banners", props=BN_CONTENT),
    "banners/right-content": C("T.BannerContent", "Banners", props=BN_CONTENT, data='title; side="right"'),
    "banners/banner": C("T.Banner", "Banners", props={"Brand Label Top": P("brandTop", {"True": True, "False": False}), "Content Absolute": P("absolute", {"True": True, "False": False}),
        "Illustration Size": P("illustration", {"Small": "small", "Medium": "medium", "Large": "large"})}, data="title, description, button, image, background"),
    "banners/banner-comp": C("T.Banner", "Banners", data="title, description, button, image"),
    "banners/illustration": C("T.BannerIllustration", "Banners", props={"Size": P("size", {"Small": "small", "Medium": "medium", "Large": "large"})}, data="src"),
    "banners/illustration-set": C("T.BannerIllustration", "Banners", props={"Size": P("size", {"Small": "small", "Medium": "medium", "Large": "large"})}, data="src"),
    "banners/brand-label": C("T.BannerBrandLabel", "Banners", data="name"),
    "banners/content": C("T.BannerSaleContent", "Banners", props={"Language": P("lang", {"RU": "ru", "KZ": "kz", "EN": "en"}), "Subtitle": P("subtitle"), "Button": P("button")}),
    "banners/sale": C("T.BannerSale", "Banners"),
    "banners/with-button": C("T.BannerPromo", "Banners", data="title, button, image"),
    # ── Kolesa Plus: саб-компоненты (Monetization/blocks.tsx)
    "kolesa-plus/function-description": C("T.PlusFunctionDescription", "Monetization", file=MOB, props={"вид": P("feature", PLUS_F)}),
    "kolesa-plus/banner-plus": C("T.PlusBanner", "Monetization", file=MOB, props={"Статус": P("active", {"active": True, "inactive": False}), "Платформа": P("web", {"Android": False, "web": True})}, data="until"),
    "kolesa-plus/image-content": C("T.PlusImageContent", "Monetization", file=MOB, props={"Property 1": P("feature", {"1": "below-average", "2": "private-sellers", "3": "hide-ads-count", "4": "fresh-ads",
        "5": "notifications", "6": "price-history", "7": "no-ads", "8": "price-history", "История авто": "reports"})}),
    "kolesa-plus/carousel": C("T.PlusCarousel", "Monetization", file=MOB, props={"Selected": P("*", {str(i): "selected={%d}" % i for i in range(1, 9)})}),
    "kolesa-plus/dots": C("T.PlusDots", "Monetization", file=MOB, props={"State": P("current", {"Current": True, "Default": False})}),
    "kolesa-plus/bg": C("T.PlusBg", "Monetization", file=MOB),
    "kolesa-plus/preimushchestva": C("T.PlusAdvantage", "Monetization", file=MOB, props={"Label": P("label")}, data="icon, text"),
    # ── Сторис, галерея, авторизация, онбординг
    "stories/horisontal-steps": C("T.StorySteps", "Stories", props={"кол-во степов": P("*", {str(i): "count={%d}" % i for i in range(1, 6)})}, data="current"),
    "stories/step": C("T.StoryStep", "Stories", props={"Состояние": P("on", {"on": True, "off": False})}),
    "stories/navigation-bar": C("T.StoryNavBar", "Stories", data="count, current"),
    "stories/text-content": C("T.StoryText", "Stories", data="label, title, points"),
    "stories/image": C("T.StoryImage", "Stories", data="src"),
    "stories/bottom-bar": C("T.StoryBottomBar", "Stories", data="button"),
    "gallery/knopki": C("T.GalleryButtons", "Gallery", file=GB, props={"Состояние": P("type", {"Позвонить": "call", "Написать и позвонить": "write-call", "Рассчитать кредит": "credit"})}),
    "gallery/kontent": C("T.GalleryContent", "Gallery", file=GB, props={"Состояние": P("type", {"Обратный звонок": "callback", "Калькулятор": "calculator", "Часный продавец": "private"}), "З/П проект в Kaspi.kz": P("kaspiSalary")}),
    "gallery/backdrop": C("T.GalleryBackdrop", "Gallery", file=GB, props={"Вариант": P("variant", {"Калькулятор": "calculator", "Контакты": "contacts", "Обратный звонок": "callback"})}),
    "gallery/navigation-bar": C("T.GalleryNavBar", "Gallery", file=GB, data="index, total"),
    "gallery/kontakty": C("T.GalleryContacts", "Gallery", file=GB, props={"Кнопки": P("buttons"), "Платёж в месяц": P("showMonthly"), "Цена": P("showPrice"), "Год выпуска": P("showYear")}, data="title, year, price, monthly"),
    "auth/smena-parolya": C("T.AuthPasswordChange", "Auth", file=AB, props={"Property 1": P("state", {"Пустой": "empty", "Ошибки": "errors", "Надежность низкая": "weak", "Надежность высокая": "strong"})}),
    "auth/pole-koda": C("T.AuthCodeField", "Auth", file=AB, props={"Property 1": P("state", {"Пусто": "empty", "Ввод": "typing", "Отправить повторно": "resend", "Ввод нового пароля": "new-password"})}, data="phone, resendIn"),
    "auth/input-container": C("T.AuthInputContainer", "Auth", file=AB, props={"Property 1": P("state", {"Пустой": "empty", "Активный": "focus", "Ввод": "typing", "Variant4": "password", "Variant5": "password-filled"})}, data="phone"),
    "auth/vvod-nomera": C("T.AuthKeyboard", "Auth", file=AB, props={"error": P("error", {"no": False, "yes": True})}, data="message"),
    "auth/vvod-parolya": C("T.AuthKeyboard", "Auth", file=AB, props={"Error": P("error", {"no": False, "yes": True})}, data="message"),
    "auth/vvod-koda": C("T.AuthKeyboard", "Auth", file=AB, props={"Error": P("error", {"no": False, "yes": True})}, data="message"),
    "onboarding/screen": C("T.OnboardingScreen", "Onboarding", props={"State": P("state", {"Search": "search", "Cars from Kolesa.kz": "kolesa-cars", "Car loan online": "loan", "Reviews": "reviews", "News and stories": "news"}),
        "Language": P("lang", {"RU": "ru", "KZ": "kz", "EN": "en"})}),
    # ── Саксессы, результат, ошибки, промо, карточки
    "success-posting/card-preview": C("T.SuccessCardPreview", "SuccessPosting", file=SPB, props={"Type": P("tier", {"Start": "start", "Gold": "gold", "Premium": "premium"}), "Promo icon": P("promoIcon"), "favorites": P("favorites")}, data="title, price, city, image"),
    "success-posting/imageplaceholder": C("T.SuccessImagePlaceholder", "SuccessPosting", file=SPB, props={"size": P("size", {"s": "s", "m": "m", "l": "l"})}),
    "success-posting/miniatuyura": C("T.SuccessMiniature", "SuccessPosting", file=SPB, props={"Type": P("type", {"Авто": "cars", "Запчасть": "parts", "Мототехника": "moto", "Коммерческая": "commercial", "Водный транспорт": "water", "Услуги": "services"}), "Service icon": P("serviceIcon")}),
    "success-posting/image": C("T.SuccessImage", "SuccessPosting", file=SPB, data="src"),
    "result/image": C("T.ResultImage", "SuccessScreen", props={"Property 1": P("kind", {"Check": "check", "Error": "error", "Warring": "warning"})}),
    "result/tip-oshibki": C("T.ResultContent", "SuccessScreen", props={"Subtitle": P("subtitle")}, data="kind, title, text"),
    "errors/tip-oshibki": C("T.ErrorContent", "ErrorScreen", props={"State": P("type", {"Нет интернета": "no-internet", "500": "500", "404": "404", "403": "403"}), "Adaptive-space": P("adaptive")}, unsupported=["State=Legasy (старая иллюстрация) — используйте 500"]),
    "promo/promo": C("T.PromoCard", "Monetization", data="price"),
    "promo/function-description": C("T.PromoDescription", "Monetization", data="price, title, text"),
    "cards/top-content": C("Steppe.CardTopContent", None, file=SC, props={"Property 1": P("photos", {"Default": "many", "1 photo": "one", "No photo": "none", ".Photo": "one"}),
        "Stete": P("position", {"First photo": "first", "Middle photo": "middle", "Last photo": "last", "Default": "first", "No photo": "first"}), "Type": P("type", {"Start": "start", "Gold": "gold", "Premium": "premium"})}, data="images"),
    "cards/image": C("Steppe.CardImage", None, file=SC, props={"Size": P("size", {"Start": "start", "Gold": "gold", "Premium": "premium"})}, data="src (без src — заглушка)", unsupported=["Type Place holder / Full screen / Small place holder / Full holder — все дают заглушку"]),
    # ── Карточка объявления (Steppe.Card) и её саб-компоненты
    "cards/card": C("Steppe.Card", None, file=SC, props={
        "Type": P("type", {"Base": "base", "Gold": "gold", "Premium": "premium", "VIP": "vip"}), "Skeleton": P("skeleton", {"Yes": True, "No": False}),
        "Price change": P("priceDown"), "City": P("city"), "Buttons": P("buttons"), "Labels": P("labels"), "Monthly payment": P("monthly")},
        data="Type=Column card → Steppe.ColumnCard (Subtype Default | Default invers | With backing → subtype default | inverse | backing)"),
    "cards/main-info": C("Steppe.CardMainInfo", None, file=SC, props={"Изменение цены": P("priceDown"), "Кредит": P("monthly")}, unsupported=["В архиве", "Первый взнос"]),
    "cards/parameters": C("Steppe.CardParameters", None, file=SC, props={"Property 1": P("onOrder", {"To order": True, "Default": False}), "Type": P("oneLine", {"Bottom": True, "Right": False})}),
    "cards/labels": C("Steppe.CardLabels", None, file=SC, props={"Белые лейблы": P("background", {"Yes": "gray", "No": "white"})},
        data="labels: [{text, kind: new | dealer | history}] — булевы лейблов задают список"),
    "cards/down-payment": C("Steppe.CardDownPayment", None, file=SC, props={"Белый лейбл": P("background", {"Yes": "gray", "No": "white"})}),
    "cards/buttons": C("Steppe.CardButtons", None, file=SC, unsupported=["Type Dealer", "Type Resale"]),
    "cards/like": C("Steppe.CardLike", None, file=SC, props={"State": P("liked", {"Active": True, "Default": False})}),
    "cards/icons": C("Steppe.CardIcons", None, file=SC, props={"Number": P("services", {"Many": "['crystal','crown','cup','top','fire']", "One": "['up']"})}),
    "cards/bottom-content": C("Steppe.CardBottom", None, file=SC, data="Promotion=false → services={false}", unsupported=["Separator off"]),
    # ── Листинг: выдача и разделы (T.Listing) и блоки
    "listing/vydacha-legkovykh": C("T.Listing", "Listing", props={"Тип": P("results", {"Хотлистинг": "hot", "С фильтрами": "filters"})}, data='preset="cars"'),
    "listing/razdel-mashiny": C("T.Listing", "Listing", props={"Chapter": P("*", {"Раздел Машины": 'preset="cars"', "Skeleton": 'state="skeleton"', "No internet connection": 'state="offline"', "Новое авто": 'preset="new-cars"', "Авто в кредит": 'preset="loan"'})}),
    "listing/razdely": C("T.Listing", "Listing", props={"Sections": P("preset", {"Машины": "cars", "Ремонт и услуги": "services", "Запчасти": "parts", "Коммерческие": "commercial", "Мототехника": "moto"})}),
    "listing/razdel-kommercheskaya-tekhnika": C("T.Listing", "Listing", props={"Chapter": P("*", {"Комм-ская техника": 'preset="commercial"', "Хотлистинг": 'preset="commercial"', "С фильтрами": 'preset="commercial" results="filters"',
        "Комм-ская техника полная": 'preset="commercial"', "Комм-ская техника половина": 'preset="commercial"', "No internet connection": 'preset="commercial" state="offline"', "Skeleton": 'preset="commercial" state="skeleton"'})},
        unsupported=["карточки «в кредит · 351 077 ₸/мес» (полная/половина) рисуются обычными карточками"]),
    "listing/razdel-remont-i-uslugi-vydacha": C("T.Listing", "Listing", props={"Chapter": P("*", {"Ремонт и услуги": 'preset="services"', "Хотлистинг": 'preset="services"', "С фильтрами": 'preset="services" results="filters"', "No internet connection": 'preset="services" state="offline"', "Skeleton": 'preset="services" state="skeleton"'})}),
    "listing/razdel-mototekhnika-vydacha": C("T.Listing", "Listing", props={"Property 1": P("*", {"Default": 'preset="moto"', "Хотлистинг": 'preset="moto"', "С фильтрами": 'preset="moto" results="filters"', "No internet connection": 'preset="moto" state="offline"', "Skeleton": 'preset="moto" state="skeleton"'})}),
    "listing/zapchasti": C("T.Listing", "Listing", props={"Categories": P("*", {"Категории": 'preset="parts"', "No internet connection": 'preset="parts" state="offline"', "Skeleton": 'preset="parts" state="skeleton"', "Запчасти": 'preset="parts-category"',
        "Шины": 'preset="tires"', "Авто на разбор": 'preset="dismantle"', "Магазины и авторазборы": 'preset="shops"', "Аксессуары и мультмедиа": 'preset="accessories"', "Масла и автохимия": 'preset="oils"'})}),
    "listing/vydacha-zapchasti-kategoriya": C("T.Listing", "Listing", props={"Categories 2": P("*", {"Запчасти": 'preset="parts-category"', "Автозапчасти": 'preset="parts-category" title="Автозапчасти"', "Автозапчасти 2": 'preset="parts-category" title="Автозапчасти"',
        "Хотлистинг": 'preset="parts-category"', "С фильтрами": 'preset="parts-category" results="filters"', "Запчасти на коммерческие": 'preset="parts-category" title="Запчасти на коммерческие"', "Мотозапчасти": 'preset="parts-category" title="Мотозапчасти"'})}),
    "listing/vydacha-shiny-i-diski-kategoriya": C("T.Listing", "Listing", props={"Categories 3": P("*", {"Шины и диски": 'preset="tires"', "Хотлистинг": 'preset="tires"', "С фильтрами": 'preset="tires" results="filters"'})}),
    "listing/vydacha-magaziny-i-avtorazbory": C("T.Listing", "Listing", props={"Categories 5": P("*", {"Магазины и авторазборы": 'preset="shops"', "Хотлистинг": 'preset="shops"', "С Фильтрами": 'preset="shops" results="filters"'})}),
    "listing/vydacha-avto-na-razbor": C("T.Listing", "Listing", props={"Categories 4": P("*", {"Хотлистинг": 'preset="dismantle"', "С фильтрами": 'preset="dismantle" results="filters"'})}),
    "listing/vydacha-aksessuary-i-multmedia": C("T.Listing", "Listing", props={"Categories 6": P("*", {"Хотлистинг": 'preset="accessories"', "С фильтрами": 'preset="accessories" results="filters"'})}),
    "listing/vydacha-masla-i-avtokhimiya": C("T.Listing", "Listing", props={"Categories 7": P("*", {"Хотлистинг": 'preset="oils"', "С фильтрами": 'preset="oils" results="filters"'})}),
    "listing/recommendations": C("T.ListingRecommendations", "Listing", props={"State": P("variant", {"Autocredit": "autocredit", "Resale": "resale", "Resale accent": "resale-accent"}),
        "Subtitle": P("subtitle", {"false": "false"}), "Button": P("button"), "Icon left": P("iconLeft"), "Icon right": P("iconRight")}),
    "listing/button-see-all": C("T.ListingSeeAll", "Listing", props={"State": P("variant", {"Blue": "blue", "Gray": "gray", "Transparent": "transparent"})}),
    # ── Главная: блоки
    "home/net-interneta": C("T.HomeOffline", "Home", props={"Платформа": P("platform", {"IOS": "ios", "Android": "android"})}),
    "home/promo": C("T.HomePromo", "Home", props={"cостояние": P("photo", {"photo": True, "no photo": False})}),
    "home/recommendations": C("T.ListingRecommendations", "Listing", props={"Property 1": P("variant", {"Autocredit": "autocredit", "Resale": "resale", "Resale accent": "resale-accent"}),
        "больше 8": P("button"), "Subtitle": P("subtitle", {"false": "false"}), "Icon left": P("iconLeft")}),
    "home/button-see-all": C("T.ListingSeeAll", "Listing", props={"Property 1": P("variant", {"Blue": "blue", "Gray": "gray", "Transparent": "transparent"})}),
    "home/podborka": C("T.HomePodborka", "Home", props={"Property 1": P("lang", {"ru": "ru", "kz": "kz", "eng": "eng"})}),
    "home/sar-loan": C("T.HomeLoanBanner", "Home", props={"State": P("state", {"Default": "default", "Recording": "recording"})}),
    "home/add": C("T.HomeAd", "Home", props={"Property 1": P("type", {"banner": "banner", "text": "text"})}),
    "home/kredit": C("T.HomeCreditBanner", "Home", props={"Property 1": P("lang", {"ru": "ru", "kz": "kz", "eng": "eng"})}),
    "home/net-interneta-snizhenie-tseny": C("T.HomePriceDrop", "Home"),
    # ── Фильтр: блоки (kit/src/templates/Filter/blocks.tsx)
    "filter/marka-model-pokolenie": C("T.FilterBrand", "Filter", file=FB, props={"Статус": P("status", {"Default": "empty", "с поколением": "generation", "Марка+модель": "brand"}),
        "поколение": P("showGeneration"), "ресейл button": P("resaleButton")}),
    "filter/nizhe-sredney-tseny-chastnye-prodavtsy": C("T.FilterBelowAvg", "Filter", file=FB, props={"статус": P("status", {"Default": "default", "Selected": "selected", "от частных продавцов": "private"})}),
    "filter/rasshirennye-filtry-reseyl": C("T.FilterExtendedResale", "Filter", file=FB, props={"Расширенный": P("open", {"Скрыть": False, "Показать": True})}),
    "filter/rasshirennye-filtry-mototsikly": C("T.FilterExtendedMoto", "Filter", file=FB, props={"Расширенные": P("open", {"скрыть": False, "Показать": True})}),
    "filter/chipsy-reseyl": C("T.FilterResaleChips", "Filter", file=FB, props={"Property 1": P("type", {"Город": "city", "Коробка/ кузов": "gearbox-body"})}),
    "filter/chipsy": C("T.FilterPriceChips", "Filter", file=FB, props={"Property 1": P("skeleton", {"Skeleton": True, "Default": False})}),
    "filter/dostupny-v-kredit": C("T.FilterCredit", "Filter", file=FB, props={"Property 1": P("selected", {"Default": False, "selected": True})}),
    "filter/istoriya-avto-rasshirennye": C("T.FilterHistory", "Filter", file=FB, props={"Property 1": P("open", {"Default": False, "open": True})}),
    "filter/ezhemesyachnyy-pervonachalnyy": C("T.FilterMonthlyDown", "Filter", file=FB),
    "filter/mototsikly": C("T.FilterMotoHeader", "Filter", file=FB, data="region"),
    "filter/blok": C("T.FilterMotoBlock", "Filter", file=FB),
    "filter/avto-ot-kolesa-kz": C("T.FilterKolesaAuto", "Filter", file=FB),
    "filter/god-tsena-kredit": C("T.FilterYearPrice", "Filter", file=FB),
    "filter/sostoyanie": C("T.FilterCondition", "Filter", file=FB, data="region"),
    "filter/chastniki-rastomozhka": C("T.FilterPrivate", "Filter", file=FB),
    "filter/separator": C("T.FilterSeparator", "Filter", file=FB),
    "filter/sticked": C("T.FilterSticky", "Filter", file=FB, data="count"),
    # ── ЛС: блоки (kit/src/templates/Messages/blocks.tsx; строка чата и поле ввода — index.tsx)
    "messages/chat-bot-set": C("T.MsgBotAvatar", "Messages", file=MB, props={"Вид бота": P("kind", {"Kolesa": "kolesa", "История авто": "car-history", "Служба заобты": "support", "Проверка отзывов": "reviews",
        "Проверка объявлений": "ads-check", "Подписка на поиск": "search", "Мои объявления": "my-ads", "Автокредит": "loan", "Авто от колеса": "kolesa-auto", "Выкуп": "buyout"})}),
    "messages/chat-bot-86-65094": C("T.ChatBotMessage", "Messages", file=MB, props={"Тип сообщения": P("type", {"Текст": "text", "Объявление": "ad", "Resale": "resale", "Подборки": "selection", "Кредит одобрен": "loan-approved"}),
        "Image": P("image"), "Заголовок": P("title"), "Описание": P("description")}, unsupported=["Тип сообщения8"]),
    "messages/left": C("T.MsgAvatar", "Messages", file=MB, props={"Online": P("online"), "State": P("state", {"Default": "default", "Long tap": "long-tap", "Select": "select"}), "Тип сообщения": P("type", {"Бот": "bot", "Сообщения": "messages"})}),
    "messages/right": C("T.MsgRight", "Messages", file=MB, props={"статус": P("status", {"Непрочитанное": "unread", "Закреплено": "pinned", "None": "none"})}),
    "messages/avtokredit": C("T.ChatLoanCard", "Messages", file=MB, props={"Одобрение от": P("from", {"частник": "private", "resale": "resale", "Одобрение": "booked"})}),
    "messages/chaty": C("T.ChatRow", "Messages", data="c: ChatPreview (Сообщение=Чат-бот → verified, avatar бота)"),
    "messages/empty-state": C("T.MessagesEmpty", "Messages", file=MB, props={"Property 1": P("tab", {"Основные": "main", "Обмен": "exchange", "Спам": "spam"}), "Show Button": P("button")}),
    "messages/kontent": C("T.MsgPreview", "Messages", file=MB, props={"Сообщение": P("kind", {"Text": "text", "Photo": "photo", "Audio": "audio", "Geo": "geo", "File": "file", "Link": "link"}), "2 строки": P("twoLines"), "Непрочитанное": P("read")}),
    "messages/prevyu-obyavleniya-v-zakrepe": C("T.PinnedAdPreview", "Messages", file=MB, props={"В архиве": P("archived"), "Тип объявления": P("removed", {"Default": False, "removed": True})}),
    "messages/tipy-knopok-v-ls": C("T.MsgButtons", "Messages", file=MB, props={"кнопки": P("type", {"active": "active", "no app": "no-app", "2 кнопки": "two"})}),
    "messages/obyavka": C("T.MsgAdMini", "Messages", file=MB, props={"Show Line": P("line"), "В архиве": P("archived"), "Описание": P("description", {"true": "строка описания", "false": "не передавать"})}, data="price={false} — без цены"),
    "messages/content": C("T.ChatFeed", "Messages", file=MB, data="warning, items"),
    "messages/navigation-tabs": C("T.MessagesTabs", "Messages", file=MB),
    "messages/tab": C("T.ChatInput", "Messages", data="placeholder"),
    # ── Избранное: блоки
    "favorites/image": C("T.FavIllustration", "Favorites", file=FAB, props={"Property 1": P("kind", {"Объявления": "ads", "Поиски": "searches", "Продавцы": "sellers", "Новости": "news"})}),
    "favorites/vector": C("T.FavIllustration", "Favorites", file=FAB, props={"Property 1": P("kind", {"Ad": "ads", "Search": "searches", "Store": "sellers", "Novosti": "news"})}),
    "favorites/badge": C("T.FavBadge", "Favorites", file=FAB, props={"Property 1": P("active", {"Default": False, "active": True})}),
    "favorites/uvedomleniya": C("T.FavNotifications", "Favorites", file=FAB, props={"Notification": P("on", {"On": True, "off": False})}),
    "favorites/empty-state": C("T.FavEmpty", "Favorites", file=FAB, props={"Show Button": P("button")}),
    "favorites/table-cell-favourites": C("T.FavSearchCell", "Favorites", file=FAB, props={"notification": P("notification")}),
    "favorites/favorite-search-item": C("T.FavSearchItem", "Favorites", file=FAB),
}
