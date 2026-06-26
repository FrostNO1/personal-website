import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import styles from './About.module.css'

const education = {
  school: '中国地质大学（武汉）',
  badge: '211',
  period: '2016 - 2020',
  major: '海洋科学',
  degree: '本科'
}

const workHistory = [
  {
    company: '安正时尚',
    role: '董助 / 招商运营经理',
    period: '2022 - 至今',
    highlights: [
      '主导华东华南区域招商体系搭建，首年营收1000万+',
      '建立跨部门战略督办体系，项目落地率提升50%',
      '统筹品牌方沟通与渠道商分层运营管理'
    ]
  },
  {
    company: '链家',
    role: '豪宅商圈经理',
    period: '2020 - 2022',
    highlights: [
      '管理核心商圈豪宅业务团队',
      '客户分层精细化运营，高净值客户服务体系搭建',
      '团队业绩持续排名区域前列'
    ]
  },
  {
    company: '中国石化',
    role: '地质工程师',
    period: '2020',
    highlights: [
      '油田勘探开发技术方案参与',
      '地质数据分析与建模',
      '培养了严谨的数据分析能力与工程思维'
    ]
  }
]

function TimelineItem({ item, index }) {
  const [ref, isVisible] = useScrollAnimation(0.2)
  
  return (
    <div 
      ref={ref}
      className={`${styles.timelineItem} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      <div className={styles.timelineDot}>
        <div className={styles.timelineDotInner} />
      </div>
      <div className={styles.timelineCard}>
        <div className={styles.timelineHeader}>
          <div>
            <h4 className={styles.companyName}>{item.company}</h4>
            <p className={styles.roleName}>{item.role}</p>
          </div>
          <span className={styles.period}>{item.period}</span>
        </div>
        <ul className={styles.highlights}>
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function About() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section id="about" className="section">
      <div className="container">
        <div ref={ref} className={`section-header scroll-animate ${isVisible ? 'visible' : ''}`}>
          <span className="section-label">About</span>
          <h2 className="section-title">关于我</h2>
          <div className="section-divider" />
        </div>

        <div className={styles.aboutGrid}>
          {/* 左侧：个人介绍 + 联系方式 */}
          <div className={styles.introCol}>
            <div className={styles.introCard}>
              <p className={styles.introText}>
                从<span className={styles.highlight}>海洋科学</span>到<span className={styles.highlight}>战略运营</span>，
                我用跨领域的视角重新定义业务增长的可能性。
              </p>
              <p className={styles.introText}>
                地质工程培养的严谨数据分析能力，让我在商业运营中始终保持对数据的敏感。
                从链家豪宅的客户精细化运营，到安正时尚的招商体系搭建，
                我始终在探索如何用<span className={styles.highlight}>数据驱动</span>和
                <span className={styles.highlight}>AI工具</span>来提升业务效率。
              </p>
              <p className={styles.introText}>
                现在是AI的实践者，用Agent自动化解决重复性工作，
                相信技术应该为商业目标服务。
              </p>
              
              <div className={styles.contactGrid}>
                <div className={styles.contactItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  <span>18707190044</span>
                </div>
                <div className={styles.contactItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <span>18707190044@163.com</span>
                </div>
                <div className={styles.contactItem}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>上海</span>
                </div>
              </div>

              <div className={styles.eduBadge}>
                <div className={styles.eduInfo}>
                  <h4>{education.school}</h4>
                  <p>{education.major} · {education.degree}</p>
                </div>
                <div className={styles.eduMeta}>
                  <span className={styles.eduPeriod}>{education.period}</span>
                  <span className={styles.eduBadgeTag}>{education.badge}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：工作履历时间线 */}
          <div className={styles.timelineCol}>
            <h3 className={styles.timelineTitle}>工作履历</h3>
            <div className={styles.timeline}>
              {workHistory.map((item, index) => (
                <TimelineItem key={index} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
