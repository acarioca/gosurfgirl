import Logo from './Logo.jsx'

export default function VoucherCard({ className = '' }) {
  return (
    <div className={`vmini ${className}`.trim()} role="img" aria-label="Go Surf Girl gift voucher">
      <div className="vm-left">
        <div className="vm-seal">
          <Logo strokeWidth={2.6} />
          <span>
            G<i>o</i> S<i>urf</i> G<i>irl</i>
          </span>
        </div>
        <p className="vm-gv">GIFT VOUCHER</p>
        <p className="vm-slogan">Ride waves with confidence</p>
      </div>
      <div className="vm-right">
        <p className="vm-title">A gift of surfing</p>
        <p className="vm-field">FOR</p>
        <p className="vm-field">FROM</p>
        <p className="vm-field">YOUR GIFT</p>
        <p className="vm-field">MESSAGE</p>
      </div>
    </div>
  )
}
