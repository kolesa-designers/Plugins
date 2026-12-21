#!/usr/bin/env python3
"""Генератор manifest/templates.json — каталог шаблонов экранов (Templates).

Шаблоны — отдельный слой поверх ДС: экраны и блоки продуктов, собранные из компонентов
Steppe и новой ДС. Держим их отдельно от манифестов ДС (components.json, steppe.json).

Источник данных: scripts/data/templates_<библиотека>_scan.json — снимок Figma
(use_figma: все компоненты/наборы верхнего уровня на каждой странице файла шаблонов).
Здесь — только человеческая разметка: разделы, синонимы для поиска, флоу, устаревшее
и то, что уже свёрстано в ките (IMPLEMENTED).

Правим здесь, затем: python3 scripts/build_templates_catalog.py
"""
import json
import re
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent  # корень плагина: plugins/kolesa-design-buddy
OUT = ROOT / "manifest/templates.json"

# ---------------------------------------------------------------- библиотеки
LIBRARIES = {
    "kolesa": {
        "title": "Kolesa — 🏛 Templates 2.0",
        "figmaLibraryName": "🏛  Templates 2.0",
        "file": "y6jS12lk7TKj4gNIn0HyFx",
        "scan": "templates_kolesa_scan.json",
        "published": "templates_kolesa_published.json",
        "platform": "Android, 360 px (ЛК iOS — 375 px)",
    },
    "krisha": {
        "title": "Krisha — Krisha Templates 💛",
        "product": "Krisha.kz — недвижимость: продажа и аренда квартир, домов, коммерции; новостройки (ЖК), онлайн-бронирование",
        "figmaLibraryName": "Krisha Templates 💛",
        "file": "fwFOPg9iK9PGVonmaRmAcb",
        "scan": "templates_krisha_scan.json",
        "published": "templates_krisha_published.json",
        "platform": "Android, 360 px",
    },
    "avtoelon": {
        "title": "Avtoelon — Avtoelon Templates",
        "product": "Avtoelon.uz — авто в Узбекистане: легковые, грузовики, спецтехника, запчасти, услуги; цены в сумах и у.е., языки RU/UZ",
        "figmaLibraryName": "Avtoelon Templates",
        "file": "iM2r6QMdLFM83tmmKtewFf",
        "scan": "templates_avtoelon_scan.json",
        "published": "templates_avtoelon_published.json",
        "platform": "Android, 360 px",
    },
}
LIBRARIES["kolesa"]["product"] = "Kolesa.kz — авто в Казахстане: легковые, коммерческие, запчасти, ремонт и услуги"

# ---------------------------------------------------------------- разделы Kolesa
# страница Figma → (id раздела, название, id страницы, синонимы для поиска по смыслу)
SECTIONS = {
    "Главная": ("home", "Главная", "1:59904",
                ["главная", "главный экран", "домашняя", "home", "лента", "рекомендации", "категории"]),
    "Онбординг": ("onboarding", "Онбординг", "3111:77338",
                  ["онбординг", "onboarding", "первый запуск", "приветствие", "сторис онбординга"]),
    "Сторис": ("stories", "Сторис", "76:2040", ["сторис", "stories", "истории"]),
    "Личные сообщения": ("messages", "Личные сообщения", "1:137327",
                         ["лс", "личные сообщения", "сообщения", "чат", "чаты", "мессенджер", "чат-бот", "служба заботы", "поддержка"]),
    "Листинг": ("listing", "Листинг", "1:82335",
                ["листинг", "выдача", "результаты поиска", "список объявлений", "каталог", "раздел", "хотлистинг", "запчасти", "мототехника", "коммерческие", "ремонт и услуги"]),
    "Страница объявления": ("ad", "Страница объявления", "0:1",
                            ["страница объявления", "объявление", "карточка объявления", "детальная", "пдп", "advert", "легковые", "resale", "новые авто", "мото", "комтранс", "водный"]),
    "Галерея": ("gallery", "Галерея", "4160:9814", ["галерея", "фото объявления", "просмотр фото", "gallery"]),
    "Фильтр (легковые/ресейл/мотоциклы)": ("filter", "Фильтр", "1:82334",
                                           ["фильтр", "фильтры", "поиск", "параметры поиска", "легковые", "ресейл", "авто от колеса", "мотоциклы"]),
    "Избранное": ("favorites", "Избранное", "54:152106",
                  ["избранное", "избранные", "сохранённые", "лайки", "подписки", "сохранённые поиски", "продавцы", "новости"]),
    "Подача объявления": ("posting", "Подача объявления", "1:137328",
                          ["подача", "подать объявление", "разместить объявление", "создание объявления", "выбор категории", "posting"]),
    "Личный кабинет": ("cabinet", "Личный кабинет", "1:66993",
                       ["лк", "личный кабинет", "кабинет", "профиль", "мои объявления", "кошелёк", "продвижение", "profile"]),
    "Карточки объявлений": ("cards", "Карточки объявлений", "1:137326",
                            ["карточка объявления в выдаче", "карточка", "сниппет", "card", "vip", "gold", "premium"]),
    "Авторизация": ("auth", "Авторизация", "4604:19426",
                    ["авторизация", "вход", "логин", "регистрация", "телефон", "пароль", "код", "забыл пароль", "смена пароля"]),
    "Настройки": ("settings", "Настройки", "91:164740", ["настройки", "о приложении", "settings"]),
    "Пейволы": ("paywalls", "Пейволы", "34:54469",
                ["пейвол", "paywall", "тарифы", "пакеты", "сверхлимит", "выбор кабинета", "монетизация", "платное размещение"]),
    "Боттомшиты оплаты": ("payment-sheets", "Боттомшиты оплаты", "34:54470",
                          ["оплата", "боттомшит оплаты", "способы оплаты", "kaspi", "услуги", "топ", "vip", "горячие", "продление", "монетизация"]),
    "Промо экраны": ("promo", "Промо экраны", "1309:45583", ["промо", "промо-экран", "описание функции", "promo"]),
    "Саксессы": ("success-posting", "Саксессы", "65:114117",
                 ["саксесс", "success", "успешная подача", "объявление опубликовано", "после подачи"]),
    "Успех/ Предупреждение / Ошибка": ("result", "Успех / предупреждение / ошибка", "717:4818",
                                       ["экран успеха", "успех", "предупреждение", "результат"]),
    "Ошибки": ("errors", "Ошибки", "86:157398",
               ["ошибка", "ошибки", "нет интернета", "404", "500", "403", "заглушка"]),
    "Kolesa Plus": ("kolesa-plus", "Kolesa Plus", "884:834",
                    ["kolesa plus", "плюс", "подписка", "подписка plus", "преимущества"]),
    "Bottom sheets": ("bottom-sheets", "Bottom sheets", "2460:40002",
                      ["боттомшит", "bottom sheet", "шторка", "модалка снизу"]),
    "Баннера": ("banners", "Баннеры", "3471:40331", ["баннер", "баннеры", "banner", "реклама"]),
}

# Флоу: по смыслу запроса «весь флоу подачи» и т. п. Шаги — id шаблонов (см. ниже, tid()).
FLOWS = [
    {"id": "buyer", "title": "Путь покупателя",
     "synonyms": ["флоу покупателя", "покупка", "поиск авто", "от главной до объявления"],
     "steps": ["home/glavnaya", "filter/filtr-legkovye", "ad/obyavlenie-legkovye", "gallery/galereya"]},
    {"id": "posting", "title": "Подача объявления",
     "synonyms": ["флоу подачи", "подача", "разместить объявление", "продать авто"],
     "steps": ["auth/avtorizatsiya", "posting/podacha", "paywalls/peyvol-new", "payment-sheets/payment-sheet",
               "success-posting/success-podacha-avto-new"]},
    {"id": "cabinet", "title": "Личный кабинет",
     "synonyms": ["флоу кабинета", "лк", "мои объявления", "профиль"],
     "steps": ["cabinet/lk-android", "cabinet/moi-obyavleniya-ios", "ad/obyavlenie-predprosmotr-iz-lk",
               "paywalls/peyvol-lk", "settings/nastroyki-kabineta", "settings/o-prilozhenii"]},
    {"id": "auth", "title": "Авторизация",
     "synonyms": ["вход", "логин", "регистрация"], "steps": ["auth/avtorizatsiya"]},
    {"id": "messages", "title": "Сообщения",
     "synonyms": ["лс", "чаты", "переписка"],
     "steps": ["messages/chats-list", "messages/chat-s-polzovatelem", "messages/chat-bot", "messages/sluzhba-zaboty"]},
    {"id": "favorites", "title": "Избранное", "synonyms": ["избранное", "сохранённое"],
     "steps": ["favorites/izbrannye", "ad/obyavlenie-predprosmotr-iz-izbrannoe"]},
    {"id": "monetization", "title": "Монетизация",
     "synonyms": ["платные услуги", "продвижение", "оплата", "пейвол", "сверхлимит"],
     "steps": ["paywalls/peyvol-new", "paywalls/peyvol-lk", "paywalls/sverkhlimit", "paywalls/vybor-kabineta-tip",
               "payment-sheets/payment-sheet", "result/ekran-uspekha"]},
    {"id": "kolesa-plus", "title": "Kolesa Plus", "synonyms": ["плюс", "подписка"],
     "steps": ["kolesa-plus/podpiska-kolesa-plus", "kolesa-plus/bottom-sheet-preimushestva"]},
    {"id": "first-launch", "title": "Первый запуск",
     "synonyms": ["онбординг", "первое открытие приложения"],
     "steps": ["onboarding/onbording-default", "home/glavnaya", "stories/storis"]},
]

# ---------------------------------------------------------------- устаревшее
# Явно устаревшее (по названию и секциям файла). Не вставляем и не верстаем.
DEPRECATED_NAME = re.compile(r"\b(old|OLD)\b|_old$|deprecated|depricated", re.I)
DEPRECATED_SECTIONS = {"Архив", "Прежний пейвол", "Бэклог"}
DEPRECATED_EXTRA = {
    # ключ: причина
    "649bb3e02fd608f542eaca05a8f67266ff09c950": "Старая карточка в выдаче — актуальная: cards/card",
}
# Служебное, не шаблоны (комментарии, шаблоны-заготовки, свапы).
SKIP_NAMES = re.compile(r"^(comment|Swap frame|illustration template|brad label-template)$")

# Понятные id вместо безликих имён Figma («Screen», «Bottom sheet»).
ID_OVERRIDE = {
    "85dbf1729f129c2fb18c63107553300509ae4ed9": "messages/chats-list",        # Screen — список чатов
    "d8c98ce18245bcf44db384095d4337da6f582eee": "errors/error-screen",        # Screen — экран ошибки
    "05ce8f825fee9be00398ad6b7baf51f41a7846e8": "payment-sheets/payment-sheet",  # Bottom sheet, 20 типов услуг
    "7ce073d5cac6eda34b2ae66d24e918101513a441": "payment-sheets/payment-sheet-simple",
    "aca0fd0f3be0c2d1590f418b10a5aac220af3490": "promo/promo-sheet",
    "3cded36c5cadf77f2c5a94dcf9ab07e7d03a4f82": "paywalls/vybor-kabineta-tip",
}

# Ключ шаблона → компонент кита (заполняется по мере вёрстки, партиями).
# "code" как в манифестах ДС: component — экспорт из kit/src/templates, props — Figma → пропсы.
import sys as _sys
_sys.path.insert(0, str(Path(__file__).resolve().parent))
from templates_blocks import BY_ID as BLOCKS_BY_ID  # noqa: E402  код блоков по id каталога

IMPLEMENTED = {
    # Партия 1
    "92869b7b7f4da23014a1de73eb51fa6ea45615b2": {  # Главная
        "component": "T.Home", "implemented": True, "file": "kit/src/templates/Home/index.tsx",
        "props": {
            "State": {"prop": "state", "map": {"Default": "default", "Skeleton": "skeleton", "Что-то пошло не так": "error"}},
            "Property 1": {"prop": "state", "map": {"Главная": "default", "Skeleton": "skeleton", "Что-то пошло не так": "error"}},
            "Loan banner": {"prop": "loanBanner"}, "MTZ promo": {"prop": "mtzPromo"}, "Price drop": {"prop": "priceDrop"},
        },
        "data": "cards, categories, carousel, services, recommendations, stories, tabs — по умолчанию из макета",
    },
    "c0df343ad9fbdf0cdf91e7db530798f496b131b4": {  # Объявление_Легковые
        "component": "T.Ad", "implemented": True, "file": "kit/src/templates/Ad/index.tsx",
        "props": {"Backdrop call": {"prop": "backdropCall"}},
        "data": "title, price, photos, specs, comment, monthly, seller, loanOffers, similarCars; блоки выключаются пропами loanCalc/carHistory/averagePrice/loanRecs/similar/newCars/reviews",
    },
    "17e9fdd857a2fefdc2d9bc950042d591b6cd56ab": {  # Фильтр- легковые
        "component": "T.Filter", "implemented": True, "file": "kit/src/templates/Filter/index.tsx",
        "props": {"Property 1": {"prop": "variant", "map": {"легковые": "cars", "Авто от колеса": "kolesa", "мотоциклы": "moto"}}},
        "data": "brand (null — пустой блок), region, count; onShow получает выбранные фильтры",
    },
    # Партия 2
    "da749b4ecc0973fab5e2b0d415ba70c9ef064328": {  # Подача
        "component": "T.Posting", "implemented": True, "file": "kit/src/templates/Posting/index.tsx",
        "props": {"Category": {"prop": "category", "map": {"Машины": "cars", "Запчасти": "parts", "Коммерческие": "commercial", "Ремонт и услуги": "services"}}},
        "data": "groups (postingGroups — категории и картинки из макета); onSelect(category, item)",
    },
    "832bf6e59fcb2e412f93ae96ec79b7010f5e67e1": {  # Избранные
        "component": "T.Favorites", "implemented": True, "file": "kit/src/templates/Favorites/index.tsx",
        "props": {"Chapter": {"prop": "chapter", "map": {"Объявления": "ads", "Поиски": "searches", "Продавцы": "sellers", "Новости": "news"}},
                  "Empty": {"prop": "empty", "map": {"True": True, "False": False}}},
        "data": "ads, searches, sellers, news; карточки объявлений — Steppe.Card (в макете устаревшие «_Карточки объявления OLD»)",
    },
    "94b7a60ecf0014ea06311536ee824c28bccfb6be": {  # Авторизация
        "component": "T.Auth", "implemented": True, "file": "kit/src/templates/Auth/index.tsx",
        "props": {"Property 1": {"prop": "step", "map": {"Авторизация": "start", "Ввод телефона": "phone", "Активный пароль": "password-active", "Ввод пароля": "password", "Забыл пароль": "forgot"}}},
        "data": "phone, password, resendIn; системная клавиатура из макета не рисуется",
    },
    "e24a4618e1ff759037a13408441464200503400c": {  # ЛК Android
        "component": "T.Cabinet", "implemented": True, "file": "kit/src/templates/Cabinet/index.tsx",
        "props": {"Тип": {"prop": "type", "map": {"Частник": "private", "Продавец": "seller", "Дилер": "dealer"}},
                  "Resale promo banner": {"prop": "resaleBanner"}},
        "data": "name, phone, balance, account, promocodes, counts, ads (cabinetAds)",
    },
    "748e0594997d6d5bca4d8072fcb9f818b267c11f": {  # Настройки кабинета
        "component": "T.CabinetSettings", "implemented": True, "file": "kit/src/templates/CabinetSettings/index.tsx",
        "props": {}, "data": "name, phone, language, notifications, lowBalance; onItem(id)",
    },
    "3605074f0caf9bcace1e3a1bd77c0fb9b1ac41e2": {  # О приложении
        "component": "T.AboutApp", "implemented": True, "file": "kit/src/templates/AboutApp/index.tsx",
        "props": {}, "data": "version, schedule; onSupport, onItem(id)",
    },
    # Партия 3
    "d8c98ce18245bcf44db384095d4337da6f582eee": {  # Ошибки / Screen
        "component": "T.ErrorScreen", "implemented": True, "file": "kit/src/templates/ErrorScreen/index.tsx",
        "props": {"Bottom app bar": {"prop": "bottomAppBar"},
                  "_Тип ошибки.State": {"prop": "type", "map": {"Нет интернета": "no-internet", "500": "500", "404": "404", "403": "403"}}},
        "data": "title, text, button (null — без кнопки); тип ошибки в макете — вложенный «_Тип ошибки» (State), Legasy не переносится",
    },
    "5d96f46010637c2e986194719235834fce5b3f4c": {  # Экран успеха
        "component": "T.SuccessScreen", "implemented": True, "file": "kit/src/templates/SuccessScreen/index.tsx",
        "props": {"Кнопки": {"prop": "buttons"}}, "data": "title, text, primary, secondary",
    },
    "0ceb711fc4d0f08eaba0f485fb4773d68c9df350": {  # Success_подача авто_new
        "component": "T.SuccessPosting", "implemented": True, "file": "kit/src/templates/SuccessPosting/index.tsx",
        "props": {}, "data": "title, price, params, city, image; onCabinet, onHome",
    },
    "2e4b13315bb096a4a30d916f9d658737cd1f99d5": {  # Онбординг/Default
        "component": "T.Onboarding", "implemented": True, "file": "kit/src/templates/Onboarding/index.tsx",
        "props": {}, "data": "title, subtitle, step/steps (точки), button; герой-мокап телефона собран из HTML",
    },
    "80d2807b715663b6ca2df0ee50af8f49c0d23b40": {  # Сторис
        "component": "T.Stories", "implemented": True, "file": "kit/src/templates/Stories/index.tsx",
        "props": {}, "data": "label, title, points, image, button, count/current (прогресс), background",
    },
    "85dbf1729f129c2fb18c63107553300509ae4ed9": {  # ЛС / Screen
        "component": "T.Messages", "implemented": True, "file": "kit/src/templates/Messages/index.tsx",
        "props": {"Messages": {"prop": "tab", "map": {"есть сообщения": "main", "Обмен": "exchange", "Спам": "spam", "Empty State": {"empty": True}}}},
        "data": "chats (ChatPreview: name, avatar, text, kind, unread, verified, online, read), counters; Toast(depricated) из макета не переносится",
    },
    "f29ab9cba21a08e13aa726f2d5dc5292d2b67a50": {  # Чат с пользователем
        "component": "T.Chat", "implemented": True, "file": "kit/src/templates/Messages/index.tsx",
        "props": {}, "data": "name, status, ad (title, price, image), warning, items (сообщения и даты)",
    },
    "39a12b151a905ab4450cbf37f09fd0329a29e536": {  # Чат-бот
        "component": "T.ChatBot", "implemented": True, "file": "kit/src/templates/Messages/index.tsx",
        "props": {}, "data": "title, items (date, title, text, button, time)",
    },
    "56f0d55fed4ba0fd7de8998021db6469fd2bc608": {  # Служба заботы
        "component": "T.SupportChat", "implemented": True, "file": "kit/src/templates/Messages/index.tsx",
        "props": {}, "data": "title, items (как у T.ChatBot) + поле ввода",
    },
    "c1904b99f23f4a8b3723de3e353ec804a26407af": {  # Галерея
        "component": "T.Gallery", "implemented": True, "file": "kit/src/templates/Gallery/index.tsx",
        "props": {"Состояние": {"prop": "orientation", "map": {"Вертикальная": "vertical", "Горизонтальная": "horizontal"}},
                  "Скрыть интерфейс": {"prop": "hideUi"}, "Backdrop": {"prop": "backdrop"}},
        "data": "photo (по умолчанию заглушка), index/total, price, monthly",
    },
    # Партия 3c — пейволы, оплата, промо, Kolesa Plus
    "5173470847d11396949cd9ea6b7584d73aac0146": {  # Пейвол _ new
        "component": "T.Paywall", "implemented": True, "file": "kit/src/templates/Paywalls/index.tsx",
        "props": {"Selected": {"prop": "tier", "map": {"Basic": "start", "Gold": "gold", "Premium": "premium"}}},
        "data": "options (пакеты ТОПов и цены по тарифу)",
    },
    "9265e612f8725b4d01d96f8f7cf25ace3b146e90": {  # Пейвол _ лк
        "component": "T.PaywallCabinet", "implemented": True, "file": "kit/src/templates/Paywalls/index.tsx",
    },
    "ad664a11aa8d7ab3d3b1adc2ebadb671bd11ba6f": {  # Сверхлимит
        "component": "T.OverLimit", "implemented": True, "file": "kit/src/templates/Paywalls/index.tsx",
    },
    "2aee0b6cb21f164ab36c82024bf5268f1095a60f": {  # Выбор кабинета (предложения для профессионалов)
        "component": "T.CabinetOffer", "implemented": True, "file": "kit/src/templates/Paywalls/index.tsx",
    },
    "3cded36c5cadf77f2c5a94dcf9ab07e7d03a4f82": {  # Выбор кабинета, Тип
        "component": "T.PublishCabinet", "implemented": True, "file": "kit/src/templates/Paywalls/index.tsx",
        "props": {"Тип": {"prop": "type", "map": {"Продавец": "seller", "Дилер": "dealer"}}},
    },
    "05ce8f825fee9be00398ad6b7baf51f41a7846e8": {  # Bottom sheet оплаты
        "component": "T.PaymentSheet", "implemented": True, "file": "kit/src/templates/Monetization/index.tsx",
        "props": {
            "Тип": {"prop": "service", "map": {
                "ТОП": "top", "ТОП + карточка": "top-card", "VIP": "vip", "Горячие": "hot", "3 в 1": "3in1",
                "Сверхлимит": "overlimit", "Сверхлимит _ 2": "overlimit-2", "Сверхлимит _ неоплачено": "overlimit-unpaid",
                "Продление": "renew", "Продление профи": "renew-pro", "Plus": "plus", "Турбо х10": "turbo-x10",
                "Быстро х5": "fast-x5", "Восстановление": "restore", "Восстановление профи": "restore-pro",
                "Подача профи": "posting-pro", "Подача дилер": "posting-dealer", "История авто": "car-history"}},
            "Способы оплаты": {"prop": "methods", "map": {"Yes": True, "No": False}},
            "Успех": {"prop": "success", "map": {"Yes": True, "No": False}},
        },
        "data": "price, ad, method; варианты «VIP _ old» и «Горячие _ old» устарели и не свёрстаны",
    },
    "7ce073d5cac6eda34b2ae66d24e918101513a441": {  # Bottom sheet способов оплаты
        "component": "T.PaymentMethodsSheet", "implemented": True, "file": "kit/src/templates/Monetization/index.tsx",
    },
    "aca0fd0f3be0c2d1590f418b10a5aac220af3490": {  # Акция на продвижение
        "component": "T.PromoSheet", "implemented": True, "file": "kit/src/templates/Monetization/index.tsx",
    },
    "17d4b63d59362076839a86d26ddb41ddd51bcd12": {  # Подписка Kolesa Plus
        "component": "T.KolesaPlus", "implemented": True, "file": "kit/src/templates/Monetization/index.tsx",
        "props": {"Plus active": {"prop": "active"}, "Button": {"prop": "button"}},
    },
    "4a8b3e35c6d1d119820beb858e6bccc6c87938ce": {  # Bottom sheet/preimushestva
        "component": "T.PlusFeatureSheet", "implemented": True, "file": "kit/src/templates/Monetization/index.tsx",
        "props": {"Button": {"prop": "button"}},
        "data": "feature: price-history | below-average | private-sellers | no-ads | hide-ads-count | notifications | fresh-ads | reports",
    },
}

# Из какой ДС собран раздел (по ключам вложенных инстансов, сверено с components.json, steppe.json и steppe-web.json).
DS_BY_SECTION = {
    "home": "new+steppe", "promo": "new", "bottom-sheets": "new+steppe", "paywalls": "steppe+steppe-web",
}


# ================================================================ Krisha
KRISHA_SECTIONS = {
    "Главная": ("home", "Главная", "3569:41496", ["главная", "главный экран", "home", "скелетон"]),
    "Статусные экраны": ("status", "Статусные экраны", "6300:3142",
                         ["статусный экран", "статус", "на проверке", "продлено", "восстановлено", "изменения сохранены",
                          "ожидание", "запрос на бронирование", "неоплаченные", "документы на проверке"]),
    "Лендинги в продукте": ("landings", "Лендинги в продукте", "3790:12491",
                            ["лендинг", "landing", "промо", "онлайн-бронирование", "самозанятые", "оценка", "синхронизация календаря"]),
    "Эмпти стейты": ("empty", "Эмпти стейты", "2382:8183",
                     ["эмпти", "empty state", "пустое состояние", "заглушка", "ошибка", "нет интернета", "404",
                      "страница не найдена", "что-то пошло не так", "проблема с доступом"]),
    "Объявления на листинге": ("ad-cards", "Карточки объявлений в выдаче", "10409:4416",
                               ["карточка объявления", "карточка в выдаче", "сниппет", "ad card"]),
    "Листинг": ("listing", "Листинг (выдача)", "423:149393",
                ["листинг", "выдача", "результаты поиска", "карта", "кластер", "новостройки", "жк", "plus", "подписка",
                 "хот-листинг", "категории", "купить", "арендовать"]),
    "Фильтры": ("filters", "Фильтры", "6186:1252",
                ["фильтр", "фильтры", "аренда", "продажа", "квартиры", "дома и дачи", "участки", "гаражи", "коммерческая",
                 "посуточно", "помесячно", "почасово", "комната", "бизнес", "промбазы", "выбор района", "область"]),
    "Авторизация": ("auth", "Авторизация", "10196:58321", ["авторизация", "вход", "выбор языка", "язык"]),
    "Подача": ("posting", "Подача объявления", "7889:210",
               ["подача", "подать объявление", "разместить", "город", "район", "адрес", "цена", "описание", "фото",
                "контакты", "пейвол", "paywall"]),
    "Избранное": ("favorites", "Избранное", "6186:1253", ["избранное", "сохранённое", "избранные жк", "избранные поиски"]),
    "Подборки": ("collections", "Подборки", "6186:1254", ["подборки", "мои подборки", "список подборок"]),
    "Личные сообщения": ("messages", "Личные сообщения", "6186:1256",
                         ["лс", "сообщения", "чаты", "переписка", "служба заботы", "рассылки", "поиски", "листер"]),
    "Личный кабинет": ("cabinet", "Личный кабинет", "6323:14213",
                       ["лк", "личный кабинет", "мои объявления", "архив", "черновики", "статистика", "продвижение",
                        "договоры", "не прошли проверку", "статусные бейджи"]),
    "Настройки": ("settings", "Настройки", "1646:151380",
                  ["настройки", "подтверждённые номера", "смена пароля", "о приложении"]),
}
KRISHA_FLOWS = [
    {"id": "posting", "title": "Подача объявления",
     "synonyms": ["флоу подачи", "подача", "разместить объявление", "сдать", "продать квартиру"],
     "steps": ["posting/podat", "posting/gorod", "posting/rayon", "posting/adres", "posting/podtverzhdenie-adresa",
               "posting/tsena", "posting/opisanie", "posting/foto", "posting/kontakty", "posting/paywall",
               "posting/statusnyy-ekran"]},
    {"id": "search", "title": "Поиск жилья",
     "synonyms": ["флоу поиска", "путь искателя", "от главной до выдачи", "купить квартиру", "снять квартиру"],
     "steps": ["home/glavnaya-stranitsa", "listing/kupit", "filters/kvartiry", "listing/obychnaya-vydacha"]},
    {"id": "cabinet", "title": "Личный кабинет",
     "synonyms": ["флоу кабинета", "лк", "мои объявления"],
     "steps": ["cabinet/lk-obychnoe-obyavlenie-statusnyy-banner", "cabinet/lk-statistika-s-prodvizheniem",
               "settings/nastroyki-kabineta"]},
    {"id": "favorites", "title": "Избранное и подборки", "synonyms": ["избранное", "подборки", "сохранённое"],
     "steps": ["favorites/izbrannoe", "collections/moi-podborki", "collections/spisok-podborok"]},
]

# ================================================================ Avtoelon
AVTOELON_SECTIONS = {
    "Главная": ("home", "Главная", "7:156",
                ["главная", "главный экран", "home", "последние поиски", "промоутинг", "розыгрыш", "permission", "разрешения", "геолокация", "уведомления"]),
    "Почитачка(новости)": ("news", "Почитачка (новости)", "15:287", ["почитачка", "новости", "статьи", "статья", "автор"]),
    "Поиск машин": ("search", "Поиск машин", "15:288",
                    ["поиск", "марка", "модель", "выбор марки", "фильтр", "выдача", "результаты поиска"]),
    "Листинги в секциях": ("sections", "Листинги в секциях", "106:15097",
                           ["листинг", "секции", "грузовики", "спецтехника", "автозапчасти", "ремонт и услуги"]),
    "Страница объявления": ("ad", "Страница объявления", "1012:113574",
                            ["объявление", "страница объявления", "карточка авто", "дилер", "страница дилера"]),
    "Карточка объявления": ("ad-card", "Карточка объявления (блоки)", "15:295", ["карточка объявления", "сниппет", "блоки объявления"]),
    "Избранное": ("favorites", "Избранное", "15:296", ["избранное", "сохранённое", "сохранённые поиски"]),
    "Подача": ("posting", "Подача объявления", "15:299", ["подача", "подать объявление", "продать авто", "категории"]),
    "Личные сообщения": ("messages", "Личные сообщения", "15:301", ["лс", "сообщения", "чаты", "переписка", "админ"]),
    "Личный кабинет": ("cabinet", "Личный кабинет", "15:302", ["лк", "личный кабинет", "мои объявления", "неавторизованный"]),
    "Монетизация": ("monetization", "Монетизация", "110:13261",
                    ["пейвол", "paywall", "лимиты", "платные услуги", "разовые услуги", "промо", "продвижение"]),
    "Другое": ("other", "Другое", "267:47360", ["звонилка", "звонок", "прочее"]),
}
AVTOELON_FLOWS = [
    {"id": "buyer", "title": "Путь покупателя",
     "synonyms": ["флоу покупателя", "поиск авто", "от главной до объявления", "купить машину"],
     "steps": ["home/glavnaya", "search/vybor-marki-modeli", "search/filtr", "search/vydacha", "ad/stranitsa-obyavleniya"]},
    {"id": "posting", "title": "Подача объявления",
     "synonyms": ["флоу подачи", "подача", "продать авто", "разместить объявление"],
     "steps": ["posting/stranitsa-kategoriy", "posting/podacha", "monetization/peyvol"]},
]

# ---------------------------------------------------------------- Krisha и Avtoelon в ките
# Отдельные пространства имён (не входят в T): import * as KR from './templates/krisha',
# import * as AE from './templates/avtoelon'. Ключ — id каталога, как в templates_blocks.BY_ID.
from templates_blocks import C, P  # noqa: E402

KR = "krisha/Home"
KRISHA_CODE = {
    "home/glavnaya-stranitsa": C("KR.KrishaHome", KR,
                                 data="title, feed (объявления KrishaAd и { banner: true }), bookingBanner, selectedTab — по умолчанию из макета"),
    "home/mainmenu-360": C("KR.KrishaMainMenu", KR, data="tiles, cards, banner; 3D-иллюстрации — пропом image, иначе иконки Tanba"),
    "home/ads": C("KR.KrishaAdBanner", KR, data="image"),
    "ad-cards/ad-card": C("KR.KrishaAdCard", KR,
                          data="ad: price, title, address, city, complex, builder, seller (owner | agent | new-build), newBuildLabels, "
                               "photo (small | medium | large), photoCount, urgent, date, views, services, buttons. "
                               "Оси Figma: Type Base → seller owner, Krisha Agent → agent, New Build → new-build; Size Small | Medium | Big → photo small | medium | large",
                          unsupported=["Type=Booking", "Type=Skeleton", "Platform=iOS"]),
    "ad-cards/ad-label": C("KR.KrishaAdLabel", KR, props={"Type": P("seller", {"Owner": "owner", "Krisha Agent": "agent", "New Build": "new-build"})},
                           unsupported=["Type=Specialist", "Type=Company", "Type=Apart check", "Type=Online booking", "Type=Archive", "Warning=Yes", "Platform=iOS"]),
    "ad-cards/buttons-set": C("KR.KrishaButtonsSet", KR),
}

AE = "avtoelon/Home"
AVTOELON_CODE = {
    "home/glavnaya": C("AE.AvtoelonHome", AE,
                       props={"Последние поиски": P("lastSearch"), "Блок промоутинга": P("promo"), "Баннер розыгрыша": P("raffle")},
                       data="sections, shortcuts, lastSearches, region, ads, videos, offers, dealerCars, selectedTab — по умолчанию из макета"),
    "home/navigation-bar": C("AE.AvtoelonNavBar", AE, unsupported=["State=Scroll", "State=Select"]),
    "home/section": C("AE.AvtoelonSections", AE, data="items"),
    "home/section-item": C("AE.AvtoelonSectionItem", AE, data="title, image, primary, badge"),
    "home/title-container": C("AE.AvtoelonSectionHeader", AE,
                              props={"Type": P("type", {"Default": "default", "Local Listing": "local-listing"})}, unsupported=["Type=Empty State"]),
    "home/shortcut": C("AE.AvtoelonShortcuts", AE, data="title, items"),
    "home/shortcut-item": C("AE.AvtoelonShortcut", AE, data="title, background, dark, image"),
    "home/last-search": C("AE.AvtoelonLastSearch", AE, data="title, items"),
    "home/last-search-card": C("AE.AvtoelonLastSearchCard", AE, data="title, subtitle, more, logo, count"),
    "home/raffle-banner": C("AE.AvtoelonRaffleBanner", AE, unsupported=["State=Розыгрыш идет", "State=Розыгрыш завершен"]),
    "home/vas-blok": C("AE.AvtoelonVasBlock", AE, data="title, adTitle, price, currency, button, image"),
    "home/shortcut-2": C("AE.AvtoelonOffers", AE, data="title, items"),
    "home/shortcut-2-item": C("AE.AvtoelonOffer", AE, data="title, background, image"),
    "home/ads": C("AE.AvtoelonAdBanner", AE, data="image"),
    "home/bottom-app-bar": C("AE.AvtoelonBottomBar", AE, data="pinned, selectedTab"),
    "ad-card/advert-card": C("AE.AvtoelonAdCard", AE, unsupported=["Type=LUX"],
                             data="title, price, currency, isNew, bargain, vas, photoCount, year, mileage | transmission, fuel, city, dealer, date, views, phone, image, liked. "
                                  "Ось Dealer=True → задай dealer и transmission"),
    "ad-card/vas-badge": C("AE.AvtoelonVasBadge", AE, props={"Type": P("type", {"VIP": "vip", "ALO": "alo", "ZOR": "zor"})}, unsupported=["🔒 LUX", "🔒 Size=64px"]),
}

# ---------------------------------------------------------------- настройки по библиотекам
# DS-разметка пока есть только у Kolesa. Вёрстка в ките: у Kolesa — T.*, у Krisha — KR.*, у Avtoelon — AE.* (первые экраны).
CONFIG = {
    "kolesa": {"sections": SECTIONS, "flows": FLOWS, "idOverride": ID_OVERRIDE, "implemented": IMPLEMENTED,
               "blocks": BLOCKS_BY_ID, "dsBySection": DS_BY_SECTION, "dsDefault": "steppe",
               "deprecatedSections": DEPRECATED_SECTIONS, "deprecatedExtra": DEPRECATED_EXTRA},
    "krisha": {"sections": KRISHA_SECTIONS, "flows": KRISHA_FLOWS, "blocks": KRISHA_CODE, "dsDefault": "unknown"},
    "avtoelon": {"sections": AVTOELON_SECTIONS, "flows": AVTOELON_FLOWS, "blocks": AVTOELON_CODE, "dsDefault": "unknown"},
}


# ---------------------------------------------------------------- транслит для id
TR = dict(zip("абвгдеёжзийклмнопрстуфхцчшщъыьэюя",
              ["a", "b", "v", "g", "d", "e", "e", "zh", "z", "i", "y", "k", "l", "m", "n", "o", "p", "r", "s", "t", "u",
               "f", "kh", "ts", "ch", "sh", "shch", "", "y", "", "e", "yu", "ya"]))


def slug(s):
    s = s.lower().strip().lstrip("_.")
    s = "".join(TR.get(ch, ch) for ch in s)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "x"


def figma_url(file_key, node_id):
    return f"https://www.figma.com/design/{file_key}?node-id={node_id.replace(':', '-')}"


def build_library(lib_id, lib):
    scan = json.loads((ROOT / "scripts/data" / lib["scan"]).read_text())
    # Что реально доступно из библиотеки: импорт каждого ключа в чистый файл (importComponent(Set)ByKeyAsync).
    # Сабкомпоненты с «_» / «.» в начале имени Figma не публикует — их можно только смотреть в файле.
    pub = json.loads((ROOT / "scripts/data" / lib["published"]).read_text())
    cfg = CONFIG[lib_id]
    sections_cfg, flows = cfg["sections"], cfg["flows"]
    id_override, implemented, blocks = cfg.get("idOverride", {}), cfg.get("implemented", {}), cfg.get("blocks", {})
    ds_by_section, dep_sections, dep_extra = cfg.get("dsBySection", {}), cfg.get("deprecatedSections", set()), cfg.get("deprecatedExtra", {})
    templates, seen = [], {}
    for page, items in scan["pages"].items():
        if page not in sections_cfg:
            raise SystemExit(f"{lib_id}: нет раздела для страницы «{page}» — добавь в разделы библиотеки")
        sec_id, sec_title, page_id, _ = sections_cfg[page]
        # экраны раньше блоков, крупные наборы раньше мелких — им достаются «чистые» id
        items = sorted(items, key=lambda it: (it["r"] != "screen", -len(json.dumps(it.get("v", {})))))
        for it in items:
            if SKIP_NAMES.match(it["n"]):
                continue
            base = id_override.get(it["k"]) or f"{sec_id}/{slug(it['n'])}"
            tid = base
            if tid in seen:  # одноимённые шаблоны в разделе
                tid = f"{base}-{'set' if it['t'] == 'set' else 'comp'}"
                if tid in seen:
                    tid = f"{base}-{it['id'].replace(':', '-')}"
            seen[tid] = True
            subsection = it.get("s") or ""
            dep_reason = None
            if DEPRECATED_NAME.search(it["n"]):
                dep_reason = "Устаревшая версия (в названии old/deprecated)"
            elif any(part in dep_sections for part in subsection.split("/")):
                dep_reason = f"Лежит в секции «{subsection}»"
            elif it["k"] in dep_extra:
                dep_reason = dep_extra[it["k"]]
            fig = {
                "keyType": "componentSet" if it["t"] == "set" else "component",
                "key": it["k"],
                "nodeId": it["id"],
                "url": figma_url(lib["file"], it["id"]),
                "size": [it.get("vw"), it.get("vh")],
            }
            if it.get("v"):
                fig["variants"] = it["v"]
                fig["defaultVariant"] = it.get("dv")
            if it.get("b"):
                fig["booleans"] = it["b"]
            p = pub.get(it["k"][:10])
            fig["published"] = bool(p and p["ok"])
            if p and p["ok"]:
                if p["v"] != (it.get("v") or {}):
                    fig["publishedVariants"] = p["v"]
                    fig["unpublishedChanges"] = True
                if sorted(p["b"]) != sorted(it.get("b") or []):
                    fig["publishedBooleans"] = p["b"]
                    fig["unpublishedChanges"] = True
            if subsection:
                fig["figmaSection"] = subsection
            t = {
                "id": tid,
                "name": it["n"],
                "kind": it["r"],  # screen — целый экран (секция «Мама ❤️»), block — блок экрана
                "section": sec_id,
                "figma": fig,
                "ds": ds_by_section.get(sec_id, cfg["dsDefault"]),
            }
            if it.get("d"):
                t["description"] = it["d"].replace("\n", " ").strip()
            if dep_reason:
                t["deprecated"] = dep_reason
            code = implemented.get(it["k"]) or blocks.get(tid)
            t["code"] = code if code else {"implemented": False}
            templates.append(t)

    ids = {t["id"] for t in templates}
    unknown = sorted(set(blocks) - ids)
    if unknown:
        raise SystemExit(f"templates_blocks.py: нет таких id в каталоге {unknown}")
    for f in flows:
        missing = [s for s in f["steps"] if s not in ids]
        if missing:
            raise SystemExit(f"{lib_id}, флоу {f['id']}: нет шаблонов {missing}")

    sections = []
    for page, (sid, title, page_id, syn) in sections_cfg.items():
        ts = [t for t in templates if t["section"] == sid and not t.get("deprecated")]
        sections.append({
            "id": sid, "title": title, "figmaPage": page, "pageUrl": figma_url(lib["file"], page_id),
            "synonyms": syn,
            "screens": [t["id"] for t in ts if t["kind"] == "screen"],
            "blocks": len([t for t in ts if t["kind"] == "block"]),
        })
    return {
        "id": lib_id, **{k: v for k, v in lib.items() if k not in ("scan", "published")},
        "fileUrl": f"https://www.figma.com/design/{lib['file']}",
        "scannedAt": scan["scannedAt"],
        "sections": sections, "flows": flows, "templates": templates,
    }


def main():
    libs = [build_library(k, v) for k, v in LIBRARIES.items()]
    out = {
        "$schema_version": 1,
        "generatedAt": date.today().isoformat(),
        "about": "Каталог шаблонов экранов (Templates). Отдельный слой поверх ДС: шаблоны собраны из "
                 "компонентов Steppe и новой ДС. Ищи по sections[].synonyms, flows[] и templates[].name; "
                 "вставка в Figma — по figma.key (опубликованная библиотека), в прототипе — code.component.",
        "product": "Каждая библиотека — шаблоны одного продукта (libraries[].id: kolesa, krisha, avtoelon). "
                   "Ищи и вставляй только в библиотеке продукта дизайнера (профиль ~/.kolesa-design-buddy/profile.json "
                   "или контекст чата); шаблоны другого продукта не предлагай, даже если там есть похожий экран.",
        "matching": {
            "rule": "Ключ = ключ набора (COMPONENT_SET), если мастер инстанса — вариант, иначе ключ компонента. "
                    "Сначала ищи в templates[].figma.key, потом в манифестах ДС.",
            "insert": "В Figma вставляй только figma.published=true: importComponentSetByKeyAsync / importComponentByKeyAsync. "
                      "Если есть publishedVariants — бери варианты оттуда: в файле шаблонов есть неопубликованные правки.",
            "skipDeprecated": "Шаблоны с полем deprecated не вставляй и не верстай — предложи актуальный из того же раздела.",
        },
        "libraries": libs,
    }
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
    n = sum(len(l["templates"]) for l in libs)
    scr = sum(1 for l in libs for t in l["templates"] if t["kind"] == "screen" and not t.get("deprecated"))
    dep = sum(1 for l in libs for t in l["templates"] if t.get("deprecated"))
    pubn = sum(1 for l in libs for t in l["templates"] if t["figma"]["published"] and not t.get("deprecated"))
    impl = sum(1 for l in libs for t in l["templates"] if t["code"].get("implemented"))
    print(f"{OUT.relative_to(ROOT)}: {n} шаблонов, экранов {scr}, устаревших {dep}, опубликовано {pubn}, свёрстано {impl}")


if __name__ == "__main__":
    main()
