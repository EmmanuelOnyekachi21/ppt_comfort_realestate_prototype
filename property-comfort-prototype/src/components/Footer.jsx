import { company } from '../data/business.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="logo-text logo-text--footer">
            <strong>Property</strong> Comfort
          </p>
          <p className="footer-tagline">{company.tagline}</p>
          <p className="footer-rc">{company.rc}</p>
        </div>
        <div>
          <p className="footer-heading">Contact</p>
          <p>{company.phones.join(' / ')}</p>
          <p>{company.email}</p>
          <p>@{company.instagramHandle}</p>
        </div>
        <div>
          <p className="footer-heading">Address</p>
          <p>{company.address}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{company.tagline}</p>
      </div>
    </footer>
  )
}
