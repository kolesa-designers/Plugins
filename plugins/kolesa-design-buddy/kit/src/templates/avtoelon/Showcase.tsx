// Витрина шаблонов Avtoelon: экран «Главная» и все его блоки — сверять с Avtoelon Templates (iM2r6QMdLFM83tmmKtewFf).
import type { ReactNode } from 'react'
import * as AE from '.'

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame">{children}</div></figure>
)
/** Блок — рамка по высоте содержимого; классы tpl-ae дают шрифт и цвета шаблона. */
const Blk = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame tplsc__frame--block st tpl-ae">{children}</div></figure>
)

export default function AvtoelonShowcase() {
  const ads = AE.avtoelonHomeDefaults.ads
  return (
    <div className="tplsc">
      <p className="sc-note">Шаблоны Avtoelon (Avtoelon Templates).</p>
      <h2 className="sc-h">Главная · home/glavnaya</h2>
      <div className="tplsc__row">
        <Item title="Default"><AE.AvtoelonHome /></Item>
        <Item title="Без последних поисков, промоутинга и розыгрыша"><AE.AvtoelonHome lastSearch={false} promo={false} raffle={false} /></Item>
      </div>
      <h2 className="sc-h">Блоки главной · home/*</h2>
      <div className="tplsc__row">
        <Blk title="_Navigation bar + _Section"><AE.AvtoelonNavBar /><AE.AvtoelonSections /></Blk>
        <Blk title="_Shortcut"><AE.AvtoelonShortcuts /></Blk>
        <Blk title="_Last Search"><AE.AvtoelonLastSearch /></Blk>
        <Blk title="_Raffle Banner"><AE.AvtoelonRaffleBanner /></Blk>
        <Blk title="_Title Container: Default / Local Listing">
          <AE.AvtoelonSectionHeader title="Заголовок блока" />
          <AE.AvtoelonSectionHeader type="local-listing" title="99+ новых объявлений в" region={AE.avtoelonHomeDefaults.region} />
        </Blk>
        <Blk title="_Advert Card: новое, торг / дилер / ZO’R">
          <AE.AvtoelonAdCard {...ads[1]} /><AE.AvtoelonAdCard {...ads[2]} /><AE.AvtoelonAdCard {...ads[6]} />
        </Blk>
        <Blk title="Similares"><AE.AvtoelonVideoReviews /></Blk>
        <Blk title="_VAS-блок"><AE.AvtoelonVasBlock /></Blk>
        <Blk title="_Shortcut-2"><AE.AvtoelonOffers /></Blk>
        <Blk title="Native ads"><AE.AvtoelonNativeAd /></Blk>
        <Blk title="Dealer carousel"><AE.AvtoelonDealerCarousel /></Blk>
        <Blk title="_Ads"><AE.AvtoelonAdBanner /></Blk>
        <Blk title="_Bottom App Bar"><AE.AvtoelonBottomBar /></Blk>
      </div>
    </div>
  )
}
