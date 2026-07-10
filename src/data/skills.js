import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiExpress,
  SiBootstrap,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiWordpress,
  SiElementor,
  SiWoocommerce,
  SiGit,
  SiGithub,
  SiPostman,
  SiNpm,
  SiFigma,
  SiVercel,
  SiNetlify,
  SiPython,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi, TbDeviceMobile, TbNetwork } from 'react-icons/tb'

export const skillGroups = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, level: 90 },
      { name: 'Python', icon: SiPython, level: 65 },
    ],
  },
  {
    title: 'Markup & Styling',
    skills: [
      { name: 'HTML5', icon: SiHtml5, level: 95 },
      { name: 'CSS3', icon: SiCss, level: 92 },
    ],
  },
  {
    title: 'Libraries & Frameworks',
    skills: [
      { name: 'React.js', icon: SiReact, level: 92 },
      { name: 'Express.js', icon: SiExpress, level: 85 },
      { name: 'Bootstrap', icon: SiBootstrap, level: 80 },
    ],
  },
  {
    title: 'Runtime',
    skills: [{ name: 'Node.js', icon: SiNodedotjs, level: 88 }],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 85 },
      { name: 'MySQL', icon: SiMysql, level: 75 },
    ],
  },
  {
    title: 'CMS',
    skills: [
      { name: 'WordPress', icon: SiWordpress, level: 88 },
      { name: 'Elementor', icon: SiElementor, level: 85 },
      { name: 'WooCommerce', icon: SiWoocommerce, level: 78 },
    ],
  },
  {
    title: 'Web Technologies',
    skills: [
      { name: 'REST APIs', icon: TbApi, level: 90 },
      { name: 'API Integration', icon: TbNetwork, level: 88 },
      { name: 'Responsive Design', icon: TbDeviceMobile, level: 93 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, level: 88 },
      { name: 'GitHub', icon: SiGithub, level: 88 },
      { name: 'VS Code', icon: VscVscode, level: 95 },
      { name: 'Postman', icon: SiPostman, level: 85 },
      { name: 'npm', icon: SiNpm, level: 88 },
      { name: 'Figma', icon: SiFigma, level: 75 },
      { name: 'Netlify', icon: SiNetlify, level: 80 },
      { name: 'Vercel', icon: SiVercel, level: 85 },
    ],
  },
]
