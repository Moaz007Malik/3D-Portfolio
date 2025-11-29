import React, { useRef } from 'react'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger);

const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

    useGSAP(() => {
        const projects = [project1Ref.current, project2Ref.current, project3Ref.current];

        projects.forEach((card, index) => {
            gsap.fromTo(
                card,
                {
                    y: 50, opacity: 0
                },
                {
                    y: 0, opacity: 1, duration: 1, delay: 0.3 * (index + 1),
                    scrollTrigger: {
                        trigger: card,
                        start: 'top bottom-=100',
                    }
                }
            )
        })

        gsap.fromTo(
            sectionRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 1.5 }
        )
    }, [])

    return (
        <section id='work' ref={sectionRef} className='app-showcase'>
            <div className='w-full'>
                <div className='showcaselayout'>
                    {/* left Side */}
                    <a
                        href="https://ladydresses.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='first-project-wrapper'
                        ref={project1Ref}
                    >
                        <div className='image-wrapper'>
                            <img src="/images/project1.png" alt="Ecommerce Project Screenshot" />
                        </div>
                        <div className='text-content'>
                            <h2>
                                Full Ecommerce Website for Pakistani Brands and Retailers to sell their products online.
                            </h2>
                            <p className='text-white-50 md:text-xl'>
                                This is an Ecommerce Website that is designed to sell products online, with the integration of database and payment gateways. It is built using MERN stack and has a responsive design that adapts to different screen sizes.
                            </p>
                        </div>
                    </a>

                    {/* right Side */}
                    <div className='project-list-wrapper overflow-hidden'>
                        <a
                            href="https://gaming-moaz.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='project'
                            ref={project2Ref}
                        >
                            <div className='image-wrapper bg-[#ffefdb]'>
                                <img src="/images/project2.png" alt="Redefine Gaming Website Screenshot" />
                            </div>
                            <h2>REDEFINE GAMING | Website for gaming companies</h2>
                        </a>

                        <a
                            href="https://moazmalik-old-3d-portfolio.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='project'
                            ref={project3Ref}
                        >
                            <div className='image-wrapper bg-[#ffe7eb]'>
                                <img src="/images/project3.png" alt="Old 3D Portfolio Screenshot" />
                            </div>
                            <h2>Old 3D Portfolio | Previous Portfolio that I used</h2>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ShowcaseSection;
