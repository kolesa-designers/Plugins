// Витрина шаблонов Krisha (/#kit-templates-krisha): экраны и блоки — сверять с «Krisha Templates 💛».
import type { ReactNode } from 'react'
import * as KR from '.'

const Item = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame">{children}</div></figure>
)
const Blk = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="tplsc__item"><figcaption>{title}</figcaption><div className="tplsc__frame tplsc__frame--block st">{children}</div></figure>
)
const feed = KR.krishaHomeDefaults.feed.filter((f): f is KR.KrishaAd => !('banner' in f))

export default function KrishaShowcase() {
  return (
    <div className="tplsc">
      <p className="sc-note">Шаблоны Krisha (Krisha Templates 💛). Kolesa: <a href="#kit-templates">#kit-templates</a> · Avtoelon: <a href="#kit-templates-avtoelon">#kit-templates-avtoelon</a></p>
      <h2 className="sc-h">Главная страница · home/glavnaya-stranitsa</h2>
      <div className="tplsc__row">
        <Item title="Default"><KR.KrishaHome /></Item>
        <Item title="Без баннера посуточной аренды"><KR.KrishaHome bookingBanner={false} /></Item>
      </div>
      <h2 className="sc-h">Блоки главной · home/*</h2>
      <div className="tplsc__row">
        <Blk title=".MainMenu_360"><KR.KrishaMainMenu /></Blk>
        <Blk title=".Ads"><div style={{ background: '#f3f6f8', padding: '8px 0' }}><KR.KrishaAdBanner /></div></Blk>
      </div>
      <h2 className="sc-h">Карточки объявлений · ad-cards/*</h2>
      <div className="tplsc__row">
        <Blk title="🟢 Ad Card: вторичка, Small"><KR.KrishaAdCard ad={feed[0]} /><KR.KrishaAdCard ad={{ ...feed[1], urgent: true }} /></Blk>
        <Blk title="🟢 Ad Card: новостройка, Small"><KR.KrishaAdCard ad={feed[2]} /></Blk>
        <Blk title="🟢 Ad Card: Medium"><KR.KrishaAdCard ad={feed[3]} /></Blk>
        <Blk title="🟢 Ad Card: новостройка, Large + кнопки"><KR.KrishaAdCard ad={feed[4]} /></Blk>
        <Blk title=".Ad Label + Buttons Set"><div style={{ display: 'flex', gap: 4, padding: 16 }}><KR.KrishaAdLabel seller="owner" /><KR.KrishaAdLabel seller="agent" /><KR.KrishaAdLabel seller="new-build" /></div><div style={{ padding: '0 16px 16px' }}><KR.KrishaButtonsSet /></div></Blk>
      </div>
    </div>
  )
}
