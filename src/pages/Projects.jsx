import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import adminPanel from '../assets/Admin.png'
import toDoLisr from '../assets/Todolist.png'
import age from '../assets/age.png'
import alarmimg from '../assets/alarm.png'
import eSite from '../assets/esite.png'
import monstaHome from '../assets/monstaHome.png'
import nike from '../assets/nike.png'
import weather from '../assets/weather.png'
import ProjectCard from '../components/ProjectCard'
import mountabu from '../assets/npmountabu.png'
import sbmg from '../assets/sbmg.png'




const Projects = () => {
  const projects = [
    {
      image1: mountabu,
      name: 'NP Mount Abu - Government Project',
      gitLink: 'https://github.com/garvitj2003/mount-abu',
      link: 'https://npmountabu.rajasthan.gov.in/',
      image2: sbmg,
      name2: 'SBMG- Swachh Bharat Mission Gramin',
      gitLink2: 'https://github.com/Vysion-Technology/SBMG-Frontend',
      link2: 'https://sbmg.rajasthan.gov.in/',
      // image3: monsta3,
    },
    {
      image1: monstaHome,
      name: 'Monsta Furniture – Full Stack',
      gitLink: 'https://github.com/aniljangid1111/Monsta-Furniture-full-Stack-Site/tree/main/monsta-website',
      // link: '/monsta',
      image2: adminPanel,
      name2: 'Admin Panel Monsta',
      gitLink2: 'https://github.com/aniljangid1111/Monsta-Furniture-full-Stack-Site/tree/main/monsta-admin',
      // link2: '#',
      // image3: monsta3,
    },
    {
      image1: eSite,
      name: 'E-Commerce Site ',
      link: 'https://aniljangid1111.github.io/e-commerceWeb/',
      gitLink: 'https://github.com/aniljangid1111/e-commerceWeb',
      image2: nike,
      name2: 'Nike Clone',
      link2: 'https://aniljangid1111.github.io/NikeClone/',
      gitLink2: 'https://github.com/aniljangid1111/NikeClone'
    },
    {
      image1: weather,
      name: 'weather App',
      gitLink: 'https://github.com/aniljangid1111/WeatherApp',
      link: 'https://weather-app-xi-navy-64.vercel.app/',
      image2: age,
      name2: 'Age Calculator',
      link2: 'https://aniljangid1111.github.io/Age_calculator/',
      gitLink2: 'https://github.com/aniljangid1111/Age_calculator'
    },
    {
      image1: toDoLisr,
      name: 'To-Do List',
      gitLink: 'https://github.com/aniljangid1111/to-do-list',
      link: 'https://todolistproject1122.netlify.app/',
      image2: alarmimg,
      name2: 'Alarm App',
      link2: 'https://anilalarmapp.netlify.app/',
      gitLink2: 'https://github.com/aniljangid1111/Alarm-Clock'
    }


  ]

  gsap.registerPlugin(ScrollTrigger)
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isTablet: "(min-width: 768px) and (max-width: 1023px)",
        isDesktop: "(min-width: 1024px)",
      },
      (context) => {
        const { isMobile, isTablet } = context.conditions;
        const endHeight = isMobile ? "500px" : isTablet ? "650px" : "500px";

        const cards = gsap.utils.toArray(".hero");

        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { height: "100px" },
            {
              height: endHeight,
              ease: "none",
              scrollTrigger: {
                trigger: card.closest(".hero-wrapper"),
                start: "top bottom",
                end: "top 20%",
                scrub: true,
                markers: false,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        ScrollTrigger.refresh();
      }
    );

    return () => mm.revert();
  }, []);


  return (
    <section id="projects" className='w-full bg-black relative'>
      <div className='p-2 lg:p-4 '>
        <div className='pt-[35vh] md:pt-[45vh] '>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.5 }}
            className='lg:text-[9.5vw] text-6xl relative uppercase'>Projects
          </motion.h1>
          <div className='absolute w-full -left-20 top-90 md:top-90 lg:top-100 h-10 lg:h-20  bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-100
         blur-[45px]
         ' />
        </div>

        <div className='lol -lg:mt-10'>
          {
            projects.map((v, i) => {
              return (
                <div key={i} className='hero-wrapper relative w-full h-[500px] md:h-[650px] lg:h-[500px] mb-4 overflow-hidden'>
                  <div className='hero absolute top-0 left-0 w-full flex flex-col lg:flex-row lg:gap-4 gap-2'>
                    <ProjectCard link={v.link} link2={v.link2} gitLink={v.gitLink} gitLink2={v.gitLink2} image1={v.image1} name={v.name} image2={v.image2} name2={v.name2} />
                  </div>
                </div>
              )
            })
          }

        </div>

      </div>
    </section>
  )
}

export default Projects