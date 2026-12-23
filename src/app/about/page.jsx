import React from 'react'
import Link from 'next/link'

const About = () => {
    return (
        <div className="h-[100vh] flex-col items-center bg-gradient-to-br from-slate-950 via-gray-800 to-neutral-950" >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 text-justify lg:px-8 top-30 lg:top-0 relative py-12">
                <h1 className='text-center text-3xl font-bold my-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent'>Global Trading Academy</h1>
                <div>
                    Global Trading Academy is a premier institute dedicated to empowering individuals with the knowledge and skills necessary to thrive in the world of trading. Founded by Shubham Choudhary, a seasoned trader with over five years of hands-on experience in the financial markets, our academy is committed to providing high-quality education tailored to meet the needs of aspiring traders at every level. Whether you are a beginner looking to get started or an experienced trader aiming to refine your strategies, Global Trading Academy offers a comprehensive range of courses designed to help you achieve your trading goals.
                </div>
                <br />
                <div>
                    At Global Trading Academy, we believe that trading is not just about theory but about practical application and real-world experience. Our curriculum is carefully crafted to include a blend of theoretical knowledge and practical insights, ensuring that our students gain a deep understanding of the markets and the skills to apply that knowledge effectively. We cover a wide array of topics, including technical analysis, fundamental analysis, risk management, and trading psychology. By focusing on these key areas, we aim to provide our students with a well-rounded education that prepares them for the challenges of the trading world.
                </div>
                <br />
                <div>
                    Our founder, Shubham Choudhary, brings a wealth of knowledge and experience to Global Trading Academy. With a proven track record of success in the financial markets, Shubham understands the intricacies of trading and the importance of a solid educational foundation. His passion for trading and teaching is the driving force behind the academy’s commitment to excellence. Shubham's hands-on approach ensures that our students receive personalized attention and guidance, enabling them to develop the confidence and skills needed to succeed in the markets.
                </div>
                <br />
                <div>
                    At Global Trading Academy, we are more than just an educational institution; we are a community of traders who support and inspire each other. We understand that the journey to becoming a successful trader can be challenging, and we are here to provide the support and resources needed to help our students succeed. Through our interactive learning environment, students can engage with like-minded individuals, share insights, and gain valuable perspectives. Our mission is to empower our students to become confident, independent traders who can navigate the financial markets with skill and precision.
                </div>
                <br />
            </div>
            <div className="border-t border-gray-800/50 backdrop-blur-xl text-center">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-gray-500 text-sm ">
            © {new Date().getFullYear()} Global Trading Academy. All rights
            reserved.{" "}
            <Link
              href="/privacy-policy"
              className="text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>
          </p>
          </div>
        </div>
        </div>
    )
}

export default About