'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/custom-ui/SectionHeading';

import { TbApi } from 'react-icons/tb';
import { MdOutlineImportantDevices } from 'react-icons/md';
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaFigma,
  FaDocker,
  FaPython
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiNuxtdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMaterialdesign,
  SiMongodb,
  SiVuedotjs,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiExpress,
  SiNestjs,
  SiDjango,
  SiFastapi,
  SiPrisma,
  SiMariadb,
  SiMysql,
  SiGraphql,
  SiStrapi,
  SiSanity,
  SiAmazonwebservices,
  SiGooglecloud,
  SiDigitalocean,
  SiKubernetes,
  SiAlgolia,
  SiSocketdotio,
  SiOpenai,
  SiWeb3Dotjs,
  SiEthers,
  SiWagmi,
  SiWalletconnect,
  SiGithub,
  SiBitbucket,
  SiJirasoftware,
  SiAsana,
  SiSlack,
  SiTrello
} from 'react-icons/si';

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: [
      {
        name: 'React.js',
        icon: <FaReact className="h-8 w-8 text-[#61DAFB]" />
      },
      { name: 'Next.js', icon: <SiNextdotjs className="h-8 w-8" /> },
      {
        name: 'Vue.js',
        icon: <SiVuedotjs className="h-8 w-8 text-[#42b883]" />
      },
      {
        name: 'Nuxt.js',
        icon: <SiNuxtdotjs className="h-8 w-8 text-[#00C58E]" />
      },
      {
        name: 'JavaScript (ES6+)',
        icon: <SiJavascript className="h-8 w-8 text-[#F7DF1E]" />
      },
      {
        name: 'TypeScript',
        icon: <SiTypescript className="h-8 w-8 text-[#3178C6]" />
      },
      { name: 'HTML5', icon: <FaHtml5 className="h-8 w-8 text-[#E34F26]" /> },
      { name: 'CSS3', icon: <FaCss3Alt className="h-8 w-8 text-[#1572B6]" /> },
      {
        name: 'Tailwind CSS',
        icon: <SiTailwindcss className="h-8 w-8 text-[#06B6D4]" />
      }
    ]
  },
  {
    title: 'Backend & APIs',
    skills: [
      {
        name: 'Node.js',
        icon: <FaNodeJs className="h-8 w-8 text-[#339933]" />
      },
      {
        name: 'Express.js',
        icon: <SiExpress className="h-8 w-8 text-slate-200" />
      },
      {
        name: 'Nest.js',
        icon: <SiNestjs className="h-8 w-8 text-[#E0234E]" />
      },
      { name: 'Python', icon: <FaPython className="h-8 w-8 text-[#3776AB]" /> },
      { name: 'Django', icon: <SiDjango className="h-8 w-8 text-green-600" /> },
      {
        name: 'FastAPI',
        icon: <SiFastapi className="h-8 w-8 text-[#009688]" />
      },
      {
        name: 'RESTful APIs',
        icon: <TbApi className="h-10 w-10 text-blue-200" />
      },
      {
        name: 'GraphQL',
        icon: <SiGraphql className="h-8 w-8 text-[#E10098]" />
      }
    ]
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: <SiMysql className="h-10 w-10 text-[#00618A]" /> },
      {
        name: 'PostgreSQL',
        icon: <SiPostgresql className="h-10 w-10 text-[#336791]" />
      },
      {
        name: 'MongoDB',
        icon: <SiMongodb className="h-8 w-8 text-[#47A248]" />
      },
      {
        name: 'Firebase',
        icon: <SiFirebase className="h-8 w-8 text-[#FFCA28]" />
      },
      {
        name: 'Supabase',
        icon: <SiSupabase className="h-8 w-8 text-[#3CC98A]" />
      }
    ]
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      {
        name: 'AWS',
        icon: <SiAmazonwebservices className="h-8 w-8 text-[#FF9900]" />
      },
      {
        name: 'Google Cloud',
        icon: <SiGooglecloud className="h-8 w-8 text-[#4285F4]" />
      },
      {
        name: 'DigitalOcean',
        icon: <SiDigitalocean className="h-8 w-8 text-[#0080FF]" />
      },
      { name: 'Docker', icon: <FaDocker className="h-8 w-8 text-sky-400" /> },
      {
        name: 'Kubernetes',
        icon: <SiKubernetes className="h-8 w-8 text-[#326CE5]" />
      }
    ]
  },
  {
    title: 'AI & Web3',
    skills: [
      { name: 'OpenAI', icon: <SiOpenai className="h-8 w-8 text-[#412991]" /> },
      {
        name: 'Web3.js',
        icon: <SiWeb3Dotjs className="h-8 w-8 text-[#F16822]" />
      },
      {
        name: 'Ethers.js',
        icon: <SiEthers className="h-8 w-8 text-[#24339B]" />
      },
      {
        name: 'wagmi',
        icon: <SiWagmi className="h-8 w-8 text-[#000000]" />
      },
      {
        name: 'MetaMask',
        icon: (
          <img
            src="/icons/metamask-icon.svg"
            alt="MetaMask"
            className="h-8 w-8"
          />
        )
      },
      {
        name: 'WalletConnect',
        icon: <SiWalletconnect className="h-8 w-8 text-[#000000]" />
      }
    ]
  },
  {
    title: 'Tools & Collaboration',
    skills: [
      { name: 'GitHub', icon: <SiGithub className="h-8 w-8" /> },
      {
        name: 'Jira',
        icon: <SiJirasoftware className="h-8 w-8 text-[#0052CC]" />
      },
      {
        name: 'Bitbucket',
        icon: <SiBitbucket className="h-8 w-8 text-[#2684FF]" />
      },
      { name: 'Asana', icon: <SiAsana className="h-8 w-8 text-[#FC636B]" /> },
      { name: 'Trello', icon: <SiTrello className="h-8 w-8 text-[#0079BF]" /> },
      { name: 'Slack', icon: <SiSlack className="h-8 w-8 text-[#4A154B]" /> }
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 sm:py-32 relative bg-gray-950 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 opacity-70 sm:opacity-100">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 sm:opacity-25 animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-r from-teal-500 to-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 sm:opacity-25 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <SectionHeading title="My Skills" subtitle="Technologies & Expertise" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal-400/50 hover:bg-slate-900"
            >
              <h3 className="mb-6 text-xl font-bold text-slate-100 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center justify-center gap-2 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800/70 transition-colors duration-300 group-hover:bg-slate-700/80">
                      {skill.icon}
                    </div>
                    <p className="text-sm font-medium text-slate-300">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
