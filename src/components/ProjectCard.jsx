import React from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'


const ProjectCard = (props) => {
    return (
        <>
            {/* Card 1 */}
            {/* Card 1 */}
            <div className="lg:w-1/2 group transition-all relative rounded-none hover:rounded-[50px] overflow-hidden h-full">
                <img
                    className="h-full w-full object-cover object-top"
                    src={props.image1}
                    alt={props.name}
                />
                {/* ICON LINKS */}
                <div className="absolute items-center top-5 right-5 flex gap-3 z-50">
                    {props.gitLink && (
                        <a
                            href={props.gitLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-[25px]  text-white bg-black/55 rounded-full "
                        >
                            <FiGithub />
                        </a>
                    )}

                    {props.link && (
                        <a
                            href={props.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className=" p-1.5 text-[25px] text-white bg-black/55 rounded-full"
                        >
                            <FiExternalLink />
                        </a>
                    )}
                </div>

                {/* OVERLAY */}
                <div className="opacity-0 transition-opacity group-hover:opacity-100 flex justify-center items-center h-full w-full bg-black/50 absolute top-0 left-0">
                    <a
                        href={props.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="uppercase select-none text-sm md:text-4xl border-2 p-2 cursor-pointer text-white border-white rounded-full">
                        {props.name}
                    </a>
                </div>
            </div>

            {/* MOBILE TITLE */}
            <a
                href={props.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block select-none lg:hidden uppercase text-sm md:text-4xl p-2 font-extralight text-transparent bg-clip-text bg-linear-to-r from-[#145d5b] via-[#00bf8f] to-[#302b63]">
                {props.name}
            </a>

            {/* Card 2 */}
            {/* 🟩 IF second card exists, then show it */}
            {props.image2 && props.name2 && (
                <>
                    <div className="lg:w-1/2 group transition-all relative rounded-none hover:rounded-[50px] overflow-hidden h-full">

                        <img
                            className="h-full w-full object-cover object-top"
                            src={props.image2}
                            alt={props.nam2}
                        />

                        {/* ICON LINKS */}
                        <div className="absolute top-5 right-5 flex items-center gap-3 z-50">
                            {props.gitLink2 && (
                                <a
                                    href={props.gitLink2}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 text-[25px]  text-white bg-black/55 rounded-full"
                                >
                                    <FiGithub />
                                </a>
                            )}

                            {props.link && (
                                <a
                                    href={props.link2}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[25px] p-1.5  text-white bg-black/55 rounded-full"
                                >
                                    <FiExternalLink />
                                </a>
                            )}
                        </div>

                        {/* OVERLAY */}
                        <div className="opacity-0 transition-opacity group-hover:opacity-100 flex justify-center items-center h-full w-full bg-black/50 absolute top-0 left-0">
                            <a
                                href={props.link2}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="uppercase select-none text-sm md:text-4xl border-2 p-2 text-white border-white rounded-full">
                                {props.name2}
                            </a>
                        </div>
                    </div>

                    {/* MOBILE TITLE */}
                    <a
                        href={props.link2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block select-none lg:hidden uppercase text-sm md:text-4xl p-2 font-extralight text-transparent bg-clip-text bg-linear-to-r from-[#145d5b] via-[#00bf8f] to-[#302b63]">
                        {props.name2}
                    </a>
                </>
            )}
        </>
    )
}

export default ProjectCard
