import React from 'react';

const About = () => {
	return (
		<div className='bg-white py-10 px-6 md:px-20'>
			{/* Section 1: Company Overview */}
			<div className='mb-16'>
				<h2 className='text-2xl md:text-2xl font-bold text-center text-[#F4A300] mb-12'>
					About
				</h2>
				<p className='text-gray-700 text-sm md:text-sm leading-relaxed text-justify max-w-5xl mx-auto'>
					Aayush Paper Products LLP was founded in June 2021 with the
					vision of manufacturing and providing high-quality notebooks
					and related products. In recent years, the notebook
					manufacturing industry is experiencing robust growth and
					transformation driven by technological advancements,
					sustainability, customization, e-commerce, the changing
					nature of work and education, and an increased focus on
					quality and innovation. As consumers continue to value the
					tangible and tactile experience of writing on paper, we as a
					provider are evolving to meet their demands.
					<br />
					<br />
					We believe in dynamic and forward-thinking that has been
					successfully engaged in meeting our customers’ demands
					successfully. With a rich history of delivering high-quality
					products, we are now poised to take our journey to the next
					level by expanding into manufacturing processes. We have
					built a reputation for excellence in providing products to a
					diverse clientele. Our commitment to quality, timeliness,
					and customer satisfaction has been the driving force behind
					our success.
					<br />
					<br />
					Aayush Paper Products LLP, with its dedicated and dynamic
					team of designated partners, is poised for continued success
					in notebooks and related products manufacturing industry.
				</p>
			</div>

			{/* Section 2: Our Clients */}
			<div className='mb-16 mt-16'>
				<h2 className='text-lg md:text-lg font-bold text-center text-[#174873] mb-8'>
					Our Clients
				</h2>
				<p className='text-gray-700 text-sm md:text-sm leading-relaxed text-center max-w-3xl mx-auto mb-6'>
					We are proud to partner with schools, colleges,
					universities, and businesses across India, providing them
					with high-quality paper products that meet their unique
					needs.
				</p>
				<ul className='list-disc list-inside text-[#F4A300] text-sm md:text-sm max-w-md mx-auto space-y-2 marker:text-[#F4A300]'>
					<li>Aksharvel Books & Stationery Mall (Pune)</li>
					<li>Ganesh Book Store (Pune)</li>
					<li>Vardhaman Educational (Pune)</li>
					<li>Arihant Stationery (Pune)</li>
					<li>Sai Shubham Books (Pune)</li>
					<li>Goel Mini Market (Pune)</li>
					<li>OVL Enterprises (Pune)</li>
					<li>Pravin Sales (Pune)</li>
					<li>Nandamani General Store (Pune)</li>
					<li>Aayush Stationery (Moshi)</li>
				</ul>
			</div>

			{/* Section 3: Why Choose Us */}
			<div className='py-12 px-6 md:px-20'>
				<h2 className='text-lg md:text-lg font-bold text-center text-[#174873] mb-10'>
					Why Choose Aayush Paper Products LLP?
				</h2>

				<ul className='list-disc list-outside pl-6 space-y-6 text-sm md:text-sm max-w-4xl mx-auto marker:text-[#F4A300] text-gray-800'>
					<li>
						<span className='block font-semibold text-[#F4A300] mb-1'>
							Quality You Can Trust
						</span>
						<span>
							All our products undergo strict quality control
							checks, ensuring that they meet global standards for
							durability, functionality, and style.
						</span>
					</li>
					<li>
						<span className='block font-semibold text-[#F4A300] mb-1'>
							Customization & Branding
						</span>
						<span>
							We offer complete customization services, allowing
							you to create branded stationery that reflects your
							institution's or company's identity. From logo
							placement to cover designs, we cater to all your
							branding needs.
						</span>
					</li>
					<li>
						<span className='block font-semibold text-[#F4A300] mb-1'>
							Sustainable Manufacturing
						</span>
						<span>
							We are committed to sustainable practices. Our
							notebooks and stationery are produced using
							eco-friendly materials and processes, ensuring
							minimal environmental impact.
						</span>
					</li>
					<li>
						<span className='block font-semibold text-[#F4A300] mb-1'>
							Timely Deliveries & Competitive Pricing
						</span>
						<span>
							Our efficient production and distribution channels
							ensure timely deliveries, even for bulk orders, at
							highly competitive prices, giving you the best value
							for your investment.
						</span>
					</li>
				</ul>
			</div>
		</div>
	);
};

export default About;
