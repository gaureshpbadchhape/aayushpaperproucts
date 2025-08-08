import React, { useEffect, useState } from 'react';
import image1 from '../assets/Home/image1.png';
import image2 from '../assets/Home/image2.png';
import image3 from '../assets/Home/image3.png';
import image4 from '../assets/Home/image4.png';

const sliderData = [
	// {
	// 	image: image1,
	// 	title: 'Sharp Prints. Crisp Pages. Lasting Impressions.',
	// 	subtitle:
	// 		'High-quality offset and digital printing for a flawless finish.',
	// },
	// {
	// 	image: image2,
	// 	title: 'Reliable Partner for Corporate Stationery',
	// 	subtitle:
	// 		'Enhance your business branding with premium office stationery from Aayush Paper Products.',
	// },
	{
		image: image3,
		title: 'Empowering Education with Premium Stationery',
		subtitle:
			'Trusted by schools, colleges, and institutions for top-quality notebooks and paper products.',
	},
	// {
	// 	image: image4,
	// 	title: 'Your Trusted Partner for Large-Scale Orders',
	// 	subtitle: 'Timely delivery and consistent quality every single time.',
	// },
];

const Home = ({ scrollRef }) => {
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) =>
				prevIndex === sliderData.length - 1 ? 0 : prevIndex + 1
			);
		}, 4000); // Change slide every 4 seconds

		return () => clearInterval(interval); // Clean up on unmount
	}, []);

	return (
		<div>
			<div
				className='w-full h-[500px] relative overflow-hidden'
				ref={scrollRef}
			>
				{sliderData.map((slide, index) => (
					<div
						key={index}
						className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
							index === currentIndex
								? 'opacity-100 z-10'
								: 'opacity-0 z-0'
						}`}
					>
						<img
							src={slide.image}
							alt={`Slide ${index + 1}`}
							className='w-full h-full object-cover'
						/>
						<div className=' absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-white p-4'>
							<h2 className='text-xl text-[#F4A300] font-bold mb-2'>
								{slide.title}
							</h2>
							<p className='text-sm'>{slide.subtitle}</p>
						</div>
					</div>
				))}
			</div>
			<div className='flex justify-center items-center mt-14 p-6 mb-10'>
				<p className='max-w-4xl text-[#2C2C2C] text-center text-sm md:text-sm leading-relaxed'>
					<span className='text-[#F4A300] font-bold text-base md:text-base'>
						Aayush Paper Products LLP
					</span>{' '}
					is a leading manufacturer of high-quality notebooks and
					school/college stationery, committed to providing top-tier
					paper products to businesses and institutions. With years of
					expertise in the industry, we specialize in producing a wide
					range of customized & standard stationery solutions that
					cater to the specific needs of educational institutions,
					corporate.
				</p>
			</div>
		</div>
	);
};

export default Home;
