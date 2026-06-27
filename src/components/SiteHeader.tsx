import { Content } from '@ag.ds-next/react/content'
import viteLogo from '../assets/vite.svg'

export function SiteHeader() {
  return (
    <header className="siteHeader">
      <Content>
        <div className="siteHeaderInner">
          <a className="siteBrand" href="#">
            <img className="siteBrandLogo" src={viteLogo} alt="" />
            <span className="siteBrandText">
              <span className="siteBrandTitle">Your site title goes here</span>
              <span className="siteBrandSubline">
                Subline or tagline goes here
              </span>
            </span>
          </a>
        </div>
      </Content>
    </header>
  )
}
