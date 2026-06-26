import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import styles from './Projects.module.css'

const projects = [
  {
    title: 'AI Agent 自动化投递系统',
    description: '基于Coze平台搭建的AI Agent，实现简历智能匹配、自动投递与进度追踪，大幅提升求职效率。',
    result: '效率提升300%+',
    tags: ['AI Agent', 'Coze', '自动化', 'RPA'],
    type: 'AI项目',
    icon: '🤖'
  },
  {
    title: '跨部门战略督办体系',
    description: '搭建从战略分解到执行追踪的闭环管理体系，打通多部门协同壁垒，确保关键项目按时交付。',
    result: '落地率+50%',
    tags: ['战略管理', '流程优化', '跨部门协同'],
    type: '业务项目',
    icon: '📊'
  },
  {
    title: '新媒体0→1搭建',
    description: '从零搭建品牌新媒体矩阵，完成内容策划、账号运营、粉丝增长全流程，3个月实现快速增长。',
    result: '3月0→1.8万粉',
    tags: ['新媒体运营', '内容策略', '增长黑客'],
    type: '业务项目',
    icon: '📱'
  },
  {
    title: '华东华南区域招商运营',
    description: '主导华东华南区域招商体系搭建，从品牌方对接到渠道商管理，实现首年营收突破千万。',
    result: '首年营收1000万+',
    tags: ['招商运营', '品牌管理', '渠道拓展'],
    type: '业务项目',
    icon: '🚀'
  }
]

function ProjectCard({ project, index }) {
  const [ref, isVisible] = useScrollAnimation(0.15)

  return (
    <div 
      ref={ref}
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
    >
      <div className={styles.cardType}>{project.type}</div>
      <div className={styles.cardIcon}>{project.icon}</div>
      <h3 className={styles.cardTitle}>{project.title}</h3>
      <p className={styles.cardDesc}>{project.description}</p>
      
      <div className={styles.cardResult}>
        <span className={styles.resultLabel}>关键成果</span>
        <span className={styles.resultValue}>{project.result}</span>
      </div>

      <div className={styles.cardTags}>
        {project.tags.map((tag, i) => (
          <span key={i} className={styles.tag}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

function Projects() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="projects" className={`section ${styles.projectsSection}`}>
      <div className="container">
        <div ref={ref} className={`section-header scroll-animate ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">Projects</span>
          <h2 className="section-title">精选项目</h2>
          <div className="section-divider" />
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
