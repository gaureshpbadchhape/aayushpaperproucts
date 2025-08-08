import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Products from './components/Products';
import Partners from './components/Partners';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
	const homeRef = useRef(null);
	const productsRef = useRef(null);
	const partnersRef = useRef(null);
	const aboutRef = useRef(null);
	const contactRef = useRef(null);

	const scrollTo = (ref) => {
		ref.current?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<div>
			<Navbar
				onHomeClick={() => scrollTo(homeRef)}
				onProductsClick={() => scrollTo(productsRef)}
				onPartnersClick={() => scrollTo(partnersRef)}
				onAboutClick={() => scrollTo(aboutRef)}
				onContactClick={() => scrollTo(contactRef)}
			/>

			{/* Sections */}
			<div
				ref={homeRef}
				className='scroll-mt-20'
			>
				<Home />
			</div>
			<hr className='w-3/4 h-1 my-8 rounded mx-auto' />
			<div
				ref={aboutRef}
				className=' scroll-mt-20'
			>
				<About />
			</div>
			<hr className='w-3/4 h-1 my-8 rounded mx-auto' />
			<div
				ref={productsRef}
				className='scroll-mt-20'
			>
				<Products />
			</div>
			<hr className='w-3/4 h-1 my-8 rounded mx-auto' />

			<div
				ref={partnersRef}
				className=' scroll-mt-20'
			>
				<Partners />
			</div>
			<hr className='w-3/4 h-1 my-8 rounded mx-auto' />

			<div
				ref={contactRef}
				className=' scroll-mt-20'
			>
				<Contact />
			</div>
			<Footer />
		</div>
	);
};

export default App;
