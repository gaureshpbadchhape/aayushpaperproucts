import React from 'react';
import logo from '../assets/Logo.png'; // Update path if needed

const Footer = () => {
	return (
		<div className='bg-[#F9FAFB] text-[#2C2C2C] py-10 px-6 md:px-20'>
			<div className='flex flex-col md:flex-row justify-between items-start gap-10'>
				{/* Left Side: Logo and Contact */}
				<div className='md:w-1/2 ms-8'>
					<img
						src={logo}
						alt='Aayush Logo'
						className='h-16 mb-4'
					/>

					<h3 className='text-base font-bold mb-2'>Contact Us:</h3>
					<p className='text-sm'>
						<span className='font-semibold'>Email: </span>{' '}
						<a
							href='mailto:aayushsales9999@gmail.com'
							className='underline'
						>
							aayushsales9999@gmail.com
						</a>
					</p>
					<p className='text-sm'>
						{' '}
						<span className='font-semibold'>Phone:</span>+91 898
						3080 799 | +91 898 3090 961
					</p>
				</div>

				{/* Right Side: Address */}
				<div className='md:w-1/2 ms-8'>
					<h3 className='text-base font-bold mb-2'>Address:</h3>
					<p className='mb-2 text-sm'>
						<span className='font-semibold'>Reg Office:</span>
						<br />
						610, Nikhil Apartment, Shaniwar Peth, Pune
					</p>
					<p className='text-sm'>
						<span className='font-semibold'>Factory:</span>
						<br />
						Plot No. 5, At Post Kasurdi, Bhor, Pune
					</p>
				</div>
			</div>
		</div>
	);
};

export default Footer;
