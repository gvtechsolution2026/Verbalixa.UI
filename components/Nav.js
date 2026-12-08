import Link from "next/link";

export default function Nav() {
  return (
	<div className="navigation__wrapper is-1" data-testid="header">
		<div className="sc23-wrapper">
			<header className="navigation">
				<div className="navigation__links">
					<div className="navigation__logo">
						<Link href="/" className="atom-server-link atom-server-link__default_light" aria-label="Verbalixa">
							<span className="navigation__desktop-only is-2">Verbalixa</span>
							<span className="navigation__mobile-only is-3">Verbalixa</span>
						</Link>
					</div>
					<nav className="navigation__menu navigation__desktop-only">
						<Link href="/about" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">About</span>
						</Link>
						<Link href="/services" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">Services</span>
						</Link>
						<Link href="/#products" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">Products</span>
						</Link>
						<Link href="#nav-resources" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">Resources</span>
						</Link>
						<Link href="/blog" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">News</span>
						</Link> 
						<Link href="/#contact" className="atom-server-link atom-server-link__ghost_light nav-item">
							<span className="nav-item__text classCaption color_content-static-primary--light">Contact</span>
						</Link>
					</nav>
				</div>
				<div className="navigation__actions">
					<Link href="#" rel="" className="atom-server-link atom-server-link__ghost_light nav-item navigation__actions-signin navigation__desktop-only">
						<span className="nav-item__text classCaption color_content-static-primary--light">Sign in</span>
					</Link> 
					<Link href="/contact" className="atom-server-link atom-server-link__ghost_light a-button a-button_gradient a-button_light a-button_m navigation__actions-button navigation__desktop-only">
						<p className="color_content-static-inverted--light classLabel_m classLabel classLabel_semibold"> <span>Get in touch</span> </p>
					</Link> 
					<Link href="#mnav" className="atom-server-link atom-server-link__ghost_light a-button-icon a-button-icon_light a-button-icon_ghost a-button-icon_m a-button-icon_circle navigation__mobile-only" aria-label="Open menu" aria-expanded="false">
						<div className="is-4">
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" className="nuxt-icon nuxt-icon--fill sc-icon icon-20">
								<path fill="#04010E" fillOpacity=".94" fillRule="evenodd" d="M1.6 5.067a1 1 0 0 1 1-1h14.8a1 1 0 1 1 0 2H2.6a1 1 0 0 1-1-1M1.6 10a1 1 0 0 1 1-1h14.8a1 1 0 1 1 0 2H2.6a1 1 0 0 1-1-1m0 4.933a1 1 0 0 1 1-1h14.8a1 1 0 1 1 0 2H2.6a1 1 0 0 1-1-1" clipRule="evenodd"></path>
							</svg>
						</div>
					</Link>
				</div>
			</header>
		</div>
	</div>
  );
}
