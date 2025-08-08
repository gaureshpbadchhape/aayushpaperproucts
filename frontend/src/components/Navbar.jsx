import React from 'react';
import logo from '../assets/Logo.png';
import logo2 from '../assets/Logo2.png';

const Navbar = ({
	onHomeClick,
	onProductsClick,
	onPartnersClick,
	onAboutClick,
	onContactClick,
}) => {
	return (
		<div className='sticky top-0 z-50 bg-[#F6F6F6] shadow-md px-0'>
			{/* Desktop layout */}
			<div className='hidden md:flex flex-row justify-between items-center md:h-20 px-4'>
				{/* Left Logo */}
				<div className='flex justify-start'>
					<img
						className='h-20 w-auto object-contain'
						src={logo}
						alt='Logo'
					/>
				</div>

				{/* Nav Buttons */}
				<div className='flex flex-row justify-center items-center gap-14 py-0'>
					<button
						onClick={onHomeClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Home
					</button>
					<button
						onClick={onAboutClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						About
					</button>
					<button
						onClick={onProductsClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Products
					</button>
					<button
						onClick={onPartnersClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Partners
					</button>
					<button
						onClick={onContactClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Contact
					</button>
				</div>

				{/* Right Logo */}
				<div className='flex justify-start'>
					<img
						className='h-20 w-auto object-contain'
						src={logo2}
						alt='Logo 2'
					/>
				</div>
			</div>

			{/* Mobile layout (stacked) */}
			<div className='flex flex-col md:hidden px-4 py-2 space-y-3'>
				{/* Logos in one row */}
				<div className='flex justify-center items-center gap-4'>
					<img
						className='h-16 w-auto object-contain'
						src={logo}
						alt='Logo'
					/>
					<img
						className='h-16 w-auto object-contain'
						src={logo2}
						alt='Logo 2'
					/>
				</div>

				{/* Nav buttons in one row */}
				<div className='flex flex-row justify-center items-center flex-wrap gap-4'>
					<button
						onClick={onHomeClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Home
					</button>
					<button
						onClick={onAboutClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						About
					</button>
					<button
						onClick={onProductsClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Products
					</button>
					<button
						onClick={onPartnersClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Partners
					</button>
					<button
						onClick={onContactClick}
						className='text-base font-medium hover:scale-105 transform transition duration-200'
					>
						Contact
					</button>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
