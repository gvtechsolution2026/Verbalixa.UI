import Link from "next/link";
import Nav from "../../components/Nav";
import CTA from "../../components/CTA";
import Foot from "../../components/Foot";
import { team, values } from "../../lib/data";

export const metadata = {
  title: "About — Quorum Labs",
  description: "A small team of engineers who run IT for growing companies.",
};

export default function About() {
  return (
    <>
      <Nav />
      <main id="main" className="p-layout__main">
	  	<div>
		  <div className="is-37">
			<div className="sc23-wrapper">
			  <div className="spacing-vertical-7 spacing"></div>
			</div>
		  </div>
		  <div className="is-37">
			<div className="sc23-wrapper">
			  <div className="heading_horizontal heading_light heading">
				<div className="heading__title">
				  <h2 className="classH1 color_content-static-primary--light">The standard Lorem Ipsum passage, used since 1966</h2>
				</div>
				<div className="heading__description-wrap">
				  <div className="heading__description">
					<div className="color_content-static-secondary--light classSmall-text">
					  <div className="a-editor-content">
						<div>
						  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
						</div>
					  </div>
					</div>
				  </div>
				</div>
			  </div>
			</div>
		  </div>
		  <div className="is-37">
			<div className="sc23-wrapper">
			  <div className="spacing-vertical-6 spacing"></div>
			</div>
		  </div>
		  <div className="is-37">
			<div className="sc23-wrapper">
			  <div className="accordion_light accordion">
				<div className="accordion__slides-list_light accordion__slides-list">
				  <div name="fade" className="accordion__transition">
					<div className="accordion__slide active">
					  <div className="accordion__slide-content">
						<div className="accordion__text-content">
						  <div className="accordion__wrap-text">
							<h2 className="color_content-static-primary--light classH2">Section 1.10.32 of "de Finibus Bonorum et Malorum", written by Cicero in 45 BC</h2>
							<div className="color_content-static-secondary--light classParagraph">
							  <div className="a-editor-content">
								<div>
								  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
								  <p>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure. To take a trivial example, which of us ever undertakes laborious physical exercise, except to obtain some advantage from it? But who has any right to find fault with a man who chooses to enjoy a pleasure that has no annoying consequences, or one who avoids a pain that produces no resultant pleasure?</p>
								</div>
							  </div>
							</div>
						  </div>
						  <a href="#" target="_self" rel="" referrerPolicy="unsafe-url" className="atom-server-link atom-server-link__ghost_light a-button a-button_secondary a-button_light a-button_l">
						  <p className="color_content-static-primary--light classLabel_l classLabel classLabel_semibold"><span>Read more</span></p>
						  </a></div>
					  </div>
					</div>
				  </div>
				</div>
			  </div>
			</div>
		  </div>
		  <div className="is-37">
			<div className="sc23-wrapper">
			  <div className="spacing-vertical-7 spacing"></div>
			</div>
		  </div>
		  <div className="is-52">
			<div className="sc23-wrapper">
			  <div className="spacing-vertical-7 spacing"></div>
			</div>
		  </div>
		  <div className="is-52">
			<div className="sc23-wrapper">
			  <div className="b-cta_mode_dark b-cta_type_blank b-cta_alignment_center b-cta_without_descript b-cta is-52">
				<div className="b-cta__title">
				  <h2 className="classH1 color_content-static-primary--dark"> Discover why 25% of the Fortune 500 choose Verbalixa </h2>
				</div>
				<div className="b-cta__wrapper_without_descript b-cta__wrapper">
				  <div className="b-cta__button"> <a href="#" target="_self" rel="dofollow" referrerPolicy="unsafe-url" className="atom-server-link atom-server-link__ghost_light a-button a-button_gradient a-button_dark a-button_l">
					<p className="color_content-static-inverted--light classLabel_l classLabel classLabel_semibold"> <span>Book a demo</span> </p>
					</a><a href="#" target="_self" rel="" referrerPolicy="unsafe-url" className="atom-server-link atom-server-link__ghost_light a-button a-button_secondary a-button_dark a-button_l">
					<p className="color_content-static-primary--dark classLabel_l classLabel classLabel_semibold"> <span>Start free trial</span> </p>
					</a> </div>
				</div>
			  </div>
			</div>
		  </div>
		  <div className="is-52">
			<div className="sc23-wrapper">
			  <div className="spacing-vertical-7 spacing"></div>
			</div>
		  </div>
		</div>
      </main>
	  <Foot />
    </>
  );
}
