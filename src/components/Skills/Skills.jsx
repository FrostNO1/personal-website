import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import styles from './Skills.module.css'

const skills = [
  {
    name: '战略支持',
    description: '从CEO视角拆解战略目标，转化为可执行的运营路径与KPI体系',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="6"/>
        <circle cx="12" cy="12" r="2"/>
        <line x1="12" y1="2" x2="12" y2="6"/>
        <line x1="12" y1="18" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="6" y2="12"/>
        <line x1="18" y1="12" x2="22" y2="12"/>
      </svg>
    )
  },
  {
    name: '数据运营',
    description: '建立数据驱动的运营决策体系，从数据采集到洞察落地的全流程闭环',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10M12 20V4M6 20v-6"/>
        <line x1="2" y1="20" x2="22" y2="20"/>
      </svg>
    )
  },
  {
    name: 'AI工具应用',
    description: '熟练运用AI Agent、自动化工作流、LLM应用等工具赋能业务场景',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 014 4v2a4 4 0 01-8 0V6a4 4 0 014-4z"/>
        <path d="M16 14H8a4 4 0 00-4 4v2h16v-2a4 4 0 00-4-4z"/>
        <circle cx="9" cy="6" r="0.5" fill="currentColor"/>
        <circle cx="15" cy="6" r="0.5" fill="currentColor"/>
      </svg>
    )
  },
  {
    name: '跨部门协同',
    description: '打通产品、运营、市场等多部门协作壁垒，推动关键项目高效落地',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    )
  },
  {
    name: '客户分层运营',
    description: '基于RFM模型等工具构建客户分层体系，实现精准触达与高转化',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    )
  },
  {
    name: '品牌方沟通',
    description: '丰富的品牌方对接经验，从招商洽谈到长期合作维护的全流程管理',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
        <line x1="8" y1="8" x2="16" y2="8"/>
        <line x1="8" y1="12" x2="13" y2="12"/>
      </svg>
    )
  }
]

function SkillCard({ skill, index }) {
  const [ref, isVisible] = useScrollAnimation(0.15)

  return (
    <div 
      ref={ref}
      className={`${styles.skillCard} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.skillIcon}>
        {skill.icon}
      </div>
      <h3 className={styles.skillName}>{skill.name}</h3>
      <p className={styles.skillDesc}>{skill.description}</p>
    </div>
  )
}

function Skills() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={ref} className={`section-header scroll-animate ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">Skills</span>
          <h2 className="section-title">核心能力</h2>
          <div className="section-divider" />
        </div>

        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <SkillCard key={index} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
