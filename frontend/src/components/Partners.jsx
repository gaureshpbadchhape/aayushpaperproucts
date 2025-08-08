import React from 'react';
import partner1 from '../assets/Partners/partner1.jpg';

const partnerData = [
	{
		name: 'Mr. Shailesh Kataria',
		image: partner1,
		description: `In the competitive market of notebooks and related products, the efficiency of Aayush Paper Products LLP is overseen by Mr. Shailesh Kataria. With a background of more than 30 years in print industry and a strong commitment to environmental sustainability, he has ensured that Aayush Paper Products LLP employs eco-friendly practices and cuttingedge technology in its production processes.
		With a deep understanding of manufacturing processes, supply chain management, and strategic business development, he has overseen the design and development of the LLP’s notebooks and related products, ensuring they are not only functional but also visually appealing. His artistic vision has set Aayush Paper Products LLP apart from the competition, making their products highly sought after by customers who appreciate quality and aesthetics. He is responsible for optimizing production processes, managing inventory, and ensuring seamless operations to meet customer demands efficiently. `,
	},
	{
		name: 'Mr. Harish Mahajan',
		image: partner1,
		description: `Mr. Harish Mahajan plays a pivotal role in the LLP’s financial health. With a background in finance and accounting, he is responsible for maintaining financial records, budgeting,financial planning, and ensuring compliance with financial regulations.
		His expertise has been instrumental in managing the LLP’s financial resources efficiently, ensuring growth and sustainability. He is committed to aligning the financial functions with the LLP's vision for expansion. He prioritizes financial transparency, datadriven decision-making, and continuous improvement in all financial processes. 
`,
	},
	{
		name: 'Mrs. Saroja Kataria',
		image: partner1,
		description: `At Aayush Paper Products LLP, effective administration is key to ensuring a wellorganized and productive workplace. Mrs. Saroja Kataria, as the Chief Administrative Officer, is dedicated to this mission. She manages day-to-day administrative tasks, HR functions, and employee well-being. Her attention to creating a conducive work environment has fostered a positive office culture, contributing to the success and growth of Aayush Paper Products LLP. 
		Her meticulous attention to detail and effective management has been instrumental in maintaining high standards and customer satisfaction. Under her guidance, Aayush Paper Products LLP has established itself as a reliable supplier in the market. `,
	},
];

const Partners = () => {
	return (
		<div className='bg-white py-6 px-6 md:px-20'>
			<h2 className='text-2xl font-bold text-center text-[#F4A300] mb-14'>
				Partners
			</h2>

			<div className='space-y-16'>
				{partnerData.map((partner, index) => (
					<div
						key={index}
						className='flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-14 bg-[#F9FAFB] p-6 md:p-10 rounded-xl shadow-sm hover:scale-105 transform transition duration-200'
					>
						{/* Image */}
						<div className='w-full md:w-1/3'>
							<img
								src={partner.image}
								alt={partner.name}
								className='w-full h-auto object-cover rounded-full p-6'
							/>
							<p className='text-center text-[#174873] font-semibold text-lg mt-3 mb-2'>
								{partner.name}
							</p>
						</div>

						{/* Text */}
						<div className='w-full md:w-2/3 text-justify text-gray-700 text-sm leading-relaxed whitespace-pre-line p-6'>
							{partner.description}
						</div>
					</div>
				))}
			</div>
			<div className='bg-[#174873 ] py-12 px-6 md:px-20'>
				<h2 className='text-lg md:text-lg font-bold text-center text-[#174873] mb-8'>
					Why Partner with us?
				</h2>

				<ul className='list-disc list-inside space-y-5 marker:text-[#F4A300] text-[#2C2C2C] text-2xl md:text-lg max-w-4xl mx-auto mt-8'>
					<li>
						<span className='font-semibold text-[#F4A300] text-base'>
							Bulk Order Capacity:
						</span>
						<div className='ms-6 text-sm'>
							We specialize in handling large volumes, ensuring
							timely and efficient delivery for wholesalers.
						</div>
					</li>
					<li>
						<span className='font-semibold text-[#F4A300] text-base'>
							Competitive Pricing:
						</span>
						<div className='ms-6 text-sm'>
							Our products are priced to offer excellent margins
							for wholesalers, ensuring cost-effectiveness without
							compromising on quality.
						</div>
					</li>
					<li>
						<span className='font-semibold text-[#F4A300] text-base'>
							Quality Assurance:
						</span>
						<div className='ms-6 text-sm'>
							Every product undergoes rigorous quality checks,
							ensuring consistency and durability across all
							orders.
						</div>
					</li>
					<li>
						<span className='font-semibold text-[#F4A300] text-base'>
							Sustainability Focus:
						</span>
						<div className='ms-6 text-sm'>
							All our products are manufactured using eco-friendly
							practices and responsibly sourced materials.
						</div>
					</li>
				</ul>
			</div>
		</div>
	);
};

export default Partners;
