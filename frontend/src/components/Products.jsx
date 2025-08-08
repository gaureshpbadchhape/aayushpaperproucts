import React, { useEffect, useRef, useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import A4Notebook1 from '../assets/A4 Note Book/A4 Note Book Cover 1.png';
import A4Notebook2 from '../assets/A4 Note Book/A4 Note Book Cover 2.png';
import A4Notebook3 from '../assets/A4 Note Book/A4 Note Book Cover 3.png';
import A4Notebook4 from '../assets/A4 Note Book/A4 Note Book Cover 4.png';
import A4Notebook5 from '../assets/A4 Note Book/A4 Note Book Cover 5.png';
import A4Notebook6 from '../assets/A4 Note Book/A4 Note Book Cover 6.png';
import A4Notebook7 from '../assets/A4 Note Book/A4 Note Book Cover 7.png';
import A4Notebook8 from '../assets/A4 Note Book/A4 Note Book Cover 8.png';
import A4Notebook9 from '../assets/A4 Note Book/A4 Note Book Cover 9.png';
import A5Notebook1 from '../assets/A5 Note Book/A5 Note Book Cover 1.png';
import answersheet1 from '../assets/Suppliments/CBSE Answer Sheet.png';
import answersheet2 from '../assets/Suppliments/SSC-HSC Answer Sheet.png';
import DrawingBook1 from '../assets/Drawing Book/drawing1.png';
import DrawingBook2 from '../assets/Drawing Book/drawing2.png';
import DrawingBook3 from '../assets/Drawing Book/drawing3.png';
import DrawingBook4 from '../assets/Drawing Book/drawing4.png';
import DrawingBook5 from '../assets/Drawing Book/drawing5.png';
import DrawingBook6 from '../assets/Drawing Book/drawing6.png';
import GraphBook1 from '../assets/Graph Book/Graph Book 01.png';
import GraphBook2 from '../assets/Graph Book/Graph Book 02.png';

const productData = [
	{
		title: 'Notebooks',
		images: [
			A4Notebook1,
			A4Notebook2,
			A4Notebook3,
			A4Notebook4,
			A4Notebook5,
			A4Notebook6,
			A4Notebook7,
			A4Notebook8,
			A4Notebook9,
			A5Notebook1,
		],
		items: [
			'A5 Notebook – 101',
			'A4 Notebook – 102',
			'Long Book – 103',
			'Customized Notebooks with Logos – 104',
		],
	},
	{
		title: 'Answer Sheets',
		images: [answersheet1, answersheet2],
		items: [
			'A4 Answer Sheet – 105',
			'A5 Answer Sheet – 106',
			'CBSE Board Answer Sheet – 107',
			'Assignment Sheets – 108',
			'SSC / HSC Answer Sheet – 109',
		],
	},
	// {
	// 	title: 'Spiral Books',
	// 	image: [],
	// 	items: ['Ruled Spiral Book – 110', 'Plain & Unruled Spiral Book – 111'],
	// },
	{
		title: 'Drawing and Scrapbooks',
		images: [
			DrawingBook1,
			DrawingBook2,
			DrawingBook3,
			DrawingBook4,
			DrawingBook5,
			DrawingBook6,
		],
		items: [
			'A4 Drawing Book – 112',
			'A3 Drawing Book – 113',
			'Scrapbook – 114',
		],
	},
	// {
	// 	title: 'Practical Paper and Books',
	// 	image: notebook,
	// 	items: [
	// 		'Ruled Fullscap Paper Packet – 115',
	// 		'Both Side Ruling Practical Paper Set – 116',
	// 		'One Side Ruling Practical Paper Set – 117',
	// 		'Practical Books – 118',
	// 	],
	// },
	{
		title: 'Graph Paper & Books',
		images: [GraphBook1, GraphBook2],
		items: ['Graph Paper Packet – 119', 'Graph Book – 120'],
	},
	// {
	// 	title: 'Pads and Planners',
	// 	image: notebook,
	// 	items: ['Writing Pads – 121', 'Planners – 122'],
	// },
	// {
	// 	title: 'Specialty Products',
	// 	image: notebook,
	// 	items: ['Ruff 100 Pages Packet – 123'],
	// },
];

const Products = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [imageIndexes, setImageIndexes] = useState(productData.map(() => 0));
	const intervalRef = useRef(null);
	const imageIntervalRef = useRef(null);
	const visibleCount = 2;

	// Auto-slide cards
	const startAutoSlide = () => {
		intervalRef.current = setInterval(() => {
			setCurrentIndex(
				(prevIndex) => (prevIndex + visibleCount) % productData.length
			);
		}, 5000); // Slide cards every 5 seconds
	};

	const stopAutoSlide = () => {
		if (intervalRef.current) clearInterval(intervalRef.current);
	};

	// Auto-cycle product images
	useEffect(() => {
		imageIntervalRef.current = setInterval(() => {
			setImageIndexes((prevIndexes) =>
				prevIndexes.map((index, i) => {
					const images = productData[i].images;
					return (index + 1) % images.length;
				})
			);
		}, 2000); // Change image every 2 seconds

		return () => clearInterval(imageIntervalRef.current);
	}, []);

	useEffect(() => {
		startAutoSlide();
		return () => stopAutoSlide();
	}, []);

	const prevSlide = () => {
		setCurrentIndex(
			(prevIndex) =>
				(prevIndex - visibleCount + productData.length) %
				productData.length
		);
	};

	const nextSlide = () => {
		setCurrentIndex(
			(prevIndex) => (prevIndex + visibleCount) % productData.length
		);
	};

	const visibleProducts = [];
	for (let i = 0; i < visibleCount; i++) {
		const index = (currentIndex + i) % productData.length;
		visibleProducts.push({
			...productData[index],
			imageIndex: imageIndexes[index],
		});
	}

	return (
		<div className='bg-white py-12 px-4'>
			<h2 className='text-2xl font-bold text-center text-[#F4A300] mb-8'>
				Products
			</h2>

			<div
				onMouseEnter={stopAutoSlide}
				onMouseLeave={startAutoSlide}
				className='relative flex items-center justify-center max-w-[95%] mx-auto'
			>
				{/* Left Arrow */}
				<button
					onClick={prevSlide}
					className='absolute left-0 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100'
				>
					<FaChevronLeft size={24} />
				</button>

				{/* Cards */}
				<div className='flex gap-8 overflow-hidden transition-all duration-200'>
					{visibleProducts.map((product, index) => (
						<div
							key={index}
							className='w-full md:w-[30vw] max-w-md h-[450px] shadow-lg flex-shrink-0 bg-[#F9FAFB] rounded-xl p-3 flex flex-col'
						>
							<h3 className='text-md font-bold text-[#174873] text-center mb-3'>
								{product.title}
							</h3>

							{/* Single image changing automatically */}
							<div className='flex justify-center mb-3'>
								<img
									src={product.images[product.imageIndex]}
									alt={`${product.title} image`}
									className='w-[200px] h-[200px] object-cover rounded-lg'
								/>
							</div>

							{/* Items List */}
							<ul className='list-disc list-inside text-[#2C2C2C] ms-5 text-sm space-y-1 overflow-y-auto flex-grow'>
								{product.items.map((item, idx) => (
									<li key={idx}>{item}</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Right Arrow */}
				<button
					onClick={nextSlide}
					className='absolute right-0 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100'
				>
					<FaChevronRight size={24} />
				</button>
			</div>
		</div>
	);
};

export default Products;
